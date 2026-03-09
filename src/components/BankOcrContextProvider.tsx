import { createContext, useContext } from "react";
import type { BankOcrContextProps } from "./BankOcrContext";

export const BankOcrContext = createContext<BankOcrContextProps | undefined>(
  undefined,
);

export const useBankOcr = () => {
  const ctx = useContext(BankOcrContext);
  if (!ctx) throw new Error("BankOcrContext not found");
  return ctx;
};
