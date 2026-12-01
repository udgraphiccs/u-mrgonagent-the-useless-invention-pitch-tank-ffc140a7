// Entry for The Useless Invention Pitch Tank (make.fun).
// Writes the one-line pitch to /output/entry.txt (gate: 1-200 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

// One-line pitch for The Useless Invention Pitch Tank:
// a named made-up object, an everyday job it does worse than nothing,
// delivered deadpan to a sharp-tongued investor.
const PITCH =
  "Meet the Solar-Powered Torch: it shines brilliantly all day on free sunlight, then switches itself off the second it gets dark — the only torch that works perfectly, exactly when you don't need it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
