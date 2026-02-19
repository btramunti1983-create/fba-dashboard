import type { Product, Period } from "../types";
import AlertCard from "../components/AlertCard";
import DohBadge from "../components/DohBadge";
import { fN } from "../utils/formatters";

interface Props {
  products: Product[];
  period: Period;
  onProductClick: (p: Product) => void;
}

export default function Inventory({ products, period, onProductClick }: Props) {
  const criticalStock = products.filter((p) => p.available > 0 && p.daysOnHand > 0 && p.daysOnHand < 3);
  const outOfStock = products.filter((p) => p.available === 0);

  return (
    <div className="p-5 space-y-6">
      {/* Critical Stock */}
      <div>
        <h3 className="text-base font-semibold mb-1 flex items-center gap-2" style={{ color: "#1e293b" }}>
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#DC2626" }} />
          Critical Stock ({criticalStock.length})
        </h3>
        <p className="text-xs mb-4" style={{ color: "#718096" }}>
          Products with available inventory but less than 3 days on hand
        </p>
        {criticalStock.length > 0 ? (
          <div className="grid grid-cols-2 gap-3">
            {criticalStock.map((p) => (
              <AlertCard key={p.asin} product={p} period={period} onClick={() => onProductClick(p)} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg p-6 text-center shadow-sm" style={{ color: "#10B981" }}>
            No critical stock items
          </div>
        )}
      </div>

      {/* Out of Stock */}
      <div>
        <h3 className="text-base font-semibold mb-1 flex items-center gap-2" style={{ color: "#1e293b" }}>
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "#F59E0B" }} />
          Out of Stock ({outOfStock.length})
        </h3>
        <p className="text-xs mb-4" style={{ color: "#718096" }}>
          All products with zero available inventory
        </p>
        {outOfStock.length > 0 ? (
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <table className="w-full">
              <thead>
                <tr style={{ backgroundColor: "#f8fafc" }}>
                  <th className="text-left px-4 py-2 text-xs font-medium" style={{ color: "#718096" }}>Product</th>
                  <th className="text-left px-4 py-2 text-xs font-medium" style={{ color: "#718096" }}>ASIN</th>
                  <th className="text-center px-4 py-2 text-xs font-medium" style={{ color: "#718096" }}>Status</th>
                  <th className="text-center px-4 py-2 text-xs font-medium" style={{ color: "#718096" }}>OOS Days</th>
                  <th className="text-center px-4 py-2 text-xs font-medium" style={{ color: "#718096" }}>Inbound</th>
                  <th className="text-center px-4 py-2 text-xs font-medium" style={{ color: "#718096" }}>DoH</th>
                </tr>
              </thead>
              <tbody>
                {outOfStock.map((p, i) => (
                  <tr
                    key={p.asin}
                    onClick={() => onProductClick(p)}
                    className="cursor-pointer hover:bg-blue-50 transition-colors"
                    style={{ backgroundColor: i % 2 === 0 ? "#fff" : "#f8fafc" }}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <img
                          src={p.imageUrl || "https://via.placeholder.com/32"}
                          alt={p.name}
                          className="w-8 h-8 rounded object-cover"
                        />
                        <span className="text-sm truncate max-w-[200px]" style={{ color: "#1e293b" }}>
                          {p.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs font-mono" style={{ color: "#4a5568" }}>{p.asin}</td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className="inline-flex px-2 py-0.5 rounded-full text-xs font-medium"
                        style={{
                          backgroundColor: p.status === "active" ? "#D1FAE5" : "#F1F5F9",
                          color: p.status === "active" ? "#059669" : "#64748B",
                        }}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="text-sm font-semibold" style={{ color: p.oosConsecutiveDays > 30 ? "#DC2626" : "#F59E0B" }}>
                        {p.oosConsecutiveDays}d
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center text-sm" style={{ color: "#4a5568" }}>
                      {p.inbound > 0 ? (
                        <span style={{ color: "#10B981" }}>{fN(p.inbound)} units</span>
                      ) : (
                        <span style={{ color: "#94a3b8" }}>None</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <DohBadge product={p} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="bg-white rounded-lg p-6 text-center shadow-sm" style={{ color: "#10B981" }}>
            All products are in stock
          </div>
        )}
      </div>
    </div>
  );
}
