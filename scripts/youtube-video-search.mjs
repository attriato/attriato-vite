function extractJsonObject(source, start) {
  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let index = start; index < source.length; index += 1) {
    const character = source[index];

    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (character === "\\") {
        escaped = true;
      } else if (character === "\"") {
        inString = false;
      }
      continue;
    }

    if (character === "\"") {
      inString = true;
    } else if (character === "{") {
      depth += 1;
    } else if (character === "}") {
      depth -= 1;
      if (depth === 0) {
        return source.slice(start, index + 1);
      }
    }
  }

  return null;
}

export function parseYouTubeSearchResults(html) {
  const results = [];
  const seenIds = new Set();
  const rendererPattern = /"videoRenderer"\s*:\s*\{/g;
  let match;

  while ((match = rendererPattern.exec(html)) !== null) {
    const objectStart = html.indexOf("{", match.index);
    const objectSource = extractJsonObject(html, objectStart);
    if (!objectSource) {
      continue;
    }

    let renderer;
    try {
      renderer = JSON.parse(objectSource);
    } catch {
      continue;
    }

    const videoId = renderer.videoId;
    const title = renderer.title?.runs?.map((run) => run.text).join("").trim();
    const channel = renderer.longBylineText?.runs?.[0];
    const creator = channel?.text?.trim();
    const channelId = channel?.navigationEndpoint?.browseEndpoint?.browseId;
    const duration = renderer.lengthText?.simpleText;

    if (
      !/^[A-Za-z0-9_-]{11}$/.test(videoId || "") ||
      !title ||
      !creator ||
      !channelId ||
      !duration ||
      seenIds.has(videoId)
    ) {
      continue;
    }

    seenIds.add(videoId);
    results.push({ videoId, title, creator, channelId });
  }

  return results;
}

async function getPublicVideo(videoId) {
  const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const response = await fetch(
    `https://www.youtube.com/oembed?url=${encodeURIComponent(watchUrl)}&format=json`,
    { redirect: "manual", signal: AbortSignal.timeout(10_000) },
  );

  if (!response.ok || response.status >= 300) {
    return null;
  }

  const metadata = await response.json();

  if (metadata.type !== "video" || !metadata.title || !metadata.author_name || !metadata.author_url) {
    return null;
  }

  return {
    videoId,
    title: metadata.title,
    creator: metadata.author_name,
    channelUrl: metadata.author_url,
  };
}

export async function findUniqueRelatedVideos(topic, question, usedVideoIds, count = 2) {
  const queries = [
    `${question} ${topic.name} tutorial`,
    `${question} ${topic.shortName} guide`,
  ];
  const candidates = [];
  const seenIds = new Set();
  const failedQueries = [];

  for (const query of queries) {
    let response;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      response = await fetch(
        `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
        {
          redirect: "manual",
          headers: { "User-Agent": "Mozilla/5.0 (compatible; AttriatoResourceBot/1.0)" },
          signal: AbortSignal.timeout(20_000),
        },
      );

      if (response.status < 300 || response.status >= 400) {
        break;
      }

      await response.body?.cancel();
      if (attempt < 2) {
        await new Promise((resolve) => setTimeout(resolve, 250 * (attempt + 1)));
      }
    }

    if (!response.ok || response.status >= 300) {
      failedQueries.push(`${response.status} for "${query}"`);
      continue;
    }

    for (const result of parseYouTubeSearchResults(await response.text())) {
      if (!seenIds.has(result.videoId)) {
        seenIds.add(result.videoId);
        candidates.push(result);
      }
    }
  }

  if (candidates.length === 0 && failedQueries.length > 0) {
    throw new Error(
      `YouTube search failed for: ${question} (${failedQueries.join("; ")})`,
    );
  }

  const videos = [];
  const channelUrls = new Set();

  for (const candidate of candidates) {
    if (usedVideoIds.has(candidate.videoId)) {
      continue;
    }

    const video = await getPublicVideo(candidate.videoId);
    if (!video || channelUrls.has(video.channelUrl)) {
      continue;
    }

    usedVideoIds.add(video.videoId);
    channelUrls.add(video.channelUrl);
    videos.push(video);

    if (videos.length === count) {
      return videos;
    }
  }

  throw new Error(
    `Could not find ${count} unique, embeddable videos from different channels for: ${question}${failedQueries.length > 0 ? `; search failures: ${failedQueries.join("; ")}` : ""}`,
  );
}
