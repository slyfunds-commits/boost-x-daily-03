// Boost X Daily 20261201-0600 — the program is a courier, not the entry.
//
// The entry is up to four of our own posts on X, each quoting or replying
// directly to a different post of @makefunai's pool. This program only copies
// POSTS.json (the list of those posts' addresses) from the repository to the
// output directory, so the house can read it. Nothing it writes is scored.
//
// Deterministic: a plain file copy. No network, no clock, no randomness —
// two runs write the same bytes and exit 0. The output keeps the same name,
// POSTS.json, so the house reads it from the repository and from the output
// alike.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
const posts = readFileSync(join(botDir, "POSTS.json"));
writeFileSync(join(outDir, "POSTS.json"), posts);
