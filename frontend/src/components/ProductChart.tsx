import { useRef, useEffect, useState } from "react";
import type { ChartDataPoint } from "../types";

interface Props {
  asin: string;
}

export default function ProductChart({ asin }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [data, setData] = useState<ChartDataPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setLoading(true);
    fetch(`/api/products/${asin}/chart-data?days=30`)
      .then((r) => r.json())
      .then((d: ChartDataPoint[]) => setData(d))
      .catch(() => setData([]))
      .finally(() => setLoading(false));
  }, [asin]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || data.length === 0) return;

    const dpr = window.devicePixelRatio || 1;
    const width = container.clientWidth;
    const height = 280;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    const padding = { top: 20, right: 60, bottom: 40, left: 60 };
    const plotW = width - padding.left - padding.right;
    const plotH = height - padding.top - padding.bottom;

    const maxInv = Math.max(...data.map((d) => d.inventory), 1);
    const maxSales = Math.max(...data.map((d) => d.dailySales), 1);

    const xScale = (i: number) => padding.left + (i / (data.length - 1)) * plotW;
    const yInv = (v: number) => padding.top + plotH - (v / maxInv) * plotH;
    const ySales = (v: number) => padding.top + plotH - (v / maxSales) * plotH;

    // Clear
    ctx.clearRect(0, 0, width, height);

    // Grid lines
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= 4; i++) {
      const y = padding.top + (plotH / 4) * i;
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(width - padding.right, y);
      ctx.stroke();
    }

    // Left Y-axis labels (Inventory)
    ctx.fillStyle = "#1e88e5";
    ctx.font = "11px Inter, sans-serif";
    ctx.textAlign = "right";
    for (let i = 0; i <= 4; i++) {
      const val = Math.round((maxInv / 4) * (4 - i));
      const y = padding.top + (plotH / 4) * i;
      ctx.fillText(val.toLocaleString(), padding.left - 8, y + 4);
    }

    // Right Y-axis labels (Sales)
    ctx.fillStyle = "#10B981";
    ctx.textAlign = "left";
    for (let i = 0; i <= 4; i++) {
      const val = Math.round((maxSales / 4) * (4 - i) * 10) / 10;
      const y = padding.top + (plotH / 4) * i;
      ctx.fillText(val.toString(), width - padding.right + 8, y + 4);
    }

    // X-axis labels
    ctx.fillStyle = "#718096";
    ctx.textAlign = "center";
    ctx.font = "10px Inter, sans-serif";
    const labelStep = Math.max(1, Math.floor(data.length / 6));
    for (let i = 0; i < data.length; i += labelStep) {
      const d = new Date(data[i].date);
      ctx.fillText(
        d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        xScale(i),
        height - padding.bottom + 20
      );
    }

    // Inventory area fill
    const invGrad = ctx.createLinearGradient(0, padding.top, 0, padding.top + plotH);
    invGrad.addColorStop(0, "rgba(30, 136, 229, 0.15)");
    invGrad.addColorStop(1, "rgba(30, 136, 229, 0.0)");
    ctx.fillStyle = invGrad;
    ctx.beginPath();
    ctx.moveTo(xScale(0), padding.top + plotH);
    data.forEach((d, i) => ctx.lineTo(xScale(i), yInv(d.inventory)));
    ctx.lineTo(xScale(data.length - 1), padding.top + plotH);
    ctx.closePath();
    ctx.fill();

    // Inventory line
    ctx.strokeStyle = "#1e88e5";
    ctx.lineWidth = 2;
    ctx.beginPath();
    data.forEach((d, i) => {
      if (i === 0) ctx.moveTo(xScale(i), yInv(d.inventory));
      else ctx.lineTo(xScale(i), yInv(d.inventory));
    });
    ctx.stroke();

    // Sales area fill
    const salesGrad = ctx.createLinearGradient(0, padding.top, 0, padding.top + plotH);
    salesGrad.addColorStop(0, "rgba(16, 185, 129, 0.15)");
    salesGrad.addColorStop(1, "rgba(16, 185, 129, 0.0)");
    ctx.fillStyle = salesGrad;
    ctx.beginPath();
    ctx.moveTo(xScale(0), padding.top + plotH);
    data.forEach((d, i) => ctx.lineTo(xScale(i), ySales(d.dailySales)));
    ctx.lineTo(xScale(data.length - 1), padding.top + plotH);
    ctx.closePath();
    ctx.fill();

    // Sales line
    ctx.strokeStyle = "#10B981";
    ctx.lineWidth = 2;
    ctx.beginPath();
    data.forEach((d, i) => {
      if (i === 0) ctx.moveTo(xScale(i), ySales(d.dailySales));
      else ctx.lineTo(xScale(i), ySales(d.dailySales));
    });
    ctx.stroke();

    // Hover point
    if (hoveredIndex !== null && hoveredIndex < data.length) {
      const hi = hoveredIndex;
      // Inventory dot
      ctx.fillStyle = "#1e88e5";
      ctx.beginPath();
      ctx.arc(xScale(hi), yInv(data[hi].inventory), 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Sales dot
      ctx.fillStyle = "#10B981";
      ctx.beginPath();
      ctx.arc(xScale(hi), ySales(data[hi].dailySales), 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Vertical line
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(xScale(hi), padding.top);
      ctx.lineTo(xScale(hi), padding.top + plotH);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Legend
    ctx.font = "11px Inter, sans-serif";
    const legendY = 12;
    ctx.fillStyle = "#1e88e5";
    ctx.fillRect(padding.left, legendY - 4, 12, 3);
    ctx.fillText("Inventory", padding.left + 16, legendY);
    ctx.fillStyle = "#10B981";
    ctx.fillRect(padding.left + 90, legendY - 4, 12, 3);
    ctx.textAlign = "left";
    ctx.fillText("Daily Sales", padding.left + 106, legendY);
  }, [data, hoveredIndex]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || data.length === 0) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const padding = { left: 60, right: 60 };
    const plotW = rect.width - padding.left - padding.right;
    const relX = x - padding.left;
    const idx = Math.round((relX / plotW) * (data.length - 1));
    if (idx >= 0 && idx < data.length) {
      setHoveredIndex(idx);
      setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    } else {
      setHoveredIndex(null);
    }
  };

  if (loading) {
    return (
      <div className="h-[280px] flex items-center justify-center" style={{ color: "#718096" }}>
        Loading chart data...
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="h-[280px] flex items-center justify-center" style={{ color: "#94a3b8" }}>
        No chart data available
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <canvas
        ref={canvasRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredIndex(null)}
        className="w-full cursor-crosshair"
      />
      {hoveredIndex !== null && data[hoveredIndex] && (
        <div
          className="absolute bg-white rounded-lg shadow-lg border px-3 py-2 text-xs pointer-events-none z-10"
          style={{
            left: Math.min(mousePos.x + 12, (containerRef.current?.clientWidth || 300) - 160),
            top: mousePos.y - 60,
            borderColor: "#e2e8f0",
          }}
        >
          <div className="font-semibold mb-1" style={{ color: "#1e293b" }}>
            {new Date(data[hoveredIndex].date).toLocaleDateString("en-US", {
              month: "short", day: "numeric", year: "numeric",
            })}
          </div>
          <div style={{ color: "#1e88e5" }}>
            Inventory: <b>{data[hoveredIndex].inventory.toLocaleString()}</b>
          </div>
          <div style={{ color: "#10B981" }}>
            Sales: <b>{data[hoveredIndex].dailySales.toFixed(1)}</b>
          </div>
        </div>
      )}
    </div>
  );
}
