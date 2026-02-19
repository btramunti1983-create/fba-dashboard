import { useState, useEffect } from "react";
import type { FilterData } from "../types";

export function useFilters() {
  const [filters, setFilters] = useState<FilterData>({ companies: [], brandMap: {} });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/filters")
      .then((r) => r.json())
      .then(setFilters)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return { filters, loading };
}
