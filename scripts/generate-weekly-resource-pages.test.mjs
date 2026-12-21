import assert from "node:assert/strict";
import { test } from "node:test";
import { RESOURCE_TOPICS } from "../src/data/resourceTopics.js";
import {
  legacySlugifyResourceQuestion,
  slugifyResourceQuestion,
} from "../src/data/resourceArticles.js";
import {
  generateArticle,
  getMostRecentCentralSunday,
} from "./generate-weekly-resource-pages.mjs";

test("resource slugs omit apostrophes and retain compatibility with legacy slugs", () => {
  const question = "Why isn't my tag firing?";

  assert.equal(slugifyResourceQuestion(question), "why-isnt-my-tag-firing");
  assert.equal(legacySlugifyResourceQuestion(question), "why-isn-t-my-tag-firing");
});

test("manual publishing batches against the most recent Central Sunday", () => {
  assert.equal(
    getMostRecentCentralSunday(new Date("2026-12-21T15:00:00Z")),
    "2026-12-20",
  );
  assert.equal(
    getMostRecentCentralSunday(new Date("2026-12-20T18:00:00Z")),
    "2026-12-20",
  );
});

test("generates articles with Cloudflare AI and restricts citations to the approved source library", async () => {
  const originalFetch = globalThis.fetch;
  const originalApiToken = process.env.CLOUDFLARE_AI_API_TOKEN;
  const originalAccountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const originalModel = process.env.CLOUDFLARE_AI_MODEL;
  const topic = RESOURCE_TOPICS.find((item) => item.id === "ga4");
  const googleSource = topic.questions[0].sources[0][1];
  const thirdPartySource = topic.questions[0].sources[1][1];
  process.env.CLOUDFLARE_AI_API_TOKEN = "test-api-token";
  process.env.CLOUDFLARE_ACCOUNT_ID = "test-account-id";
  process.env.CLOUDFLARE_AI_MODEL = "@cf/meta/test-model";
  const article = {
    question: "How can I verify that a GA4 custom event is firing correctly?",
    answer:
      "Use DebugView and Realtime to confirm that the event reaches the intended GA4 property with the expected parameters.",
    summary:
      "Learn how to test GA4 custom events in DebugView and Realtime, confirm event parameters, and diagnose missing data.",
    overview:
      "A test event should appear in DebugView soon after a test interaction, while Realtime offers a second way to confirm collection.",
    steps: [
      "Enable debug mode for the browser session you will use to test.",
      "Open DebugView for the same GA4 property that receives the website data.",
      "Perform the interaction that should trigger the custom event.",
      "Select the event in DebugView and inspect its name and parameters.",
    ],
    checks: [
      "Confirm the test browser is sending data to the intended measurement ID.",
      "Check that consent and browser settings allow the analytics request.",
    ],
    sources: [
      { label: "Google Analytics events documentation", url: googleSource },
      { label: "Analytics Mania event troubleshooting", url: thirdPartySource },
    ],
  };
  let aiRequests = 0;

  globalThis.fetch = async (input, options = {}) => {
    const url = new URL(input);

    if (url.pathname.includes("/ai/run/")) {
      aiRequests += 1;
      assert.equal(options.headers.Authorization, "Bearer test-api-token");
      const request = JSON.parse(options.body);
      assert.ok(request.prompt.includes(googleSource));
      assert.ok(request.prompt.includes(thirdPartySource));
      assert.equal(request.response_format.type, "json_schema");
      assert.equal(request.response_format.json_schema.schema.properties.summary.minLength, 80);
      assert.equal(request.response_format.json_schema.schema.properties.steps.minItems, 4);
      assert.equal(request.max_tokens, 4096);
      if (aiRequests === 2) {
        assert.ok(request.prompt.includes("The previous response was rejected"));
      }

      return Response.json({
        success: true,
        result: {
          response:
            aiRequests === 1
              ? { ...article, question: "How do I test a GA4 custom event" }
              : article,
        },
      });
    }

    return {
      ok: true,
      status: 206,
      url: url.href,
      body: { cancel: async () => {} },
    };
  };

  try {
    const generated = await generateArticle(topic, topic.questions.map(({ question }) => question));

    assert.equal(generated.question, article.question);
    assert.equal(generated.sources[0][1], googleSource);
    assert.equal(generated.sources[1][1], thirdPartySource);
    assert.equal(aiRequests, 2);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalApiToken === undefined) {
      delete process.env.CLOUDFLARE_AI_API_TOKEN;
    } else {
      process.env.CLOUDFLARE_AI_API_TOKEN = originalApiToken;
    }
    if (originalAccountId === undefined) {
      delete process.env.CLOUDFLARE_ACCOUNT_ID;
    } else {
      process.env.CLOUDFLARE_ACCOUNT_ID = originalAccountId;
    }
    if (originalModel === undefined) {
      delete process.env.CLOUDFLARE_AI_MODEL;
    } else {
      process.env.CLOUDFLARE_AI_MODEL = originalModel;
    }
  }
});
