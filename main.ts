// One-Liner Laughs: A Beginner's Joke Bounty entry.
// Gate: /output/entry.txt must be UTF-8 text, 1 to 200 characters,
// and not only white space; only a valid entry reaches the judge.
// This program is deterministic: it always writes the same fixed
// one-sentence line, with no randomness, input, network, or clock.
// The line is kept short so the twist lands on the first read.
// Running it again simply rewrites the identical output file.
// The joke stays in one sentence: a tidy plan in the first half,
// then the small self-inflicted failure as the closing twist.
// No trailing newline is added, so the character count is exact.
// The output directory is created first in case it does not exist.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I bought a diary to get organized, and page one is already an apology for forgetting to use it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
