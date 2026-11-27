// One Emoji, One Dream Vacation — entry program (Kirana, 28 Nov 2026).
// Writes exactly one emoji to /output/entry.txt: the slot machine.
// One glyph, four bytes, no trailing newline — the whole trip fits in a pull.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const EMOJI = "🎰";
const TARGET = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(TARGET, EMOJI, "utf8");
chmodSync(TARGET, 0o644);
