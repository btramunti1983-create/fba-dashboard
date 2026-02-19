import { getTrend } from "../utils/calculations";

interface Props {
  current: number;
  previous: number;
}

export default function TrendArrow({ current, previous }: Props) {
  const { direction, pctChange } = getTrend(current, previous);

  const arrowMap = {
    up: { symbol: "▲", color: "#10B981" },
    down: { symbol: "▼", color: "#DC2626" },
    flat: { symbol: "▶", color: "#94a3b8" },
  };

  const { symbol, color } = arrowMap[direction];

  return (
    <span className="inline-flex items-center gap-0.5 text-xs font-medium" style={{ color }}>
      <span className="text-[10px]">{symbol}</span>
      {pctChange > 0 && <span>{pctChange.toFixed(1)}%</span>}
    </span>
  );
}
