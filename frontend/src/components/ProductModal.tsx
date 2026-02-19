import type { Product, Period } from "../types";
import ProductChart from "./ProductChart";
import { getAvgDaily } from "../utils/calculations";
import { fN } from "../utils/formatters";

interface Props {
  product: Product | null;
  period: Period;
  onClose: () => void;
}

interface StatItem {
  label: string;
  value: string;
}

export default function ProductModal({ product, period, onClose }: Props) {
  if (!product) return null;

  const avgDaily = getAvgDaily(product, period);

  const statsRow1: StatItem[] = [
    { label: "Total Units", value: fN(product.totalUnits) },
    { label: "Available", value: fN(product.available) },
    { label: "Days on Hand", value: product.daysOnHand > 0 ? Math.round(product.daysOnHand).toString() : "0" },
    { label: "Avg Daily", value: avgDaily.toFixed(1) },
  ];

  const statsRow2: StatItem[] = [
    { label: "S&S 30D", value: fN(product.snsCommitted30d) },
    { label: "Inbound", value: fN(product.inbound) },
    { label: "FC Transfer", value: fN(product.fcTransfer) },
    { label: "Processing", value: fN(product.processing) },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="relative w-full max-w-3xl rounded-xl shadow-2xl overflow-y-auto"
        style={{
          backgroundColor: "#ffffff",
          maxHeight: "90vh",
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
          style={{ color: "#718096" }}
          aria-label="Close modal"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Header Section */}
        <div
          className="px-6 pt-6 pb-4 flex items-start gap-4"
          style={{ borderBottom: "1px solid #e2e8f0" }}
        >
          <img
            src={product.imageUrl}
            alt={product.name}
            className="rounded-lg object-contain flex-shrink-0"
            style={{ width: 56, height: 56 }}
          />
          <div className="flex-1 min-w-0 pr-8">
            <h2
              className="text-lg font-semibold truncate"
              style={{ color: "#1e293b" }}
              title={product.name}
            >
              {product.name}
            </h2>
            <div className="flex items-center gap-2 mt-1">
              <span
                className="text-sm font-mono"
                style={{ color: "#718096" }}
              >
                {product.asin}
              </span>
              <span style={{ color: "#e2e8f0" }}>|</span>
              <span
                className="text-sm font-mono"
                style={{ color: "#718096" }}
              >
                {product.sku}
              </span>
            </div>
            <div className="mt-1">
              <span className="text-sm" style={{ color: "#718096" }}>
                {product.company}
                {product.brand && product.brand !== product.company && (
                  <> / {product.brand}</>
                )}
              </span>
            </div>
          </div>
        </div>

        {/* Chart Section */}
        <div className="px-6 py-4" style={{ borderBottom: "1px solid #e2e8f0" }}>
          <ProductChart asin={product.asin} />
        </div>

        {/* Stats Grid */}
        <div className="px-6 py-4" style={{ borderBottom: "1px solid #e2e8f0" }}>
          {/* Row 1 */}
          <div className="grid grid-cols-4 gap-4 mb-4">
            {statsRow1.map((stat) => (
              <div key={stat.label}>
                <div
                  className="text-xs font-medium uppercase tracking-wider"
                  style={{ color: "#718096" }}
                >
                  {stat.label}
                </div>
                <div
                  className="text-lg font-semibold mt-1"
                  style={{ color: "#1e293b" }}
                >
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-4 gap-4">
            {statsRow2.map((stat) => (
              <div key={stat.label}>
                <div
                  className="text-xs font-medium uppercase tracking-wider"
                  style={{ color: "#718096" }}
                >
                  {stat.label}
                </div>
                <div
                  className="text-lg font-semibold mt-1"
                  style={{ color: "#1e293b" }}
                >
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Shipment Link */}
        {product.shipmentId && (
          <div className="px-6 py-3" style={{ backgroundColor: "#f8fafc" }}>
            <div className="flex items-center gap-2">
              <svg
                className="w-4 h-4"
                style={{ color: "#718096" }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                />
              </svg>
              <span className="text-sm" style={{ color: "#718096" }}>
                Shipment:
              </span>
              <span
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold font-mono"
                style={{ backgroundColor: "#E0F2FE", color: "#1e88e5" }}
              >
                {product.shipmentId}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
