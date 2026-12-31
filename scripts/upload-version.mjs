// Uploads dist/ as a new version of the Worker, without sending anyone to it, and opens it at its own address. Fails
// unless its pages answer. Writes `version` and `url` for the workflow.
//   node scripts/upload-version.mjs [--preview-alias pr-12]
import { execFileSync } from "node:child_process";
import { appendFileSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

const report = join(tmpdir(), `wrangler-${process.pid}.ndjson`);
execFileSync(
  "npx",
  ["wrangler", "versions", "upload", ...process.argv.slice(2)],
  {
    stdio: "inherit",
    env: { ...process.env, WRANGLER_OUTPUT_FILE_PATH: report },
  },
);
const upload = readFileSync(report, "utf8")
  .split("\n")
  .filter(Boolean)
  .map((line) => JSON.parse(line))
  .find((entry) => entry.type === "version-upload");
const url = upload?.preview_alias_url ?? upload?.preview_url;
if (!upload?.version_id || !url)
  throw new Error("wrangler reported no version or no address for it");

for (const path of [
  "/health",
  "/",
  "/vi",
  "/cv",
  "/Nguyen-Dinh-Ngoc-CV-EN.pdf",
]) {
  let status;
  // A new address takes a few seconds to answer.
  for (let tries = 0; tries < 12 && status !== 200; tries++) {
    if (tries) await sleep(5000);
    status = await fetch(url + path, {
      method: "HEAD",
      redirect: "manual",
    }).then(
      (r) => r.status,
      (e) => e.message,
    );
  }
  if (status !== 200) throw new Error(`${url}${path} answered ${status}`);
}
if (process.env.GITHUB_OUTPUT)
  appendFileSync(
    process.env.GITHUB_OUTPUT,
    `version=${upload.version_id}\nurl=${url}\n`,
  );
console.log(`${upload.version_id} answers at ${url}`);
