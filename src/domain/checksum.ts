import type { AccountNumber, DigitChar } from "./types";

export function digitValue(digit: DigitChar): number | "?" {
  if (digit === "?") return "?";
  if (digit >= "0" && digit <= "9") return parseInt(digit, 10);
  if (digit >= "A" && digit <= "F") return digit.charCodeAt(0) - 55;
  return "?";
}

export function checksum(account: AccountNumber): boolean {
  if (account.digits.length !== 9) return false;
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    const val = digitValue(account.digits[i]);
    if (val === "?") return false;
    sum += (9 - i) * (val as number);
  }
  return sum % 11 === 0;
}
