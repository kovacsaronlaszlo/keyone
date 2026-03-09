export type OcrDigit = string;

export type DigitChar =
  | "0"
  | "1"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "7"
  | "8"
  | "9"
  | "A"
  | "B"
  | "C"
  | "D"
  | "E"
  | "F"
  | "?";

export interface AccountNumber {
  digits: DigitChar[];
}

export interface Entry {
  ocrLines: [string, string, string];
  account: AccountNumber;
}

export type Status = "OK" | "ERR" | "ILL" | "AMB";

export type ProcessMode = "story1" | "story2" | "story3" | "story4" | "story5";

export interface ProcessResult {
  account: string;
  status: Status;
  alternatives?: string[];
}

export type DigitValue = number | "?";

export interface RepairCandidate {
  account: string;
  valid: boolean;
}
