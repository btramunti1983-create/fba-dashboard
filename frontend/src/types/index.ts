export interface Product {
  asin: string;
  sku: string;
  company: string;
  brand: string;
  name: string;
  imageUrl: string;
  status: "active" | "inactive";
  snsCommitted30d: number;
  avgDaily7d: number;
  avgDaily14d: number;
  avgDaily30d: number;
  prevPeriodDaily: number;
  totalUnits: number;
  available: number;
  fcTransfer: number;
  inbound: number;
  processing: number;
  daysOnHand: number;
  oosConsecutiveDays: number;
  shipmentId: string;
}

export interface Shipment {
  id: string;
  name: string;
  company: string;
  status: "WORKING" | "SHIPPED" | "IN_TRANSIT" | "RECEIVING" | "DELIVERED";
  createdDate: string;
  updatedDate: string;
  eta: string;
  fulfillmentCenter: string;
  carrier: string;
  trackingNumber: string;
  totalUnits: number;
  receivedUnits: number;
  items: ShipmentItem[];
}

export interface ShipmentItem {
  asin: string;
  name: string;
  sku: string;
  quantityShipped: number;
  quantityReceived: number;
  status: "WORKING" | "SHIPPED" | "IN_TRANSIT" | "RECEIVING" | "CHECKED_IN";
}

export interface HistoryEntry {
  id: string;
  date: string;
  action: string;
  domain: string;
  decision: string;
  status: string;
  score: number;
  projectedImpact: string;
}

export interface KpiData {
  inStockRate: number;
  prime2DayRate: number;
  totalAsins: number;
  activeAsins: number;
  inactiveAsins: number;
  outOfStock: number;
  atRisk: number;
  totalUnits: number;
  avgDaysOnHand: number;
  snsCommitted: number;
  estOosRevenueLoss: number;
  estNonPrimeLoss: number;
}

export interface FilterData {
  companies: string[];
  brandMap: Record<string, string[]>;
}

export interface ChartDataPoint {
  date: string;
  inventory: number;
  dailySales: number;
}

export type Period = 7 | 14 | 30;

export type TabId = "overview" | "inventory" | "shipments" | "products" | "history";

export interface DateRange {
  start: string;
  end: string;
  compareStart?: string;
  compareEnd?: string;
  label: string;
  isCompare: boolean;
}
