export const OCR_PATTERNS: Record<string, string> = {
  "0": " _ " + "| |" + "|_|",
  "1": "   " + "  |" + "  |",
  "2": " _ " + " _|" + "|_ ",
  "3": " _ " + " _|" + " _|",
  "4": "   " + "|_|" + "  |",
  "5": " _ " + "|_ " + " _|",
  "6": " _ " + "|_ " + "|_|",
  "7": " _ " + "  |" + "  |",
  "8": " _ " + "|_|" + "|_|",
  "9": " _ " + "|_|" + " _|",

  A: " _ " + "|_|" + "| |",
  B: " _ " + "|_|" + "|_|",
  C: " _ " + "|  " + "|_ ",
  D: " _ " + "| |" + "|_|",
  E: " _ " + "|_ " + "|_ ",
  F: " _ " + "|_ " + "|  ",
};

export const OCR_PATTERN_TO_DIGIT: Record<string, string> = Object.fromEntries(
  Object.entries(OCR_PATTERNS).map(([digit, pattern]) => [pattern, digit]),
);
