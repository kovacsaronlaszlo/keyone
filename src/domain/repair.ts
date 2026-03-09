import { checksum } from "./checksum";
import { possibleDigitsWithOneEdit } from "./parseDigit";
import type { Entry, RepairCandidate } from "./types";

function getDigitCell(ocrLines: [string, string, string], idx: number): string {
  return (
    ocrLines[0].slice(idx * 3, idx * 3 + 3) +
    ocrLines[1].slice(idx * 3, idx * 3 + 3) +
    ocrLines[2].slice(idx * 3, idx * 3 + 3)
  );
}

export function repair(entry: Entry): RepairCandidate[] {
  const { ocrLines, account } = entry;
  const validAccounts = new Set<string>();

  for (let digitIdx = 0; digitIdx < 9; digitIdx++) {
    const cell = getDigitCell(ocrLines, digitIdx);
    const altDigits = possibleDigitsWithOneEdit(cell);
    for (const altDigit of altDigits) {
      const candidateDigits = [...account.digits];
      candidateDigits[digitIdx] = altDigit as import("./types").DigitChar;
      if (!candidateDigits.includes("?")) {
        const candidateStr = candidateDigits.join("");
        if (checksum({ digits: candidateDigits })) {
          validAccounts.add(candidateStr);
        }
      }
    }
  }

  return Array.from(validAccounts).map((account) => ({ account, valid: true }));
}
