import type { Product, Period } from "../types";
import DohBadge from "./DohBadge";
import { getAvgDaily } from "../utils/calculations";
import { fN } from "../utils/formatters";

interface Props {
  product: Product;
  period: Period;
  onClick?: () => void;
}

export default function AlertCard({ product, period, onClick }: Props) {
  const avgDaily = getAvgDaily(product, period);
  return (
    <div
      className="bg-white rounded-lg p-4 shadow-sm border cursor-pointer hover:shadow-md transition-shadow flex gap-3"
      style={{ borderColor: "#e2e8f0" }}
      onClick={onClick}
    >
      <img
        src={product.imageUrl || "https://via.placeholder.com/48"}
        alt={product.name}
        className="w-12 h-12 rounded object-cover flex-shrink-0"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="text-sm font-semibold truncate" style={{ color: "#1e293b" }}>
              {product.name}
            </div>
            <div className="text-xs font-mono" style={{ color: "#718096" }}>
              {product.asin}
            </div>
          </div>
          <DohBadge product={product} />
        </div>
        <div className="mt-2 flex gap-4 text-xs" style={{ color: "#4a5568" }}>
          <span>Velocity: <b>{avgDaily.toFixed(1)}/day</b></span>
          <span>S&S: <b>{fN(product.snsCommitted30d)}</b></span>
          <span>Available: <b>{fN(product.available)}</b></span>
        </div>
      </div>
    </div>
  );
}
