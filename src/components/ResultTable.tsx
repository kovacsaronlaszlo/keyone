import React from "react";
import type { ProcessResult } from "../domain/types";

interface ResultTableProps {
  results: ProcessResult[];
}

export const ResultTable: React.FC<ResultTableProps> = ({ results }) => (
  <table style={{ borderCollapse: "collapse", width: "100%" }}>
    <thead>
      <tr>
        <th style={{ border: "1px solid #ccc", padding: 4 }}>Account</th>
        <th style={{ border: "1px solid #ccc", padding: 4 }}>Status</th>
        <th style={{ border: "1px solid #ccc", padding: 4 }}>Alternatives</th>
      </tr>
    </thead>
    <tbody>
      {results.map((r, idx) => (
        <tr key={idx}>
          <td style={{ border: "1px solid #ccc", padding: 4 }}>{r.account}</td>
          <td style={{ border: "1px solid #ccc", padding: 4 }}>{r.status}</td>
          <td style={{ border: "1px solid #ccc", padding: 4 }}>
            {r.status === "AMB" && r.alternatives ? (
              <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                {r.alternatives.map((alt, i) => (
                  <li key={i}>{alt}</li>
                ))}
              </ul>
            ) : null}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);
