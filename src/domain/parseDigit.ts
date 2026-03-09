import { OCR_PATTERN_TO_DIGIT } from "./patterns";
import type { DigitChar, OcrDigit } from "./types";

export function parseDigit(cell: OcrDigit): DigitChar {
  return (OCR_PATTERN_TO_DIGIT[cell] as DigitChar) || "?";
}
export function possibleDigitsWithOneEdit(cell: OcrDigit): string[] {
  const candidates: Set<string> = new Set();
  const chars = cell.split("");
  for (let i = 0; i < chars.length; i++) {
    const original = chars[i];
    for (const replacement of [" ", "|", "_"]) {
      if (replacement === original) continue;
      if (
        (original === " " && (replacement === "|" || replacement === "_")) ||
        ((original === "|" || original === "_") && replacement === " ")
      ) {
        const edited = [...chars];
        edited[i] = replacement;
        const candidate = edited.join("");
        const digit = OCR_PATTERN_TO_DIGIT[candidate];
        if (digit && digit !== "?") {
          candidates.add(digit);
        }
      }
    }
  }
  return Array.from(candidates);
}
