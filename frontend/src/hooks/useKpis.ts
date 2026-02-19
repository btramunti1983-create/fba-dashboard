import { useState, useEffect } from "react";
import type { KpiData, Period } from "../types";

export function useKpis(company: string, brand: string, period: Period) {
  const [kpis, setKpis] = useState<KpiData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const params = new URLSearchParams();
    if (company && company !== "All") params.set("company", company);
    if (brand && brand !== "All") params.set("brand", brand);
    params.set("period", String(period));

    fetch(`/api/kpis?${params}`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(setKpis)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [company, brand, period]);

  return { kpis, loading, error };
}
