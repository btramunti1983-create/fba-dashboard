import type { HistoryEntry } from "../types";
import HistoryTable from "../components/HistoryTable";

interface Props {
  entries: HistoryEntry[];
  loading: boolean;
}

export default function History({ entries, loading }: Props) {
  if (loading) {
    return (
      <div className="p-5 text-center py-12" style={{ color: "#94a3b8" }}>
        Loading history...
      </div>
    );
  }

  return (
    <div className="p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold" style={{ color: "#1e293b" }}>
          Action History ({entries.length})
        </h3>
      </div>
      {entries.length === 0 ? (
        <div className="bg-white rounded-lg p-8 text-center shadow-sm" style={{ color: "#94a3b8" }}>
          No history entries found
        </div>
      ) : (
        <HistoryTable entries={entries} />
      )}
    </div>
  );
}
