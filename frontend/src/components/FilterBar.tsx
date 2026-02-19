import type { FilterData } from "../types";

interface Props {
  filters: FilterData;
  company: string;
  brand: string;
  onCompanyChange: (v: string) => void;
  onBrandChange: (v: string) => void;
}

export default function FilterBar({ filters, company, brand, onCompanyChange, onBrandChange }: Props) {
  const brands = company && company !== "All"
    ? filters.brandMap[company] || []
    : Object.values(filters.brandMap).flat();
  const uniqueBrands = [...new Set(brands)].sort();

  return (
    <div className="flex items-center gap-3 px-5 py-3 bg-white border-b" style={{ borderColor: "#e2e8f0" }}>
      <label className="text-xs font-medium" style={{ color: "#718096" }}>Company</label>
      <select
        value={company}
        onChange={(e) => { onCompanyChange(e.target.value); onBrandChange("All"); }}
        className="rounded border px-3 py-1.5 text-sm"
        style={{ borderColor: "#e2e8f0", color: "#1e293b" }}
      >
        <option value="All">All</option>
        {filters.companies.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <label className="text-xs font-medium ml-4" style={{ color: "#718096" }}>Brand</label>
      <select
        value={brand}
        onChange={(e) => onBrandChange(e.target.value)}
        className="rounded border px-3 py-1.5 text-sm"
        style={{ borderColor: "#e2e8f0", color: "#1e293b" }}
      >
        <option value="All">All</option>
        {uniqueBrands.map((b) => (
          <option key={b} value={b}>{b}</option>
        ))}
      </select>
    </div>
  );
}
