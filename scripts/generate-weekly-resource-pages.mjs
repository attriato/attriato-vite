import { appendFileSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GENERATED_RESOURCE_ARTICLES } from "../src/data/generatedResourceArticles.js";
import { RESOURCE_TOPICS } from "../src/data/resourceTopics.js";
import { slugifyResourceQuestion } from "../src/data/resourceArticles.js";
import { findUniqueRelatedVideos } from "./youtube-video-search.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BASE_URL = "https://www.attriato.com";
const MODEL =
  process.env.CLOUDFLARE_AI_MODEL || "@cf/meta/llama-3.3-70b-instruct-fp8-fast";
const SOURCE_RULES = {
  ga4: {
    google: (url) =>
      url.hostname === "support.google.com" && url.pathname.startsWith("/analytics/"),
    thirdParty: ["analyticsmania.com", "simoahava.com"],
  },
  "google-tag-manager": {
    google: (url) =>
      url.hostname === "support.google.com" && url.pathname.startsWith("/tagmanager/"),
    thirdParty: ["analyticsmania.com", "simoahava.com"],
  },
  "looker-studio": {
    google: (url) =>
      (url.hostname === "docs.cloud.google.com" &&
        url.pathname.startsWith("/data-studio")) ||
      (url.hostname === "support.google.com" && url.pathname.startsWith("/looker-studio/")),
    thirdParty: ["analyticsmania.com"],
  },
};

const ARTICLE_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: [
    "question",
    "answer",
    "summary",
    "overview",
    "steps",
    "checks",
    "sources",
  ],
  properties: {
    question: { type: "string", minLength: 15, maxLength: 140 },
    answer: { type: "string", minLength: 20 },
    summary: { type: "string", minLength: 80, maxLength: 160 },
    overview: { type: "string", minLength: 20 },
    steps: { type: "array", minItems: 4, items: { type: "string", minLength: 20 } },
    checks: { type: "array", minItems: 2, items: { type: "string", minLength: 20 } },
    sources: {
      type: "array",
      minItems: 2,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["label", "url"],
        properties: {
          label: { type: "string" },
          url: { type: "string" },
        },
      },
    },
  },
};

export function getCentralTimeParts(date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));

  return {
    weekday: values.weekday,
    hour: Number(values.hour),
    date: `${values.year}-${values.month}-${values.day}`,
  };
}

export function isCentralPublishWindow(date) {
  const parts = getCentralTimeParts(date);
  return parts.weekday === "Sun" && parts.hour === 20;
}

export function getMostRecentCentralSunday(date) {
  const { weekday, date: centralDate } = getCentralTimeParts(date);
  const daysSinceSunday = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(weekday);
  const [year, month, day] = centralDate.split("-").map(Number);

  return new Date(Date.UTC(year, month - 1, day - daysSinceSunday))
    .toISOString()
    .slice(0, 10);
}

function setOutputs(values) {
  if (!process.env.GITHUB_OUTPUT) {
    return;
  }

  appendFileSync(
    process.env.GITHUB_OUTPUT,
    `${Object.entries(values)
      .map(([key, value]) => `${key}=${value}`)
      .join("\n")}\n`,
  );
}

function hasPublishingSecrets() {
  const missing = [
    "CLOUDFLARE_AI_API_TOKEN",
    "CLOUDFLARE_API_TOKEN",
    "CLOUDFLARE_ACCOUNT_ID",
  ].filter((name) => !process.env[name]);

  if (missing.length === 0) {
    return true;
  }

  const message = `Configure GitHub Actions secrets before weekly publishing: ${missing.join(", ")}.`;
  console.warn(message);
  if (process.env.GITHUB_ACTIONS) {
    console.warn(`::warning::${message}`);
  }
  return false;
}

function domainMatches(hostname, domain) {
  return hostname === domain || hostname.endsWith(`.${domain}`);
}

function expectedSourceKind(url, rules) {
  if (rules.google(url)) {
    return "google";
  }

  if (rules.thirdParty.some((domain) => domainMatches(url.hostname, domain))) {
    return "third-party";
  }

  return null;
}

