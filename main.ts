import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME: string = "Old Man Tomorrow";

const MIN_LENGTH = 1;
const MAX_LENGTH = 60;
const OUTPUT_FILE = "entry.txt";
const DEFAULT_OUTPUT_DIR = "/output";

// LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR
const LINE_BREAK = /[\n\v\f\r\u0085\u2028\u2029]/;

function validate(text: string): string {
  if (LINE_BREAK.test(text)) {
    throw new Error("Name must not contain a line break.");
  }
  const length = [...text].length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `Name must be ${MIN_LENGTH} to ${MAX_LENGTH} characters (got ${length}).`,
    );
  }
  return text;
}

function main(): void {
  const name = validate(NAME);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || DEFAULT_OUTPUT_DIR;
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, OUTPUT_FILE), name + "\n", "utf8");
}

main();
