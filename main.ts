import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "There's a sticky note on my fridge that just says BIRTHDAY!!! and I spent all week thinking, good for them, whoever it is.";

const MAX_CODE_POINTS = 200;

// LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR
const LINE_BREAK_CODE_POINTS = new Set([0x0a, 0x0b, 0x0c, 0x0d, 0x85, 0x2028, 0x2029]);

function validate(line: string): string {
  if (line.length === 0) {
    throw new Error("entry line is empty");
  }
  const chars = [...line];
  if (chars.length > MAX_CODE_POINTS) {
    throw new Error(
      `entry line is ${chars.length} code points, over the ${MAX_CODE_POINTS} limit`,
    );
  }
  if (chars.some((ch) => LINE_BREAK_CODE_POINTS.has(ch.codePointAt(0) ?? 0))) {
    throw new Error("entry line contains a line break");
  }
  return line;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const line = validate(LINE);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, { encoding: "utf8" });
