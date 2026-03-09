import React from "react";
import type { ProcessResult } from "../domain/types";

interface RawResultListProps {
  results: ProcessResult[];
}

export const RawResultList: React.FC<RawResultListProps> = ({ results }) => (
  <div>
    <h3>Parsed Account Numbers</h3>
    <ul>
      {results.map((r, idx) => (
        <li key={idx}>{r.account}</li>
      ))}
    </ul>
  </div>
);
