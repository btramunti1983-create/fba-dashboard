import type { Product, Period } from "../types";

export function getAvgDaily(product: Product, period: Period): number {
  switch (period) {
    case 7: return product.avgDaily7d;
    case 14: return product.avgDaily14d;
    case 30: return product.avgDaily30d;
  }
}

export interface DohBadge {
  label: string;
  bg: string;
  text: string;
}

export function getDohBadge(p: Product): DohBadge {
  if (p.status === "inactive" || (p.available === 0 && p.totalUnits === 0)) {
    return { label: "OOS", bg: "#FEE2E2", text: "#DC2626" };
  }
  if (p.available === 0 && p.inbound > 0) {
    return { label: "Inbound", bg: "#FEF3C7", text: "#F59E0B" };
  }
  if (p.available === 0) {
    return { label: "No Stock", bg: "#FEE2E2", text: "#DC2626" };
  }
  if (p.available > 0 && p.daysOnHand <= 2) {
    return { label: "2-Day Prime", bg: "#E0F7FF", text: "#00A8E1" };
  }
  if (p.available > 0 && p.daysOnHand < 7) {
    return { label: `${Math.round(p.daysOnHand)}d`, bg: "#FEE2E2", text: "#DC2626" };
  }
  if (p.available > 0 && p.daysOnHand < 15) {
    return { label: `${Math.round(p.daysOnHand)}d`, bg: "#FEF3C7", text: "#F59E0B" };
  }
  return { label: `${Math.round(p.daysOnHand)}d`, bg: "#D1FAE5", text: "#059669" };
}

export interface TrendInfo {
  direction: "up" | "down" | "flat";
  pctChange: number;
}

export function getTrend(current: number, previous: number): TrendInfo {
  if (previous === 0 && current === 0) return { direction: "flat", pctChange: 0 };
  if (previous === 0) return { direction: "up", pctChange: 100 };
  const pct = ((current - previous) / previous) * 100;
  if (Math.abs(pct) < 1) return { direction: "flat", pctChange: 0 };
  return { direction: pct > 0 ? "up" : "down", pctChange: Math.abs(pct) };
}

export function getRowBg(p: Product, index: number): string {
  if (p.available === 0 && p.oosConsecutiveDays > 30) return "#FEF2F2";
  if (p.available > 0 && p.daysOnHand > 0 && p.daysOnHand < 7) return "#FFFBEB";
  return index % 2 === 0 ? "#ffffff" : "#f8fafc";
}
