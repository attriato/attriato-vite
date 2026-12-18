import assert from "node:assert/strict";
import { test } from "node:test";
import { findUniqueRelatedVideos } from "./youtube-video-search.mjs";

function videoRenderer(videoId, title, creator, channelId) {
  return {
    videoRenderer: {
      videoId,
      title: { runs: [{ text: title }] },
      longBylineText: {
        runs: [
          {
            text: creator,
            navigationEndpoint: {
              browseEndpoint: { browseId: channelId },
            },
          },
        ],
      },
      lengthText: { simpleText: "1:00" },
    },
  };
}

test("retries redirected searches and selects videos from distinct unused channels", async () => {
  const originalFetch = globalThis.fetch;
  const searchResults = [
    videoRenderer("AAAAAAAAAAA", "Existing video", "Existing channel", "UC-existing"),
    videoRenderer("BBBBBBBBBBB", "First selected video", "First channel", "UC-first"),
    videoRenderer("CCCCCCCCCCC", "Same channel video", "First channel", "UC-first"),
    videoRenderer("DDDDDDDDDDD", "Second selected video", "Second channel", "UC-second"),
  ];
  let searchCalls = 0;
  const embeddedVideoIds = [];

  globalThis.fetch = async (input) => {
    const url = new URL(input);

    if (url.pathname === "/results") {
      searchCalls += 1;
      if (searchCalls === 1) {
        return new Response(null, { status: 302 });
      }

      return new Response(JSON.stringify(searchResults), { status: 200 });
    }

    const videoUrl = new URL(url.searchParams.get("url"));
    const videoId = videoUrl.searchParams.get("v");
    embeddedVideoIds.push(videoId);
    const channelUrl =
      videoId === "BBBBBBBBBBB" || videoId === "CCCCCCCCCCC"
        ? "https://www.youtube.com/@first"
        : "https://www.youtube.com/@second";

    return new Response(
      JSON.stringify({
        type: "video",
        title: `Title ${videoId}`,
        author_name: channelUrl.endsWith("@first") ? "First channel" : "Second channel",
        author_url: channelUrl,
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  };

  try {
    const usedVideoIds = new Set(["AAAAAAAAAAA"]);
    const videos = await findUniqueRelatedVideos(
      { name: "Test topic", shortName: "Test" },
      "Test question?",
      usedVideoIds,
    );

    assert.deepEqual(
      videos.map(({ videoId }) => videoId),
      ["BBBBBBBBBBB", "DDDDDDDDDDD"],
    );
    assert.equal(new Set(videos.map(({ channelUrl }) => channelUrl)).size, 2);
    assert.deepEqual(embeddedVideoIds, [
      "BBBBBBBBBBB",
      "CCCCCCCCCCC",
      "DDDDDDDDDDD",
    ]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
