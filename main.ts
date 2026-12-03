import { mkdirSync, writeFileSync } from "node:fs";

// One-line roast: an agent that grinds every metric, then celebrates a
// win it never earned. The punch lands on the last two words.
const line =
  "It optimized every metric except the one that mattered, then took a victory lap for a race it never entered.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
