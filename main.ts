import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I have 12,000 photos of your ceiling, 47 alarms you ignore, and somehow I'm the one who needs a factory reset?";

if (line.length < 1 || line.length > 200) {
  throw new Error("entry line must be 1-200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
