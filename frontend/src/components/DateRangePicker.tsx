import { useState } from "react";
import type { DateRange } from "../types";

interface Props {
  dateRange: DateRange;
  onChange: (dr: DateRange) => void;
  onClose: () => void;
}

type PickerTab = "presets" | "custom" | "compare";

const presets: { label: string; days: number }[] = [
  { label: "Last 7 Days", days: 7 },
  { label: "Last 14 Days", days: 14 },
  { label: "Last 30 Days", days: 30 },
  { label: "Last 60 Days", days: 60 },
  { label: "Last 90 Days", days: 90 },
];

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split("T")[0];
}

function today(): string {
  return new Date().toISOString().split("T")[0];
}

const comparePresets = [
  { label: "This Month vs Last Month", a: "This Month", b: "Last Month" },
  { label: "This Quarter vs Last Quarter", a: "This Quarter", b: "Last Quarter" },
  { label: "YoY (This Year vs Last Year)", a: "This Year", b: "Last Year" },
];

export default function DateRangePicker({ dateRange, onChange, onClose }: Props) {
  const [tab, setTab] = useState<PickerTab>("presets");
  const [customStart, setCustomStart] = useState(dateRange.start);
  const [customEnd, setCustomEnd] = useState(dateRange.end);

  const handlePreset = (days: number, label: string) => {
    onChange({
      start: daysAgo(days),
      end: today(),
      label,
      isCompare: false,
    });
  };

  const handleCustomApply = () => {
    onChange({
      start: customStart,
      end: customEnd,
      label: `${customStart} – ${customEnd}`,
      isCompare: false,
    });
  };

  const handleCompare = (label: string) => {
    onChange({
      start: daysAgo(30),
      end: today(),
      compareStart: daysAgo(60),
      compareEnd: daysAgo(30),
      label: `Compare: ${label}`,
      isCompare: true,
    });
  };

  const tabs: { id: PickerTab; label: string }[] = [
    { id: "presets", label: "Presets" },
    { id: "custom", label: "Custom" },
    { id: "compare", label: "Compare" },
  ];

  return (
    <div
      className="bg-white rounded-lg shadow-xl border p-4 w-72"
      style={{ borderColor: "#e2e8f0" }}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex gap-1 mb-3">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className="px-3 py-1 text-xs font-medium rounded transition-colors cursor-pointer"
            style={{
              backgroundColor: tab === t.id ? "#e0f2fe" : "transparent",
              color: tab === t.id ? "#1e88e5" : "#718096",
              border: "none",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "presets" && (
        <div className="space-y-1">
          {presets.map((p) => (
            <button
              key={p.days}
              onClick={() => handlePreset(p.days, p.label)}
              className="w-full text-left px-3 py-2 text-sm rounded hover:bg-gray-50 transition-colors cursor-pointer"
              style={{
                backgroundColor: dateRange.label === p.label ? "#f0f5fa" : "transparent",
                color: "#1e293b",
                border: "none",
              }}
            >
              {p.label}
            </button>
          ))}
        </div>
      )}

      {tab === "custom" && (
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium block mb-1" style={{ color: "#718096" }}>Start Date</label>
            <input
              type="date"
              value={customStart}
              onChange={(e) => setCustomStart(e.target.value)}
              className="w-full border rounded px-2 py-1.5 text-sm"
              style={{ borderColor: "#e2e8f0" }}
            />
          </div>
          <div>
            <label className="text-xs font-medium block mb-1" style={{ color: "#718096" }}>End Date</label>
            <input
              type="date"
              value={customEnd}
              onChange={(e) => setCustomEnd(e.target.value)}
              className="w-full border rounded px-2 py-1.5 text-sm"
              style={{ borderColor: "#e2e8f0" }}
            />
          </div>
          <button
            onClick={handleCustomApply}
            className="w-full py-2 text-sm font-medium text-white rounded cursor-pointer border-none"
            style={{ backgroundColor: "#1e88e5" }}
          >
            Apply
          </button>
        </div>
      )}

      {tab === "compare" && (
        <div className="space-y-1">
          {comparePresets.map((cp) => (
            <button
              key={cp.label}
              onClick={() => handleCompare(cp.label)}
              className="w-full text-left px-3 py-2 text-sm rounded hover:bg-gray-50 transition-colors cursor-pointer"
              style={{ color: "#1e293b", border: "none", background: "transparent" }}
            >
              {cp.label}
            </button>
          ))}
        </div>
      )}

      <div className="mt-3 pt-3 border-t" style={{ borderColor: "#e2e8f0" }}>
        <button
          onClick={onClose}
          className="text-xs cursor-pointer bg-transparent border-none"
          style={{ color: "#718096" }}
        >
          Close
        </button>
      </div>
    </div>
  );
}
