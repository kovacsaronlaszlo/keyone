import React from "react";
import { BankOcrProvider } from "./components/BankOcrContext";
import { useBankOcr } from "./components/BankOcrContextProvider";
import { InputPanel } from "./components/InputPanel";
import { RawResultList } from "./components/RawResultList";
import { ResultTable } from "./components/ResultTable";
import { StorySelector } from "./components/StorySelector";

import "./App.css";

const AppContent: React.FC = () => {
  const {
    mode,
    input,
    setInput,
    handleProcess,
    handleSample,
    results,
    setMode,
  } = useBankOcr();
  return (
    <section
      style={{
        display: "flex",
        width: "100%",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div
        style={{
          maxWidth: 800,
          padding: 24,
          alignItems: "center",
        }}
      >
        <h2>Bank OCR Kata Web App</h2>
        <StorySelector mode={mode} setMode={setMode} />
        <InputPanel
          input={input}
          setInput={setInput}
          onProcess={handleProcess}
          onSample={handleSample}
        />
        {mode === "story1" ? (
          <RawResultList results={results} />
        ) : (
          <ResultTable results={results} />
        )}
      </div>
    </section>
  );
};

export const App: React.FC = () => (
  <BankOcrProvider>
    <AppContent />
  </BankOcrProvider>
);
