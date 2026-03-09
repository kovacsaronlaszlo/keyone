import React, { useRef } from "react";

interface InputPanelProps {
  input: string;
  setInput: (input: string) => void;
  onProcess: () => void;
  onSample: (sample: string) => void;
}

export const InputPanel: React.FC<InputPanelProps> = ({
  input,
  setInput,
  onProcess,
  onSample,
}) => {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setInput((ev.target?.result as string) || "");
      };
      reader.readAsText(file);
    }
  };

  return (
    <div style={{ marginBottom: 16 }}>
      <textarea
        rows={8}
        cols={60}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Paste OCR input here"
        style={{ display: "block", marginBottom: 8, width: "100%" }}
      />
      <input
        type="file"
        accept=".txt"
        ref={fileRef}
        onChange={handleFile}
        style={{ marginBottom: 8 }}
      />
      <button onClick={onProcess} style={{ marginRight: 8 }}>
        Process
      </button>
      <button onClick={() => onSample("decimal")}>Sample Decimal</button>
      <button onClick={() => onSample("hex")}>Sample Hex</button>
      <button onClick={() => onSample("ill")}>Sample ILL</button>
      <button onClick={() => onSample("amb")}>Sample AMB</button>
    </div>
  );
};
