import type { TabId } from "../types";

interface Props {
  activeTab: TabId;
  onChange: (tab: TabId) => void;
}

const tabs: { id: TabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "inventory", label: "Inventory" },
  { id: "shipments", label: "Shipments" },
  { id: "products", label: "Products" },
  { id: "history", label: "History" },
];

export default function TabNav({ activeTab, onChange }: Props) {
  return (
    <div className="flex border-b" style={{ borderColor: "#e2e8f0" }}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className="px-5 py-3 text-sm font-medium transition-colors relative"
          style={{
            color: activeTab === tab.id ? "#1e88e5" : "#718096",
            background: "transparent",
            border: "none",
            cursor: "pointer",
          }}
        >
          {tab.label}
          {activeTab === tab.id && (
            <div
              className="absolute bottom-0 left-0 right-0 h-0.5"
              style={{ backgroundColor: "#1e88e5" }}
            />
          )}
        </button>
      ))}
    </div>
  );
}
