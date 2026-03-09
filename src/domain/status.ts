import { checksum } from "./checksum";
import type { AccountNumber } from "./types";

export function resolveStatus(account: AccountNumber): "OK" | "ERR" | "ILL" {
  if (account.digits.includes("?")) return "ILL";
  return checksum(account) ? "OK" : "ERR";
}
