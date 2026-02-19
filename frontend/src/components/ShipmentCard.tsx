import { useState } from "react";
import type { Shipment } from "../types";
import StatusBadge from "./StatusBadge";
import ShipmentItemsTable from "./ShipmentItemsTable";
import { fDate } from "../utils/formatters";

interface Props {
  shipment: Shipment;
}

function getProgressColor(pct: number): string {
  if (pct > 75) return "#10B981";
  if (pct > 25) return "#3B82F6";
  return "#F59E0B";
}

export default function ShipmentCard({ shipment }: Props) {
  const [expanded, setExpanded] = useState(false);

  const pct =
    shipment.totalUnits > 0
      ? (shipment.receivedUnits / shipment.totalUnits) * 100
      : 0;
  const progressColor = getProgressColor(pct);

  return (
    <div
      className="rounded-lg border overflow-hidden"
      style={{ borderColor: "#e2e8f0", backgroundColor: "#ffffff" }}
    >
      {/* Collapsed View */}
      <div
        className="flex items-center gap-4 px-4 py-3 cursor-pointer select-none hover:bg-gray-50 transition-colors"
        onClick={() => setExpanded((prev) => !prev)}
      >
        {/* Expand Chevron */}
        <svg
          className="w-4 h-4 flex-shrink-0 transition-transform"
          style={{
            color: "#718096",
            transform: expanded ? "rotate(90deg)" : "rotate(0deg)",
          }}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>

        {/* Shipment ID */}
        <span
          className="text-sm font-mono font-semibold flex-shrink-0"
          style={{ color: "#1e293b", minWidth: 120 }}
        >
          {shipment.id}
        </span>

        {/* Name */}
        <span
          className="text-sm truncate flex-1"
          style={{ color: "#1e293b", minWidth: 120 }}
          title={shipment.name}
        >
          {shipment.name}
        </span>

        {/* Status */}
        <div className="flex-shrink-0">
          <StatusBadge status={shipment.status} />
        </div>

        {/* Company */}
        <span
          className="text-sm flex-shrink-0 hidden md:block"
          style={{ color: "#718096", minWidth: 100 }}
        >
          {shipment.company}
        </span>

        {/* Progress Bar */}
        <div className="flex items-center gap-2 flex-shrink-0" style={{ minWidth: 180 }}>
          <div
            className="flex-1 h-2 rounded-full overflow-hidden"
            style={{ backgroundColor: "#e2e8f0" }}
          >
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${Math.min(pct, 100)}%`,
                backgroundColor: progressColor,
              }}
            />
          </div>
          <span
            className="text-xs whitespace-nowrap"
            style={{ color: "#718096" }}
          >
            {shipment.receivedUnits}/{shipment.totalUnits} units
          </span>
        </div>

        {/* Carrier */}
        <span
          className="text-xs flex-shrink-0 hidden lg:block"
          style={{ color: "#718096", minWidth: 70 }}
        >
          {shipment.carrier || "---"}
        </span>

        {/* ETA */}
        <span
          className="text-xs flex-shrink-0 whitespace-nowrap"
          style={{ color: "#718096", minWidth: 90 }}
        >
          {shipment.eta ? fDate(shipment.eta) : "---"}
        </span>
      </div>

      {/* Expanded View */}
      {expanded && (
        <div style={{ borderTop: "1px solid #e2e8f0" }}>
          {/* Metadata Row */}
          <div
            className="grid grid-cols-2 md:grid-cols-5 gap-4 px-6 py-4"
            style={{ backgroundColor: "#f8fafc" }}
          >
            <div>
              <div
                className="text-xs font-medium uppercase tracking-wider"
                style={{ color: "#718096" }}
              >
                Created
              </div>
              <div className="text-sm mt-0.5" style={{ color: "#1e293b" }}>
                {fDate(shipment.createdDate)}
              </div>
            </div>
            <div>
              <div
                className="text-xs font-medium uppercase tracking-wider"
                style={{ color: "#718096" }}
              >
                Updated
              </div>
              <div className="text-sm mt-0.5" style={{ color: "#1e293b" }}>
                {fDate(shipment.updatedDate)}
              </div>
            </div>
            <div>
              <div
                className="text-xs font-medium uppercase tracking-wider"
                style={{ color: "#718096" }}
              >
                FC Destination
              </div>
              <div className="text-sm mt-0.5 font-mono" style={{ color: "#1e293b" }}>
                {shipment.fulfillmentCenter || "---"}
              </div>
            </div>
            <div>
              <div
                className="text-xs font-medium uppercase tracking-wider"
                style={{ color: "#718096" }}
              >
                Carrier
              </div>
              <div className="text-sm mt-0.5" style={{ color: "#1e293b" }}>
                {shipment.carrier || "---"}
              </div>
            </div>
            <div>
              <div
                className="text-xs font-medium uppercase tracking-wider"
                style={{ color: "#718096" }}
              >
                Tracking Number
              </div>
              <div className="text-sm mt-0.5 font-mono" style={{ color: "#1e293b" }}>
                {shipment.trackingNumber || "---"}
              </div>
            </div>
          </div>

          {/* Shipment Items Table */}
          <div className="px-6 py-4">
            <h4
              className="text-sm font-semibold mb-3"
              style={{ color: "#1e293b" }}
            >
              Shipment Items ({shipment.items.length})
            </h4>
            <ShipmentItemsTable items={shipment.items} />
          </div>
        </div>
      )}
    </div>
  );
}
