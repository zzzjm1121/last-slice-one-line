// Last Slice, One Line — make.fun one-liner entry.
// Writes one original funny line, in the voice of the last slice of
// pizza left in the box that nobody took, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "They shut the lid at nine and called me tomorrow's lunch. It's 2 a.m., the fridge light is on, and tomorrow just walked in hungry.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
