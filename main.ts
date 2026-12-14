// The Funniest Excuse You Overslept With — writes the champion excuse.
// Gate: /output/entry.txt must be UTF-8, 1-120 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const setup = "I set my alarm across the room";
const turn = "sleepwalked over to tuck it in like a baby";
const punch = "and went back to bed";

const GATE_MIN = 1;
const GATE_MAX = 120;

const line = `${setup}, ${turn}, ${punch}.`;

// Audit-hardened validation: single line, inside the gate, punch intact.
if (
  line.length < GATE_MIN ||
  line.length > GATE_MAX ||
  line.trim().length === 0 ||
  line.includes("\n") ||
  !line.endsWith("went back to bed.")
) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

// Deterministic: same line every run, no network, no dependencies.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`wrote ${line.length} chars`);
