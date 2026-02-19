import { useState, useMemo } from "react";
import type { Product, Period } from "../types";
import DohBadge from "./DohBadge";
import TrendArrow from "./TrendArrow";
import { getAvgDaily, getRowBg } from "../utils/calculations";
import { fN } from "../utils/formatters";

interface Props {
  products: Product[];
  period: Period;
  onProductClick: (product: Product) => void;
}

interface Column {
  key: string;
  label: string;
  sortable: boolean;
  align?: "left" | "right" | "center";
}

const columns: Column[] = [
  { key: "image", label: "Image", sortable: false, align: "center" },
  { key: "name", label: "Product", sortable: true, align: "left" },
  { key: "status", label: "Status", sortable: true, align: "center" },
  { key: "snsCommitted30d", label: "S&S 30d", sortable: true, align: "right" },
  { key: "avgDaily", label: "Avg Daily", sortable: true, align: "right" },
  { key: "totalUnits", label: "Total", sortable: true, align: "right" },
  { key: "available", label: "Available", sortable: true, align: "right" },
  { key: "fcTransfer", label: "Transfer", sortable: true, align: "right" },
  { key: "inbound", label: "Inbound", sortable: true, align: "right" },
  { key: "processing", label: "Processing", sortable: true, align: "right" },
  { key: "daysOnHand", label: "DoH", sortable: true, align: "center" },
];

function getSortValue(product: Product, field: string, period: Period): string | number {
  switch (field) {
    case "name":
      return product.name.toLowerCase();
    case "status":
      return product.status;
    case "snsCommitted30d":
      return product.snsCommitted30d;
    case "avgDaily":
      return getAvgDaily(product, period);
    case "totalUnits":
      return product.totalUnits;
    case "available":
      return product.available;
    case "fcTransfer":
      return product.fcTransfer;
    case "inbound":
      return product.inbound;
    case "processing":
      return product.processing;
    case "daysOnHand":
      return product.daysOnHand;
    default:
      return 0;
  }
}

