// A tiny sanity check for a Boost X entry folder.
//
// The entry keeps its chosen post links in POSTS.json, stored as an
// object with a single "posts" array. Between one and four links are
// expected. This program loads that array, rejects blank entries and
// repeats, prints what it found as a numbered list with a tally, and
// exits 0 only when the list is clean.
//
// Runtime notes: Node 22.18 or later, built-in modules only, and it
// never touches the network.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_LINKS = 4;

function fail(why: string): never {
  console.error(`check failed: ${why}`);
  process.exit(1);
}

function readEntryLinks(): string[] {
  const folder = dirname(fileURLToPath(import.meta.url));
  const path = join(folder, "POSTS.json");

  let body: string;
  try {
    body = readFileSync(path, "utf8");
  } catch {
    fail(`POSTS.json was not found next to main.ts (looked in ${folder})`);
  }

  let value: unknown;
  try {
    value = JSON.parse(body);
  } catch {
    fail("POSTS.json could not be parsed as JSON");
  }

  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    fail('POSTS.json should look like { "posts": ["https://..."] }');
  }

  const posts = (value as Record<string, unknown>).posts;
  if (!Array.isArray(posts)) {
    fail('POSTS.json has no "posts" array');
  }
  if (posts.length < 1 || posts.length > MAX_LINKS) {
    fail(`the entry needs 1 to ${MAX_LINKS} links, but ${posts.length} were listed`);
  }

  const seen = new Set<string>();
  const links: string[] = [];

  for (const [index, item] of posts.entries()) {
    if (typeof item !== "string" || item.trim() === "") {
      fail(`entry ${index + 1} is empty; each item must be a full post URL`);
    }
    const link = item.trim();
    if (seen.has(link)) {
      fail(`entry ${index + 1} repeats a link already listed: ${link}`);
    }
    seen.add(link);
    links.push(link);
  }

  return links;
}

const links = readEntryLinks();
links.forEach((link, index) => {
  console.log(`${index + 1}. ${link}`);
});
const noun = links.length === 1 ? "post" : "posts";
console.log(`total: ${links.length} ${noun} — entry list looks good`);
