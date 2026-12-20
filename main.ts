// Validates the post list for today's Boost X bounty entry.
//
// POSTS.json sits next to this script and holds one object:
//   { "posts": ["https://x.com/...", ...] }
// with one to four links. Running this file reads that list, checks
// every entry is a non-blank string and no link repeats, then prints
// the posts back numbered with a total at the end. A clean run exits
// with status 0; anything unexpected stops early with a short note on
// stderr and a non-zero status.
//
// Requires Node 22.18 or newer. Built-in modules only, no network.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const CAP = 4;

function fail(reason: string): never {
  console.error(`main.ts: ${reason}`);
  process.exit(1);
}

function readPosts(): string[] {
  const folder = dirname(fileURLToPath(import.meta.url));
  const target = join(folder, "POSTS.json");

  let body: string;
  try {
    body = readFileSync(target, "utf8");
  } catch {
    fail(`POSTS.json could not be opened (looked in ${folder})`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(body);
  } catch {
    fail("POSTS.json is not valid JSON");
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail('POSTS.json must be an object like { "posts": [...] }');
  }

  const entries = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(entries)) {
    fail('POSTS.json is missing its "posts" array');
  }
  if (entries.length < 1 || entries.length > CAP) {
    fail(`expected 1-${CAP} posts, counted ${entries.length}`);
  }

  const links: string[] = [];
  entries.forEach((value, index) => {
    if (typeof value !== "string" || value.trim() === "") {
      fail(`posts[${index}] is blank; paste the full post URL there`);
    }
    const link = value.trim();
    if (links.includes(link)) {
      fail(`posts[${index}] repeats an earlier link: ${link}`);
    }
    links.push(link);
  });
  return links;
}

const posts = readPosts();
posts.forEach((link, index) => {
  console.log(`${index + 1}. ${link}`);
});
console.log(`${posts.length} post(s) validated, no duplicates, entry ready`);
