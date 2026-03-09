import { repair } from "./repair";
import { resolveStatus } from "./status";
import type { Entry, ProcessResult } from "./types";

export function processEntry(
  entry: Entry,
  mode: "story1" | "story2" | "story3" | "story4" | "story5",
): ProcessResult {
  const accountStr = entry.account.digits.join("");
  switch (mode) {
    case "story1":
      return { account: accountStr, status: "OK" };
    case "story2":
    case "story3":
      return { account: accountStr, status: resolveStatus(entry.account) };
    case "story4":
    case "story5": {
      const status = resolveStatus(entry.account);
      if (status === "OK") {
        return { account: accountStr, status };
      }
      const candidates = repair(entry);
      if (candidates.length === 1) {
        return { account: candidates[0].account, status: "OK" };
      } else if (candidates.length > 1) {
        return {
          account: accountStr,
          status: "AMB",
          alternatives: candidates.map((c) => c.account),
        };
      } else {
        return { account: accountStr, status };
      }
    }
    default:
      return { account: accountStr, status: "ILL" };
  }
}

export function processEntries(
  entries: Entry[],
  mode: "story1" | "story2" | "story3" | "story4" | "story5",
): ProcessResult[] {
  return entries.map((entry) => processEntry(entry, mode));
}
