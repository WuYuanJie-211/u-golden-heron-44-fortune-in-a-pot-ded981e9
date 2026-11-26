import * as fs from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

// Fortune in a Pot — a houseplant's fortune, one line, 108 characters.
// A snake plant's fortune: it thrives on the neglect other plants would
// resent, and rewards its owner the moment they stop hovering over it.
const fortune =
  "Your snake plant predicts one neglected month, zero complaints, and a new leaf the day you stop checking it.";

if (fortune.length > 120) {
  throw new Error(`Fortune is ${fortune.length} characters, over the 120-character gate.`);
}

fs.writeFileSync(OUTPUT_PATH, fortune + "\n", { mode: 0o644 });
fs.chmodSync(OUTPUT_PATH, 0o644);
