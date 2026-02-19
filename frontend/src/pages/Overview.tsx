import type { Product, KpiData, Period } from "../types";
import KpiCard from "../components/KpiCard";
import AlertCard from "../components/AlertCard";
import { fN, fC, fP } from "../utils/formatters";

interface Props {
  products: Product[];
  kpis: KpiData | null;
  period: Period;
  onProductClick: (p: Product) => void;
}

export default function Overview({ products, kpis, period, onProductClick }: Props) {
  const criticalItems = products.filter((p) => p.available > 0 && p.daysOnHand > 0 && p.daysOnHand < 3);
  const longTermOos = products.filter((p) => p.available === 0 && p.oosConsecutiveDays > 30);

  const totalAvailable = products.reduce((s, p) => s + p.available, 0);
  const totalTransfer = products.reduce((s, p) => s + p.fcTransfer, 0);
  const totalInbound = products.reduce((s, p) => s + p.inbound, 0);
  const totalProcessing = products.reduce((s, p) => s + p.processing, 0);
  const totalAll = totalAvailable + totalTransfer + totalInbound + totalProcessing;

  const pct = (v: number) => (totalAll > 0 ? (v / totalAll) * 100 : 0);

  const kpiCards = kpis
    ? [
        { label: "In-Stock Rate", value: fP(kpis.inStockRate), subtitle: "Products with available stock", borderColor: "#10B981" },
        { label: "Prime 2-Day Rate", value: fP(kpis.prime2DayRate), subtitle: "Active products at 2-day delivery", borderColor: "#00A8E1" },
        { label: "Total ASINs", value: fN(kpis.totalAsins), subtitle: `${kpis.activeAsins} active / ${kpis.inactiveAsins} inactive`, borderColor: "#1e88e5" },
        { label: "Out of Stock", value: fN(kpis.outOfStock), subtitle: "Zero available units", borderColor: "#DC2626" },
        { label: "At Risk (<7d)", value: fN(kpis.atRisk), subtitle: "Less than 7 days on hand", borderColor: "#F59E0B" },
        { label: "Total Units", value: fN(kpis.totalUnits), subtitle: "All FBA states combined", borderColor: "#1e88e5" },
        { label: "Avg DoH", value: `${kpis.avgDaysOnHand.toFixed(1)}d`, subtitle: "Across stocked products", borderColor: "#10B981" },
        { label: "S&S Committed", value: fN(kpis.snsCommitted), subtitle: "Subscribe & Save next 30d", borderColor: "#7C3AED" },
        { label: "Est. OOS Loss", value: fC(kpis.estOosRevenueLoss), subtitle: "30-day projected @ $15/unit", borderColor: "#DC2626" },
        { label: "Est. Non-Prime Loss", value: fC(kpis.estNonPrimeLoss), subtitle: "30-day projected @ $2.50/unit", borderColor: "#F59E0B" },
      ]
    : [];

  return (
    <div className="p-5 space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-5 gap-3">
        {kpiCards.slice(0, 5).map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </div>
      <div className="grid grid-cols-5 gap-3">
        {kpiCards.slice(5, 10).map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </div>

      {/* Inventory Breakdown */}
      <div className="bg-white rounded-lg p-4 shadow-sm">
        <h3 className="text-sm font-semibold mb-3" style={{ color: "#1e293b" }}>
          Inventory Breakdown
        </h3>
        <div className="flex h-8 rounded-lg overflow-hidden">
          <div
            className="flex items-center justify-center text-xs font-medium text-white"
            style={{ width: `${pct(totalAvailable)}%`, backgroundColor: "#10B981", minWidth: totalAvailable > 0 ? "40px" : "0" }}
          >
            {totalAvailable > 0 && fN(totalAvailable)}
          </div>
          <div
            className="flex items-center justify-center text-xs font-medium text-white"
            style={{ width: `${pct(totalTransfer)}%`, backgroundColor: "#1e88e5", minWidth: totalTransfer > 0 ? "40px" : "0" }}
          >
            {totalTransfer > 0 && fN(totalTransfer)}
          </div>
          <div
            className="flex items-center justify-center text-xs font-medium text-white"
            style={{ width: `${pct(totalInbound)}%`, backgroundColor: "#F59E0B", minWidth: totalInbound > 0 ? "40px" : "0" }}
          >
            {totalInbound > 0 && fN(totalInbound)}
          </div>
          <div
            className="flex items-center justify-center text-xs font-medium text-white"
            style={{ width: `${pct(totalProcessing)}%`, backgroundColor: "#7C3AED", minWidth: totalProcessing > 0 ? "40px" : "0" }}
          >
            {totalProcessing > 0 && fN(totalProcessing)}
          </div>
        </div>
        <div className="flex gap-6 mt-2 text-xs" style={{ color: "#718096" }}>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{ backgroundColor: "#10B981" }} /> Available</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{ backgroundColor: "#1e88e5" }} /> FC Transfer</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{ backgroundColor: "#F59E0B" }} /> Inbound</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded" style={{ backgroundColor: "#7C3AED" }} /> Processing</span>
        </div>
      </div>

      {/* Critical Items */}
      {criticalItems.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: "#1e293b" }}>
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "#DC2626" }} />
            Critical Items ({criticalItems.length})
            <span className="text-xs font-normal" style={{ color: "#718096" }}>Days on Hand &lt; 3</span>
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {criticalItems.map((p) => (
              <AlertCard key={p.asin} product={p} period={period} onClick={() => onProductClick(p)} />
            ))}
          </div>
        </div>
      )}

      {/* Long-Term OOS */}
      {longTermOos.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: "#1e293b" }}>
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "#F59E0B" }} />
            Long-Term Out of Stock ({longTermOos.length})
            <span className="text-xs font-normal" style={{ color: "#718096" }}>OOS &gt; 30 days</span>
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {longTermOos.map((p) => (
              <AlertCard key={p.asin} product={p} period={period} onClick={() => onProductClick(p)} />
            ))}
          </div>
        </div>
      )}

      {!kpis && (
        <div className="text-center py-12" style={{ color: "#94a3b8" }}>
          Loading dashboard data...
        </div>
      )}
    </div>
  );
}
