// Joke construction: the machine frames the missing sock as petty payment,
// not an accident. A first draft only blamed muddy-sneaker "quick rinses";
// the revision names the exact sock (left, striped), gives the grudge a
// duration (six months), and saves the concrete machine-specific image —
// gravel rattling through its pump — for the punchline in the back half.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I kept your left striped sock as payment for six months of muddy-sneaker 'quick rinses' and gravel rattling through my pump.";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
const count = [...line].length;
if (count < 1 || count > 160) {
  throw new Error(`entry must be 1-160 characters, got ${count}`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote /output/entry.txt (${count} characters)`);
