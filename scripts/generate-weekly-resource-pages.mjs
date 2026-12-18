import { appendFileSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GENERATED_RESOURCE_ARTICLES } from "../src/data/generatedResourceArticles.js";
import { RESOURCE_TOPICS } from "../src/data/resourceTopics.js";
import { slugifyResourceQuestion } from "../src/data/resourceArticles.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BASE_URL = "https://www.attriato.com";
const MODEL = process.env.OPENAI_MODEL || "gpt-6.3-astra";
const SOURCE_RULES = {
  ga4: {
    google: (url) =>
      url.hostname === "support.google.com" && url.pathname.startsWith("/analytics/"),
    thirdParty: ["analyticsmania.com", "simoahava.com"],
    searchDomains: ["support.google.com", "analyticsmania.com", "simoahava.com"],
  },
  "google-tag-manager": {
    google: (url) =>
      url.hostname === "support.google.com" && url.pathname.startsWith("/tagmanager/"),
    thirdParty: ["analyticsmania.com", "simoahava.com"],
    searchDomains: ["support.google.com", "analyticsmania.com", "simoahava.com"],
  },
  "looker-studio": {
    google: (url) =>
      (url.hostname === "docs.cloud.google.com" &&
        url.pathname.startsWith("/data-studio")) ||
      (url.hostname === "support.google.com" && url.pathname.startsWith("/looker-studio/")),
    thirdParty: ["analyticsmania.com"],
    searchDomains: ["docs.cloud.google.com", "support.google.com", "analyticsmania.com"],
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
    "video",
  ],
  properties: {
    question: { type: "string" },
    answer: { type: "string" },
    summary: { type: "string" },
    overview: { type: "string" },
    steps: { type: "array", items: { type: "string" } },
    checks: { type: "array", items: { type: "string" } },
    sources: {
      type: "array",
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
    video: { type: "integer" },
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
    "OPENAI_API_KEY",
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
    question.length < 20 ||
    question.length > 140 ||
    !question.endsWith("?") ||
    /[\r\n\0]/.test(question)
  ) {
    throw new Error(`${topic.name}: generated question is not a suitable FAQ title.`);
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

  if (
    article.summary.length < 80 ||
    article.summary.length > 160 ||
    article.steps.length < 4 ||
    article.checks.length < 2
  ) {
    throw new Error(`${topic.name}: generated guide does not meet the content requirements.`);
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

  if (
    !Number.isInteger(article.video) ||
    !topic.videos[article.video] ||
    !topic.videos.some((video) => video.creator !== topic.videos[article.video].creator)
  ) {
    throw new Error(`${topic.name}: choose a video index with a second channel available.`);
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
    video: article.video,
  };
}

async function generateArticle(topic, existingQuestions) {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL,
      tools: [{ type: "web_search", filters: { allowed_domains: SOURCE_RULES[topic.id].searchDomains } }],
      tool_choice: "required",
      input: [
        {
          role: "system",
          content:
            "Research current public documentation with web search and write one original, accurate, practical support article. Return only the supplied JSON schema. Cite pages you actually checked. Include at least one official Google source and one independent source on the topic. Use careful, non-promotional language; distinguish recommendations from product behavior; do not copy source wording. Do not use Top 10/top ten wording or rank a list. Every step and check must be specific and useful.",
        },
        {
          role: "user",
          content: JSON.stringify({
            task: `Create exactly one new ${topic.shortName} FAQ article for the Attriato support library.`,
            topic: topic.name,
            existingQuestions,
            availableVideos: topic.videos.map((video, index) => ({
              index,
              title: video.title,
              channel: video.creator,
            })),
            requirements: {
              novelty:
                "Choose a useful question not already covered by, or substantially overlapping, the existing questions.",
              question: "Write one natural search-query question ending with a question mark.",
              answer: "Give a concise direct answer.",
              summary: "Write a unique search description between 80 and 160 characters.",
              overview: "Explain the underlying behavior and the context a reader needs.",
              steps: "Provide at least four ordered, actionable steps.",
              checks: "Provide at least two troubleshooting, safety, or implementation checks.",
              sources:
                "Return 2-4 real, directly relevant HTTPS URLs: at least one official Google page and at least one independent article. Do not invent URLs; use the web search results.",
              video:
                "Select the index of the most relevant video from availableVideos. The page will add another existing video from a different channel.",
            },
          }),
        },
      ],
      text: {
        format: {
          type: "json_schema",
          name: "resource_support_article",
          strict: true,
          schema: ARTICLE_SCHEMA,
        },
      },
    }),
    signal: AbortSignal.timeout(120_000),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(
      `OpenAI request failed (${response.status}): ${error.error?.message || "unknown API error"}`,
    );
  }

  const result = await response.json();
  const outputText = result.output
    ?.flatMap((item) => item.content || [])
    .find((item) => item.type === "output_text")?.text;

  if (!outputText) {
    throw new Error(`OpenAI returned no article text for ${topic.name}.`);
  }

  const article = JSON.parse(outputText);
  const existingSlugs = new Set(
    existingQuestions.map((question) => slugifyResourceQuestion(question)),
  );
  const validatedArticle = validateArticle(topic, article, existingSlugs);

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
  const { weekday, hour, date: week } = getCentralTimeParts(now);

  if (weekday !== "Sun" || hour !== 20) {
    setOutputs({ deploy: "false", generated: "false", week });
    console.log("Outside the Sunday 8pm America/Chicago publishing window; skipping.");
    return;
  }

  const existingThisWeek = GENERATED_RESOURCE_ARTICLES.filter((article) => article.week === week);

  if (existingThisWeek.length > 0) {
    if (existingThisWeek.length !== RESOURCE_TOPICS.length) {
      throw new Error(`Found an incomplete weekly batch for ${week}; refusing to publish duplicates.`);
    }

    const deploy = existingThisWeek.some((article) => !article.deployedAt);
    if (deploy && !hasPublishingSecrets()) {
      setOutputs({ deploy: "false", generated: "false", week });
      return;
    }

    setOutputs({ deploy: String(deploy), generated: "false", week });
    console.log(
      deploy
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
      video: article.video,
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
