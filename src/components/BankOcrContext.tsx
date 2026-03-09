import React, { useState } from "react";
import { parseFile } from "../domain/parseEntry";
import { processEntries } from "../domain/process";
import type { ProcessMode, ProcessResult } from "../domain/types";
import { BankOcrContext } from "./BankOcrContextProvider";

export type BankOcrContextProps = {
  mode: ProcessMode;
  setMode: (mode: ProcessMode) => void;
  input: string;
  setInput: (input: string) => void;
  results: ProcessResult[];
  handleProcess: () => void;
  handleSample: (type: string) => void;
};

export const BankOcrProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [mode, setMode] = useState<ProcessMode>("story1");
  const [input, setInput] = useState("");
  const [results, setResults] = useState<ProcessResult[]>([]);

  const SAMPLE_DECIMAL =
    "    _  _     _  _  _  _  _ \n" +
    "  | _| _||_||_ |_   ||_||_||\n" +
    "  ||_  _|  | _||_|  ||_| _|\n" +
    "\n";
  const SAMPLE_HEX =
    " _  _  _  _  _  _  _  _  _ \n" +
    "|_|  | _| _| _| _| _| _| _|\n" +
    "| |  | _| _| _| _| _| _| _|\n" +
    "\n";
  const SAMPLE_ILL = SAMPLE_DECIMAL;
  const SAMPLE_AMB = SAMPLE_DECIMAL;

  const handleProcess = () => {
    try {
      const entries = parseFile(input);
      const processed = processEntries(entries, mode);
      setResults(processed);
    } catch {
      setResults([]);
    }
  };

  const handleSample = (type: string) => {
    switch (type) {
      case "decimal":
        setInput(SAMPLE_DECIMAL);
        break;
      case "hex":
        setInput(SAMPLE_HEX);
        break;
      case "ill":
        setInput(SAMPLE_ILL);
        break;
      case "amb":
        setInput(SAMPLE_AMB);
        break;
      default:
        setInput("");
    }
  };

  return (
    <BankOcrContext.Provider
      value={{
        mode,
        setMode,
        input,
        setInput,
        results,
        handleProcess,
        handleSample,
      }}
    >
      {children}
    </BankOcrContext.Provider>
  );
};
