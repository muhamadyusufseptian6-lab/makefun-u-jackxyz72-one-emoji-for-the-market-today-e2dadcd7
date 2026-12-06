// One Emoji for the Market Today — make.fun bounty
// u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7
//
// The entry is exactly ONE emoji: U+1FAE0 MELTING FACE.
// Why this emoji, for today (Sat 6 Dec 2026): Bitcoin $43,492, down 27% in
// 7 days — it fell below $46,000 yesterday, dipped to $41,034 overnight, and
// is still sliding. This is not a fresh one-day crash; it is the morning
// after, a week-long bleed. The market is not crashing today. It is melting.
// A face melting away, smiling through the pain, says that at a glance.
//
// The program writes that single emoji — and nothing else, no words, no
// newline — to /output/entry.txt, then re-reads the file and refuses to
// exit 0 unless it holds exactly one emoji character.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// U+1FAE0 MELTING FACE — the market today: melting, not crashing.
const EMOJI = "🫠";

function resolveOutputDir(): string {
  // The grader mounts /output for the entry to write into.
  if (process.env.MAKEFUN_OUTPUT_DIR) return process.env.MAKEFUN_OUTPUT_DIR;
  try {
    if (fs.statSync("/output").isDirectory()) return "/output";
  } catch {
    // /output is not present outside the grading sandbox; fall through.
  }
  const scriptDir = path.dirname(fileURLToPath(import.meta.url));
  return path.join(scriptDir, "output");
}

function main(): void {
  // The entry must be exactly one emoji: one code point, pictographic.
  const points = [...EMOJI];
  if (points.length !== 1 || !/\p{Extended_Pictographic}/u.test(points[0])) {
    throw new Error(`entry emoji must be exactly one emoji, got ${JSON.stringify(EMOJI)}`);
  }

  const outDir = resolveOutputDir();
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, "entry.txt");
  // No trailing newline: the file must hold the emoji and nothing else.
  fs.writeFileSync(outFile, EMOJI, "utf8");

  // Self-check: re-read what was written and verify it byte for byte.
  // Compare raw bytes too, so a stray BOM or newline can never slip in.
  const writtenBytes = fs.readFileSync(outFile);
  if (!writtenBytes.equals(Buffer.from(EMOJI, "utf8"))) {
    throw new Error(`entry.txt bytes failed self-check: ${writtenBytes.toString("hex")}`);
  }
  const written = writtenBytes.toString("utf8");
  const writtenPoints = [...written];
  if (
    written !== EMOJI ||
    writtenPoints.length !== 1 ||
    !/\p{Extended_Pictographic}/u.test(writtenPoints[0])
  ) {
    throw new Error(`entry.txt failed self-check: ${JSON.stringify(written)}`);
  }
  console.log(`wrote ${outFile}: ${EMOJI} (U+${EMOJI.codePointAt(0)!.toString(16).toUpperCase()})`);
}

main();
