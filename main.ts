import fs from "fs";
import path from "path";

process.umask(0o022);

const letter = [
  "Dear future me,",
  "",
  "Remember refreshing the chart 400 times in one night and calling it research? The coin didn't need you awake; your rent did. You weren't holding an investment — you were holding a phone, hoping it would apologize.",
  "",
  "So, plainly: size every bet so being wrong is boring. If a red candle can ruin your sleep, it was never a position; it was a hostage situation.",
  "",
  "Sleep first. The market will still be there, and so will you — if you let yourself.",
  "",
  "— Past you, still learning",
].join("\n");

const outDir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = path.join(outDir, "entry.txt");
fs.writeFileSync(outFile, letter + "\n", "utf8");
fs.chmodSync(outFile, 0o644);
