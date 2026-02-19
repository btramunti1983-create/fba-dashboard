import type { HistoryEntry } from "../types";

interface Props {
  entries: HistoryEntry[];
}

const domainColors: Record<string, { bg: string; text: string }> = {
  Replenish: { bg: "#FEF3C7", text: "#F59E0B" },
  Strategy: { bg: "#EDE9FE", text: "#7C3AED" },
  Stockout: { bg: "#FEE2E2", text: "#DC2626" },
  Reorder: { bg: "#D1FAE5", text: "#059669" },
};

const decisionColors: Record<string, { bg: string; text: string }> = {
  Approved: { bg: "#D1FAE5", text: "#059669" },
  Rejected: { bg: "#FEE2E2", text: "#DC2626" },
  "Pending POC": { bg: "#FEF3C7", text: "#F59E0B" },
};

function DomainBadge({ domain }: { domain: string }) {
  const colors = domainColors[domain] || { bg: "#F1F5F9", text: "#64748B" };
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap"
      style={{ backgroundColor: colors.bg, color: colors.text }}
    >
      {domain}
    </span>
  );
}

function DecisionBadge({ decision }: { decision: string }) {
  const colors = decisionColors[decision] || { bg: "#F1F5F9", text: "#64748B" };
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap"
      style={{ backgroundColor: colors.bg, color: colors.text }}
    >
      {decision}
    </span>
  );
}

function ScoreIndicator({ score }: { score: number }) {
  const isHigh = score >= 80;
  return (
    <span
      className="inline-flex items-center justify-center rounded-full text-xs font-bold"
      style={{
        width: 24,
        height: 24,
        backgroundColor: isHigh ? "#D1FAE5" : "#FEF3C7",
        color: isHigh ? "#059669" : "#F59E0B",
      }}
    >
      {score}
    </span>
  );
}

function getStatusStyle(status: string): { color: string } {
  switch (status.toLowerCase()) {
    case "completed":
    case "success":
    case "done":
      return { color: "#059669" };
    case "failed":
    case "error":
      return { color: "#DC2626" };
    case "pending":
    case "in progress":
    case "running":
      return { color: "#F59E0B" };
    default:
      return { color: "#718096" };
  }
}

export default function HistoryTable({ entries }: Props) {
  if (entries.length === 0) {
    return (
      <div className="text-sm py-12 text-center" style={{ color: "#718096" }}>
        No history entries found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse" style={{ minWidth: 900 }}>
        <thead>
          <tr style={{ backgroundColor: "#f8fafc" }}>
            <th
              className="px-3 py-3 text-xs font-semibold uppercase tracking-wider text-left"
              style={{ color: "#718096", borderBottom: "1px solid #e2e8f0" }}
            >
              ID
            </th>
            <th
              className="px-3 py-3 text-xs font-semibold uppercase tracking-wider text-left"
              style={{ color: "#718096", borderBottom: "1px solid #e2e8f0" }}
            >
              Date
            </th>
            <th
              className="px-3 py-3 text-xs font-semibold uppercase tracking-wider text-left"
              style={{ color: "#718096", borderBottom: "1px solid #e2e8f0" }}
            >
              Action
            </th>
            <th
              className="px-3 py-3 text-xs font-semibold uppercase tracking-wider text-center"
              style={{ color: "#718096", borderBottom: "1px solid #e2e8f0" }}
            >
              Domain
            </th>
            <th
              className="px-3 py-3 text-xs font-semibold uppercase tracking-wider text-center"
              style={{ color: "#718096", borderBottom: "1px solid #e2e8f0" }}
            >
              Decision
            </th>
            <th
              className="px-3 py-3 text-xs font-semibold uppercase tracking-wider text-left"
              style={{ color: "#718096", borderBottom: "1px solid #e2e8f0" }}
            >
              Status
            </th>
            <th
              className="px-3 py-3 text-xs font-semibold uppercase tracking-wider text-center"
              style={{ color: "#718096", borderBottom: "1px solid #e2e8f0" }}
            >
              Score
            </th>
            <th
              className="px-3 py-3 text-xs font-semibold uppercase tracking-wider text-left"
              style={{ color: "#718096", borderBottom: "1px solid #e2e8f0" }}
            >
              Impact
            </th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, index) => {
            const statusStyle = getStatusStyle(entry.status);

            return (
              <tr
                key={entry.id}
                style={{
                  backgroundColor: index % 2 === 0 ? "#ffffff" : "#f8fafc",
                }}
              >
                {/* ID */}
                <td
                  className="px-3 py-3 text-sm font-mono"
                  style={{
                    color: "#718096",
                    borderBottom: "1px solid #e2e8f0",
                  }}
                >
                  {entry.id}
                </td>

                {/* Date */}
                <td
                  className="px-3 py-3 text-sm whitespace-nowrap"
                  style={{
                    color: "#1e293b",
                    borderBottom: "1px solid #e2e8f0",
                  }}
                >
                  {entry.date}
                </td>

                {/* Action */}
                <td
                  className="px-3 py-3 text-sm"
                  style={{
                    color: "#1e293b",
                    borderBottom: "1px solid #e2e8f0",
                    maxWidth: 220,
                  }}
                >
                  <span className="truncate block" title={entry.action}>
                    {entry.action}
                  </span>
                </td>

                {/* Domain */}
                <td
                  className="px-3 py-3 text-center"
                  style={{ borderBottom: "1px solid #e2e8f0" }}
                >
                  <DomainBadge domain={entry.domain} />
                </td>

                {/* Decision */}
                <td
                  className="px-3 py-3 text-center"
                  style={{ borderBottom: "1px solid #e2e8f0" }}
                >
                  <DecisionBadge decision={entry.decision} />
                </td>

                {/* Status */}
                <td
                  className="px-3 py-3 text-sm font-medium"
                  style={{
                    color: statusStyle.color,
                    borderBottom: "1px solid #e2e8f0",
                  }}
                >
                  {entry.status}
                </td>

                {/* Score */}
                <td
                  className="px-3 py-3 text-center"
                  style={{ borderBottom: "1px solid #e2e8f0" }}
                >
                  <ScoreIndicator score={entry.score} />
                </td>

                {/* Impact */}
                <td
                  className="px-3 py-3 text-sm"
                  style={{
                    color: "#1e293b",
                    borderBottom: "1px solid #e2e8f0",
                  }}
                >
                  {entry.projectedImpact}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
