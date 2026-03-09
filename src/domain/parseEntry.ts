import { parseDigit } from "./parseDigit";
import type { DigitChar, Entry } from "./types";

export function parseEntry(ocrLines: [string, string, string]): Entry {
  if (ocrLines.some((line) => line.length !== 27)) {
    throw new Error("Invalid OCR entry format");
  }
  const digits: DigitChar[] = [];
  for (let i = 0; i < 9; i++) {
    const cell =
      ocrLines[0].slice(i * 3, i * 3 + 3) +
      ocrLines[1].slice(i * 3, i * 3 + 3) +
      ocrLines[2].slice(i * 3, i * 3 + 3);
    digits.push(parseDigit(cell) as DigitChar);
  }
  return {
    ocrLines,
    account: { digits },
  };
}

export function parseFile(input: string): Entry[] {
  const lines = input.replace(/\r/g, "").split("\n");
  const entries: Entry[] = [];
  for (let i = 0; i < lines.length; i += 4) {
    const ocrLines = lines.slice(i, i + 3);
    if (ocrLines.length === 3 && ocrLines.every((line) => line.length === 27)) {
      entries.push(parseEntry([ocrLines[0], ocrLines[1], ocrLines[2]]));
    }
  }
  return entries;
}