export default function ProductTable({ products, period, onProductClick }: Props) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState("daysOnHand");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const handleSort = (key: string) => {
    if (key === sortField) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(key);
      setSortDir("asc");
    }
  };

  const filteredAndSorted = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    const filtered = query
      ? products.filter(
          (p) =>
            p.asin.toLowerCase().includes(query) ||
            p.name.toLowerCase().includes(query) ||
            p.brand.toLowerCase().includes(query)
        )
      : products;

    const sorted = [...filtered].sort((a, b) => {
      const aVal = getSortValue(a, sortField, period);
      const bVal = getSortValue(b, sortField, period);

      if (typeof aVal === "string" && typeof bVal === "string") {
        return sortDir === "asc"
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }

      const aNum = aVal as number;
      const bNum = bVal as number;
      return sortDir === "asc" ? aNum - bNum : bNum - aNum;
    });

    return sorted;
  }, [products, searchQuery, sortField, sortDir, period]);

  return (
    <div className="flex flex-col h-full">
      {/* Search Bar */}
      <div className="px-4 py-3" style={{ borderBottom: "1px solid #e2e8f0" }}>
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
            style={{ color: "#718096" }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search by ASIN, product name, or brand..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500"
            style={{
              borderColor: "#e2e8f0",
              color: "#1e293b",
            }}
          />
        </div>
      </div>

      {/* Table Container */}
      <div className="flex-1 overflow-auto">
        <table className="w-full border-collapse" style={{ minWidth: 1100 }}>
          {/* Fixed Header */}
          <thead className="sticky top-0 z-10">
            <tr style={{ backgroundColor: "#f8fafc" }}>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-3 py-3 text-xs font-semibold uppercase tracking-wider whitespace-nowrap ${
                    col.sortable ? "cursor-pointer select-none hover:bg-gray-100" : ""
                  }`}
                  style={{
                    color: "#718096",
                    borderBottom: "1px solid #e2e8f0",
                    textAlign: col.align || "left",
                  }}
                  onClick={() => col.sortable && handleSort(col.key)}
                >
                  <span className="inline-flex items-center gap-1">
                    {col.label}
                    {col.sortable && sortField === col.key && (
                      <span className="text-[10px]">
                        {sortDir === "asc" ? "▲" : "▼"}
                      </span>
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          {/* Scrollable Body */}
          <tbody>
            {filteredAndSorted.map((product, index) => {
              const avgDaily = getAvgDaily(product, period);
              const bgColor = getRowBg(product, index);

              return (
                <tr
                  key={product.asin}
                  className="cursor-pointer transition-colors hover:bg-blue-50"
                  style={{ backgroundColor: bgColor }}
                  onClick={() => onProductClick(product)}
                >
                  {/* Image */}
                  <td
                    className="px-3 py-2 text-center"
                    style={{ borderBottom: "1px solid #e2e8f0" }}
                  >
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-12 h-12 object-contain rounded"
                      style={{ width: 48, height: 48 }}
                    />
                  </td>

                  {/* Product: name + ASIN + company */}
                  <td
                    className="px-3 py-2"
                    style={{ borderBottom: "1px solid #e2e8f0", maxWidth: 280 }}
                  >
                    <div
                      className="text-sm font-medium truncate"
                      style={{ color: "#1e293b" }}
                      title={product.name}
                    >
                      {product.name}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span
                        className="text-xs font-mono"
                        style={{ color: "#718096" }}
                      >
                        {product.asin}
                      </span>
                      <span
                        className="text-xs"
                        style={{ color: "#718096" }}
                      >
                        {product.company}
                      </span>
                    </div>
                  </td>

                  {/* Status */}
                  <td
                    className="px-3 py-2 text-center"
                    style={{ borderBottom: "1px solid #e2e8f0" }}
                  >
                    <span
                      className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold"
                      style={{
                        backgroundColor:
                          product.status === "active" ? "#D1FAE5" : "#F1F5F9",
                        color:
                          product.status === "active" ? "#059669" : "#64748B",
                      }}
                    >
                      {product.status}
                    </span>
                  </td>

                  {/* S&S 30d */}
                  <td
                    className="px-3 py-2 text-sm text-right font-medium"
                    style={{
                      color: "#1e293b",
                      borderBottom: "1px solid #e2e8f0",
                    }}
                  >
                    {fN(product.snsCommitted30d)}
                  </td>

                  {/* Avg Daily */}
                  <td
                    className="px-3 py-2 text-right"
                    style={{ borderBottom: "1px solid #e2e8f0" }}
                  >
                    <div className="flex items-center justify-end gap-1.5">
                      <span
                        className="text-sm font-medium"
                        style={{ color: "#1e293b" }}
                      >
                        {avgDaily.toFixed(1)}
                      </span>
                      <TrendArrow
                        current={avgDaily}
                        previous={product.prevPeriodDaily}
                      />
                    </div>
                  </td>

                  {/* Total */}
                  <td
                    className="px-3 py-2 text-sm text-right font-medium"
                    style={{
                      color: "#1e293b",
                      borderBottom: "1px solid #e2e8f0",
                    }}
                  >
                    {fN(product.totalUnits)}
                  </td>

                  {/* Available */}
                  <td
                    className="px-3 py-2 text-sm text-right font-medium"
                    style={{
                      color: product.available === 0 ? "#DC2626" : "#1e293b",
                      borderBottom: "1px solid #e2e8f0",
                    }}
                  >
                    {fN(product.available)}
                  </td>

                  {/* Transfer */}
                  <td
                    className="px-3 py-2 text-sm text-right"
                    style={{
                      color: "#718096",
                      borderBottom: "1px solid #e2e8f0",
                    }}
                  >
                    {fN(product.fcTransfer)}
                  </td>

                  {/* Inbound */}
                  <td
                    className="px-3 py-2 text-sm text-right"
                    style={{
                      color: "#718096",
                      borderBottom: "1px solid #e2e8f0",
                    }}
                  >
                    {fN(product.inbound)}
                  </td>

                  {/* Processing */}
                  <td
                    className="px-3 py-2 text-sm text-right"
                    style={{
                      color: "#718096",
                      borderBottom: "1px solid #e2e8f0",
                    }}
                  >
                    {fN(product.processing)}
                  </td>

                  {/* DoH Badge */}
                  <td
                    className="px-3 py-2 text-center"
                    style={{ borderBottom: "1px solid #e2e8f0" }}
                  >
                    <DohBadge product={product} />
                  </td>
                </tr>
              );
            })}

            {filteredAndSorted.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-12 text-center text-sm"
                  style={{ color: "#718096" }}
                >
                  {searchQuery
                    ? "No products match your search."
                    : "No products found."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer: result count */}
      <div
        className="px-4 py-2 text-xs"
        style={{
          color: "#718096",
          borderTop: "1px solid #e2e8f0",
          backgroundColor: "#f8fafc",
        }}
      >
        {filteredAndSorted.length} of {products.length} products
      </div>
    </div>
  );
}