async function assertSourceIsReachable(source) {
  const url = new URL(source.url);

  if (url.protocol !== "https:") {
    throw new Error(`Source must use HTTPS: ${source.url}`);
  }

  const response = await fetch(url, {
    headers: {
      Range: "bytes=0-0",
      "User-Agent": "Attriato-ResourcePublisher/1.0",
    },
    redirect: "follow",
    signal: AbortSignal.timeout(15_000),
  });
  const finalUrl = new URL(response.url);
  await response.body?.cancel();

  if (!response.ok && response.status !== 206) {
    throw new Error(`Source returned HTTP ${response.status}: ${source.url}`);
  }

  if (!expectedSourceKind(finalUrl, {
    google: (candidate) =>
      candidate.hostname === "support.google.com" ||
      candidate.hostname === "docs.cloud.google.com",
    thirdParty: ["analyticsmania.com", "simoahava.com"],
  })) {
    throw new Error(`Source redirected to an unapproved host: ${source.url}`);
  }
}

export function validateArticle(topic, article, existingSlugs) {
  const question = article.question.trim();
  const questionSlug = slugifyResourceQuestion(question);
  const rules = SOURCE_RULES[topic.id];
  const sources = article.sources.map((source) => ({
    label: source.label.trim(),
    url: new URL(source.url.trim()),
  }));
  const sourceKinds = sources.map(({ url }) => expectedSourceKind(url, rules));

  if (
    question.length < 15 ||
    question.length > 140 ||
    !question.endsWith("?") ||
    /[\r\n\0]/.test(question)
  ) {
    throw new Error(
      `${topic.name}: generated question is not a suitable FAQ title (${question.length} characters; it must be 15-140 characters and end with "?"): ${JSON.stringify(question)}`,
    );
  }

  if (!questionSlug || existingSlugs.has(questionSlug)) {
    throw new Error(`${topic.name}: generated question duplicates an existing guide.`);
  }

  if (
    [article.answer, article.summary, article.overview, ...article.steps, ...article.checks]
      .some((value) => typeof value !== "string" || value.trim().length < 20)
  ) {
    throw new Error(`${topic.name}: generated guide contains an incomplete section.`);
  }

  const contentIssues = [];
  if (article.summary.length < 80 || article.summary.length > 160) {
    contentIssues.push(`summary length is ${article.summary.length} (must be 80-160)`);
  }
  if (article.steps.length < 4) {
    contentIssues.push(`only ${article.steps.length} steps (must be at least 4)`);
  }
  if (article.checks.length < 2) {
    contentIssues.push(`only ${article.checks.length} checks (must be at least 2)`);
  }
  if (contentIssues.length > 0) {
    throw new Error(`${topic.name}: generated guide does not meet content requirements: ${contentIssues.join("; ")}.`);
  }

  if (/\btop\s*(?:10|ten)\b/i.test(JSON.stringify(article))) {
    throw new Error(`${topic.name}: generated content contains prohibited “Top 10” wording.`);
  }

  if (
    sources.length < 2 ||
    sourceKinds.filter((kind) => kind === "google").length < 1 ||
    sourceKinds.filter((kind) => kind === "third-party").length < 1
  ) {
    throw new Error(`${topic.name}: include Google and third-party citations.`);
  }

  return {
    question,
    answer: article.answer.trim(),
    summary: article.summary.trim(),
    overview: article.overview.trim(),
    steps: article.steps.map((step) => step.trim()),
    checks: article.checks.map((check) => check.trim()),
    sources: article.sources.map((source, index) => [
      source.label.trim(),
      sources[index].url.href,
    ]),
  };
}

