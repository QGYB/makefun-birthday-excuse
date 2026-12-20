import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The cake said Happy Birthday Karen, you are not Karen, and I spent your whole birthday at the bakery demanding $34 back on principle.";

const MAX_CODE_POINTS = 200;

// Line feed, vertical tab, form feed, carriage return, next line,
// line separator, paragraph separator.
const LINE_BREAK_CODE_POINTS = [0x0a, 0x0b, 0x0c, 0x0d, 0x85, 0x2028, 0x2029];

function validate(line: string): string {
  if (line.length === 0) {
    throw new Error("entry line is empty");
  }
  const chars = Array.from(line);
  if (chars.length > MAX_CODE_POINTS) {
    throw new Error(
      `entry line is ${chars.length} code points, limit is ${MAX_CODE_POINTS}`,
    );
  }
  for (const ch of chars) {
    if (LINE_BREAK_CODE_POINTS.includes(ch.codePointAt(0) ?? -1)) {
      throw new Error("entry line contains a line break");
    }
  }
  return line;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const line = validate(LINE);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, { encoding: "utf8" });
