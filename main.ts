// Restart Required to Update: The Honest One-Line Popup — one brutally
// honest popup line, at most 199 characters, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const popup =
  "Restart required: we waited for your screen-share, 43 unsaved tabs, and a 2 a.m. deadline to move three icons, rename Settings, and forget your printer again. [Restart now] [Lie in 10 minutes]";

// The gate only accepts 1–199 characters of non-blank UTF-8 text, so refuse
// to write anything that would fail it instead of submitting a bad line.
if (popup.length < 1 || popup.length > 199 || popup.trim().length === 0) {
  throw new Error(`popup is ${popup.length} chars; the gate needs 1–199`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", popup + "\n", "utf8");
console.log(popup);
