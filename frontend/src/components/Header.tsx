import { useState } from "react";
import type { Period } from "../types";
import DateRangePicker from "./DateRangePicker";
import type { DateRange } from "../types";

interface Props {
  company: string;
  period: Period;
  onPeriodChange: (p: Period) => void;
  dateRange: DateRange;
  onDateRangeChange: (dr: DateRange) => void;
  onExport: () => void;
}

export default function Header({ company, period, onPeriodChange, dateRange, onDateRangeChange, onExport }: Props) {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const periods: Period[] = [7, 14, 30];

  return (
    <div
      className="rounded-t-xl px-6 py-4 text-white"
      style={{ background: "linear-gradient(135deg, #1e88e5, #1565c0)" }}
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">1North IQ – FBA Inventory Intelligence</h1>
          <div className="flex items-center gap-3 mt-1 text-sm opacity-80">
            <span>Last Updated: {new Date().toLocaleString()}</span>
            {company !== "All" && <span>• {company}</span>}
            <span>• {period}d velocity</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowHowItWorks(!showHowItWorks)}
            className="px-3 py-1.5 text-sm rounded-lg border border-white/30 hover:bg-white/10 transition-colors bg-transparent text-white cursor-pointer"
          >
            How It Works
          </button>

          <div className="relative">
            <button
              onClick={() => setShowDatePicker(!showDatePicker)}
              className="px-3 py-1.5 text-sm rounded-lg border border-white/30 hover:bg-white/10 transition-colors bg-transparent text-white cursor-pointer"
            >
              {dateRange.label}
            </button>
            {showDatePicker && (
              <div className="absolute right-0 top-full mt-1 z-50">
                <DateRangePicker
                  dateRange={dateRange}
                  onChange={(dr) => { onDateRangeChange(dr); setShowDatePicker(false); }}
                  onClose={() => setShowDatePicker(false)}
                />
              </div>
            )}
          </div>

          <div className="flex rounded-lg border border-white/30 overflow-hidden">
            {periods.map((p) => (
              <button
                key={p}
                onClick={() => onPeriodChange(p)}
                className="px-3 py-1.5 text-sm transition-colors cursor-pointer"
                style={{
                  backgroundColor: period === p ? "rgba(255,255,255,0.25)" : "transparent",
                  color: "white",
                  border: "none",
                }}
              >
                {p}d
              </button>
            ))}
          </div>

          <button
            onClick={onExport}
            className="px-3 py-1.5 text-sm rounded-lg bg-white/20 hover:bg-white/30 transition-colors text-white border-none cursor-pointer"
          >
            Export CSV
          </button>
        </div>
      </div>

      {showHowItWorks && (
        <div className="mt-3 p-3 rounded-lg bg-white/10 text-sm">
          <p className="font-semibold mb-1">How It Works</p>
          <p className="opacity-90">
            This dashboard monitors your FBA inventory levels, tracks inbound shipments, and highlights
            critical stock situations. The period toggle (7d/14d/30d) changes the velocity calculation
            used for Days on Hand and risk assessments. Use the filters to narrow down by company and brand.
          </p>
          <button
            onClick={() => setShowHowItWorks(false)}
            className="mt-2 text-xs underline opacity-70 hover:opacity-100 bg-transparent border-none text-white cursor-pointer"
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}
