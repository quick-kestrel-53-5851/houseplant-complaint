import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Day seven. I have started photosynthesizing spite. Water me or I become your most dramatic compost.";

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("Line must not be empty");
  }
  if (line.length > 140) {
    throw new Error(`Line is ${line.length} characters, over the 140-character limit`);
  }
  const words = line.trim().split(/\s+/);
  if (words.length > 20) {
    throw new Error(`Line has ${words.length} words, over the 20-word limit`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line with no newline or carriage-return characters");
  }
  if (line.trim().split(/\s+/).length !== words.length) {
    throw new Error("Word count must be computed on the trimmed line");
  }
  if (line !== line.trim()) {
    throw new Error("Line must not have leading or trailing whitespace");
  }
  if (line.includes("  ") || line.includes("\t")) {
    throw new Error("Line must not contain double spaces or tabs");
  }
}

function main(): void {
  validate(LINE);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, LINE + "\n", "utf8");
  const written = readFileSync(outputPath, "utf8");
  if (written !== LINE + "\n") {
    throw new Error("Written entry.txt does not match the expected line");
  }
  console.log(LINE);
}

main();
