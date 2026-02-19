import { useState, useEffect } from "react";
import type { HistoryEntry } from "../types";

export function useHistory(company: string, brand: string) {
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const params = new URLSearchParams();
    if (company && company !== "All") params.set("company", company);
    if (brand && brand !== "All") params.set("brand", brand);

    fetch(`/api/history?${params}`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(setEntries)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [company, brand]);

  return { entries, loading, error };
}
