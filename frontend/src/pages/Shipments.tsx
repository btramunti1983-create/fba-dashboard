import type { Shipment } from "../types";
import ShipmentCard from "../components/ShipmentCard";

interface Props {
  shipments: Shipment[];
  loading: boolean;
}

export default function Shipments({ shipments, loading }: Props) {
  if (loading) {
    return (
      <div className="p-5 text-center py-12" style={{ color: "#94a3b8" }}>
        Loading shipments...
      </div>
    );
  }

  return (
    <div className="p-5 space-y-3">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-base font-semibold" style={{ color: "#1e293b" }}>
          Shipments ({shipments.length})
        </h3>
      </div>
      {shipments.length === 0 ? (
        <div className="bg-white rounded-lg p-8 text-center shadow-sm" style={{ color: "#94a3b8" }}>
          No shipments found
        </div>
      ) : (
        shipments.map((s) => <ShipmentCard key={s.id} shipment={s} />)
      )}
    </div>
  );
}
