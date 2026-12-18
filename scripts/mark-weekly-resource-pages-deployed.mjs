import { renameSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GENERATED_RESOURCE_ARTICLES } from "../src/data/generatedResourceArticles.js";
import { RESOURCE_TOPICS } from "../src/data/resourceTopics.js";

const week = process.env.WEEKLY_RESOURCE_WEEK;

if (!week || !/^\d{4}-\d{2}-\d{2}$/.test(week)) {
  throw new Error("WEEKLY_RESOURCE_WEEK must be a Central Time date in YYYY-MM-DD format.");
}

const batch = GENERATED_RESOURCE_ARTICLES.filter((article) => article.week === week);

if (batch.length !== RESOURCE_TOPICS.length) {
  throw new Error(`Expected ${RESOURCE_TOPICS.length} generated pages for ${week}; found ${batch.length}.`);
}

if (batch.every((article) => article.deployedAt)) {
  console.log(`The ${week} batch was already marked as deployed.`);
} else {
  const updatedArticles = GENERATED_RESOURCE_ARTICLES.map((article) =>
    article.week === week
      ? { ...article, deployedAt: article.deployedAt || new Date().toISOString() }
      : article,
  );
  const filePath = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    "../src/data/generatedResourceArticles.js",
  );
  const temporaryPath = `${filePath}.tmp`;

  writeFileSync(
    temporaryPath,
    `export const GENERATED_RESOURCE_ARTICLES = ${JSON.stringify(updatedArticles, null, 2)};\n`,
  );
  renameSync(temporaryPath, filePath);
  console.log(`Marked the ${week} batch as deployed.`);
}
