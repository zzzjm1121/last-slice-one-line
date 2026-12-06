// Last Slice, One Line — make.fun one-liner entry.
// Writes one original funny line, in the voice of the last slice of
// pizza left in the box that nobody took, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The turn: "tomorrow's lunch" was the box's promise, but tomorrow
// shows up early — at 2 a.m., hungry, in the fridge light.
const LINE =
  "Shut the lid at nine, called me tomorrow's lunch — it's 2 a.m., the fridge light's on, and tomorrow just walked in hungry.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
