import React from "react";
import type { ProcessMode } from "../domain/types";

const STORY_MODES: { value: ProcessMode; label: string }[] = [
  { value: "story1", label: "Story 1: Parse" },
  { value: "story2", label: "Story 2: Checksum" },
  { value: "story3", label: "Story 3: Status Table" },
  { value: "story4", label: "Story 4: Correction" },
  { value: "story5", label: "Story 5: Hex Mode" },
];

interface StorySelectorProps {
  mode: ProcessMode;
  setMode: (mode: ProcessMode) => void;
}

export const StorySelector: React.FC<StorySelectorProps> = ({
  mode,
  setMode,
}) => (
  <div style={{ marginBottom: 16 }}>
    <label htmlFor="story-mode">Mode:</label>
    <select
      id="story-mode"
      value={mode}
      onChange={(e) => setMode(e.target.value as ProcessMode)}
      style={{ marginLeft: 8 }}
    >
      {STORY_MODES.map((m) => (
        <option key={m.value} value={m.value}>
          {m.label}
        </option>
      ))}
    </select>
  </div>
);