async function generateWithCloudflareAi(topic, existingQuestions, correction) {
  const rules = SOURCE_RULES[topic.id];
  const sourceLibrary = [
    ...topic.questions.flatMap((question) => question.sources),
    ...(topic.relatedSources || []),
  ];
  const approvedSources = [
    ...new Map(
      sourceLibrary
        .map(([label, sourceUrl]) => {
          const url = new URL(sourceUrl);
          return expectedSourceKind(url, rules)
            ? [url.href, { label, url: url.href }]
            : null;
        })
        .filter(Boolean),
    ).values(),
  ];
  const prompt = [
    "You write accurate, original support articles for the Attriato analytics resource library.",
    "Create exactly one useful new question for this topic that is not already covered or substantially overlapping the existing questions.",
    "Return only a JSON object matching the supplied schema. Do not wrap it in Markdown.",
    "Use only URLs from approvedSources for citations. Do not invent URLs. Include at least one official Google source and one independent source.",
    "Use careful, non-promotional language, distinguish recommendations from product behavior, and do not use Top 10 or top ten wording or rank a list.",
    "The question must end with a question mark and be 15-140 characters. The summary must be 80-160 characters. Provide at least four actionable steps and two useful checks.",
    "If the approved sources do not support a useful new question, still choose the closest genuinely supported question; never fabricate a source.",
    `JSON Schema: ${JSON.stringify(ARTICLE_SCHEMA)}`,
    `Input: ${JSON.stringify({
      topic: topic.name,
      existingQuestions,
      approvedSources,
    })}`,
    correction,
  ].join("\n\n");
  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(process.env.CLOUDFLARE_ACCOUNT_ID)}/ai/run/${MODEL}`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.CLOUDFLARE_AI_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt,
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "resource_support_article",
            strict: true,
            schema: ARTICLE_SCHEMA,
          },
        },
        max_tokens: 4096,
        temperature: 0.2,
      }),
      signal: AbortSignal.timeout(120_000),
    },
  );

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    const message = error.errors?.map(({ message: detail }) => detail).filter(Boolean).join("; ");
    throw new Error(
      `Cloudflare Workers AI request failed (${response.status}): ${message || "unknown API error"}`,
    );
  }

  const result = await response.json();
  const articleResponse = result.result?.response;

  if (
    !result.success ||
    (typeof articleResponse !== "string" &&
      (!articleResponse || typeof articleResponse !== "object" || Array.isArray(articleResponse)))
  ) {
    const details = result.errors?.map(({ message }) => message).filter(Boolean).join("; ");
    throw new Error(
      `Cloudflare Workers AI returned no article response for ${topic.name}${details ? `: ${details}` : "."}`,
    );
  }

  return typeof articleResponse === "string"
    ? articleResponse
    : JSON.stringify(articleResponse);
}

export async function generateArticle(topic, existingQuestions) {
  const existingSlugs = new Set(
    existingQuestions.map((question) => slugifyResourceQuestion(question)),
  );
  let validatedArticle;
  let correction = "";

  for (let attempt = 0; attempt < 2; attempt += 1) {
    const response = await generateWithCloudflareAi(topic, existingQuestions, correction);

    try {
      validatedArticle = validateArticle(topic, JSON.parse(response), existingSlugs);
      break;
    } catch (error) {
      if (attempt === 1 || !(error instanceof Error)) {
        throw error;
      }

      correction = `The previous response was rejected: ${error.message}. Return a corrected article that satisfies every schema and content requirement. Use a concise question between 15 and 120 characters, ending with a question mark.`;
    }
  }

  const rules = SOURCE_RULES[topic.id];
  const approvedUrls = new Set(
    [
      ...topic.questions.flatMap((question) => question.sources),
      ...(topic.relatedSources || []),
    ].map(([, sourceUrl]) => new URL(sourceUrl).href),
  );

  for (const [, sourceUrl] of validatedArticle.sources) {
    if (!approvedUrls.has(sourceUrl) || !expectedSourceKind(new URL(sourceUrl), rules)) {
      throw new Error(`${topic.name}: generated citation is not in the approved source library: ${sourceUrl}`);
    }
  }

  await Promise.all(validatedArticle.sources.map(([label, url]) => assertSourceIsReachable({ label, url })));

  return validatedArticle;
}

function articlePath(topic, question) {
  return `${topic.path}/${slugifyResourceQuestion(question)}`;
}

function writeGeneratedModule(articles) {
  const filePath = path.join(ROOT, "src/data/generatedResourceArticles.js");
  const temporaryPath = `${filePath}.tmp`;
  writeFileSync(
    temporaryPath,
    `export const GENERATED_RESOURCE_ARTICLES = ${JSON.stringify(articles, null, 2)};\n`,
  );
  renameSync(temporaryPath, filePath);
}

function updateSitemap(articles) {
  const filePath = path.join(ROOT, "public/sitemap.xml");
  let sitemap = readFileSync(filePath, "utf8");
  const additions = articles.flatMap((article) => {
    const topic = RESOURCE_TOPICS.find((item) => item.id === article.topicId);
    const url = `${BASE_URL}${articlePath(topic, article.question)}`;

    return sitemap.includes(`<loc>${url}</loc>`)
      ? []
      : [
          `  <url>\n    <loc>${url}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>`,
        ];
  });

  if (additions.length === 0) {
    return;
  }

  if (!sitemap.includes("</urlset>")) {
    throw new Error("Cannot update the sitemap: missing </urlset>.");
  }

  sitemap = sitemap.replace("</urlset>", `${additions.join("\n")}\n</urlset>`);
  writeFileSync(filePath, sitemap);
}

function updateLlmsIndex(articles) {
  const filePath = path.join(ROOT, "public/llms.txt");
  let index = readFileSync(filePath, "utf8");
  const additions = articles.flatMap((article) => {
    const topic = RESOURCE_TOPICS.find((item) => item.id === article.topicId);
    const url = `${BASE_URL}${articlePath(topic, article.question)}`;

    return index.includes(url)
      ? []
      : [
          `- [${article.question.replaceAll("[", "\\[").replaceAll("]", "\\]")}](${url}) - ${topic.name}`,
        ];
  });

  if (additions.length > 0) {
    const heading = "## Weekly support guides";
    const separator = index.includes(heading) ? "\n" : `\n\n${heading}\n\n`;
    index = `${index.trimEnd()}${separator}${additions.join("\n")}\n`;
    writeFileSync(filePath, index);
  }
}

async function main() {
  const now = new Date();
  const { weekday, hour, date: today } = getCentralTimeParts(now);
  const manualRun = process.env.GITHUB_EVENT_NAME === "workflow_dispatch";
  const week = manualRun ? getMostRecentCentralSunday(now) : today;

  if (!manualRun && (weekday !== "Sun" || hour !== 20)) {
    setOutputs({ deploy: "false", generated: "false", week });
    console.log("Outside the Sunday 8pm America/Chicago publishing window; skipping.");
    return;
  }

  if (manualRun) {
    console.log(`Manual publish requested; using ${week} as the Central Time batch date.`);
  }

  const existingThisWeek = GENERATED_RESOURCE_ARTICLES.filter((article) => article.week === week);

  if (existingThisWeek.length > 0) {
    if (existingThisWeek.length !== RESOURCE_TOPICS.length) {
      throw new Error(`Found an incomplete weekly batch for ${week}; refusing to publish duplicates.`);
    }

    const deploy = manualRun || existingThisWeek.some((article) => !article.deployedAt);
    if (deploy && !hasPublishingSecrets()) {
      setOutputs({ deploy: "false", generated: "false", week });
      return;
    }

    setOutputs({ deploy: String(deploy), generated: "false", week });
    console.log(
      manualRun && deploy
        ? `Manual run requested; redeploying the existing ${week} batch.`
        : deploy
          ? `A complete ${week} batch already exists; retrying its deployment.`
          : `The ${week} batch is already deployed; skipping.`,
    );
    return;
  }

  if (!hasPublishingSecrets()) {
    setOutputs({ deploy: "false", generated: "false", week });
    return;
  }

  const existingQuestions = RESOURCE_TOPICS.flatMap((topic) =>
    topic.questions.map((question) => question.question),
  );
  const existingSlugs = new Set(existingQuestions.map((question) => slugifyResourceQuestion(question)));
  const generated = [];
  const usedVideoIds = new Set(
    RESOURCE_TOPICS.flatMap((topic) =>
      topic.questions.flatMap((question) =>
        question.videos.map((video) => video.videoId),
      ),
    ),
  );

  for (const topic of RESOURCE_TOPICS) {
    console.log(`Researching a new ${topic.shortName} support guide.`);
    const article = await generateArticle(topic, existingQuestions);
    const slug = slugifyResourceQuestion(article.question);

    if (existingSlugs.has(slug)) {
      throw new Error(`Generated guide slug already exists: ${topic.path}/${slug}`);
    }

    existingSlugs.add(slug);
    existingQuestions.push(article.question);
    generated.push({
      topicId: topic.id,
      week,
      question: article.question,
      answer: article.answer,
      article: {
        summary: article.summary,
        overview: article.overview,
        steps: article.steps,
        checks: article.checks,
      },
      sources: article.sources,
      videos: await findUniqueRelatedVideos(topic, article.question, usedVideoIds),
    });
  }

  const allArticles = [...GENERATED_RESOURCE_ARTICLES, ...generated];
  writeGeneratedModule(allArticles);
  updateSitemap(generated);
  updateLlmsIndex(generated);
  setOutputs({ deploy: "true", generated: "true", week });
  console.log(`Prepared and indexed ${generated.length} support guides for ${week}.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
