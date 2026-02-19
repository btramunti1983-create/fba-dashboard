interface Props {
  label: string;
  value: string;
  subtitle: string;
  borderColor: string;
  delta?: number | null;
}

export default function KpiCard({ label, value, subtitle, borderColor, delta }: Props) {
  return (
    <div
      className="bg-white rounded-lg p-4 shadow-sm"
      style={{ borderLeft: `4px solid ${borderColor}` }}
    >
      <div className="text-xs font-medium uppercase tracking-wide" style={{ color: "#718096" }}>
        {label}
      </div>
      <div className="mt-1 flex items-baseline gap-2">
        <span className="text-2xl font-bold" style={{ color: "#1e293b" }}>
          {value}
        </span>
        {delta != null && delta !== 0 && (
          <span
            className="text-sm font-semibold"
            style={{ color: delta > 0 ? "#10B981" : "#DC2626" }}
          >
            {delta > 0 ? "+" : ""}{delta.toFixed(1)}%
          </span>
        )}
      </div>
      <div className="mt-1 text-xs" style={{ color: "#94a3b8" }}>
        {subtitle}
      </div>
    </div>
  );
}
