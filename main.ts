import { mkdirSync, writeFileSync } from "node:fs";

// The cat's excuse: one line, first person, and not remotely sorry.
// The joke is built from three concrete beats a real cat would recognise:
// the stolen sunbeam, the slow warning taps, and gravity as the accomplice
// who signs off on the eviction.
const excuse =
  "Your mug was sitting in my sunbeam, so I tapped it three times as a warning; it chose not to move, and gravity signed the eviction notice.";

// Fail loudly rather than submit something the gate would refuse:
// exactly one non-blank line of 1-280 characters.
const count = [...excuse].length;
if (!excuse.trim() || count > 280 || /[\r\n]/.test(excuse)) {
  throw new Error(`excuse must be one line of 1-280 characters, got ${count}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(`Wrote /output/entry.txt (${count} characters)`);
