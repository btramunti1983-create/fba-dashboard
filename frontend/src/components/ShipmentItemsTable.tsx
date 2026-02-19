import type { ShipmentItem } from "../types";
import StatusBadge from "./StatusBadge";

interface Props {
  items: ShipmentItem[];
}

export default function ShipmentItemsTable({ items }: Props) {
  if (items.length === 0) {
    return (
      <div className="text-sm py-6 text-center" style={{ color: "#718096" }}>
        No items in this shipment.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border" style={{ borderColor: "#e2e8f0" }}>
      <table className="w-full border-collapse">
        <thead>
          <tr style={{ backgroundColor: "#f8fafc" }}>
            <th
              className="px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-left"
              style={{ color: "#718096", borderBottom: "1px solid #e2e8f0" }}
            >
              Image
            </th>
            <th
              className="px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-left"
              style={{ color: "#718096", borderBottom: "1px solid #e2e8f0" }}
            >
              Product Name
            </th>
            <th
              className="px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-left"
              style={{ color: "#718096", borderBottom: "1px solid #e2e8f0" }}
            >
              ASIN
            </th>
            <th
              className="px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-left"
              style={{ color: "#718096", borderBottom: "1px solid #e2e8f0" }}
            >
              SKU
            </th>
            <th
              className="px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-right"
              style={{ color: "#718096", borderBottom: "1px solid #e2e8f0" }}
            >
              Shipped
            </th>
            <th
              className="px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-right"
              style={{ color: "#718096", borderBottom: "1px solid #e2e8f0" }}
            >
              Received
            </th>
            <th
              className="px-3 py-2.5 text-xs font-semibold uppercase tracking-wider text-center"
              style={{ color: "#718096", borderBottom: "1px solid #e2e8f0" }}
            >
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr
              key={`${item.asin}-${item.sku}-${index}`}
              style={{
                backgroundColor: index % 2 === 0 ? "#ffffff" : "#f8fafc",
              }}
            >
              {/* Image Placeholder */}
              <td
                className="px-3 py-2"
                style={{ borderBottom: "1px solid #e2e8f0" }}
              >
                <div
                  className="rounded flex items-center justify-center"
                  style={{
                    width: 32,
                    height: 32,
                    backgroundColor: "#e2e8f0",
                  }}
                >
                  <svg
                    className="w-4 h-4"
                    style={{ color: "#94a3b8" }}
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
                </div>
              </td>

              {/* Product Name */}
              <td
                className="px-3 py-2 text-sm"
                style={{
                  color: "#1e293b",
                  borderBottom: "1px solid #e2e8f0",
                  maxWidth: 220,
                }}
              >
                <span className="truncate block" title={item.name}>
                  {item.name}
                </span>
              </td>

              {/* ASIN */}
              <td
                className="px-3 py-2 text-sm font-mono"
                style={{
                  color: "#718096",
                  borderBottom: "1px solid #e2e8f0",
                }}
              >
                {item.asin}
              </td>

              {/* SKU */}
              <td
                className="px-3 py-2 text-sm font-mono"
                style={{
                  color: "#718096",
                  borderBottom: "1px solid #e2e8f0",
                }}
              >
                {item.sku}
              </td>

              {/* Shipped */}
              <td
                className="px-3 py-2 text-sm text-right font-medium"
                style={{
                  color: "#1e293b",
                  borderBottom: "1px solid #e2e8f0",
                }}
              >
                {item.quantityShipped.toLocaleString()}
              </td>

              {/* Received */}
              <td
                className="px-3 py-2 text-sm text-right font-medium"
                style={{
                  color: item.quantityReceived < item.quantityShipped ? "#F59E0B" : "#059669",
                  borderBottom: "1px solid #e2e8f0",
                }}
              >
                {item.quantityReceived.toLocaleString()}
              </td>

              {/* Status */}
              <td
                className="px-3 py-2 text-center"
                style={{ borderBottom: "1px solid #e2e8f0" }}
              >
                <StatusBadge status={item.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
