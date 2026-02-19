import { useState } from "react";
import type { TabId, Period, DateRange, Product } from "./types";
import { useProducts } from "./hooks/useProducts";
import { useShipments } from "./hooks/useShipments";
import { useHistory } from "./hooks/useHistory";
import { useKpis } from "./hooks/useKpis";
import { useFilters } from "./hooks/useFilters";
import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import TabNav from "./components/TabNav";
import ProductModal from "./components/ProductModal";
import Overview from "./pages/Overview";
import Inventory from "./pages/Inventory";
import Shipments from "./pages/Shipments";
import Products from "./pages/Products";
import History from "./pages/History";

function App() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [company, setCompany] = useState("All");
  const [brand, setBrand] = useState("All");
  const [period, setPeriod] = useState<Period>(7);
  const [dateRange, setDateRange] = useState<DateRange>({
    start: "",
    end: "",
    label: "Last 30 Days",
    isCompare: false,
  });
  const [modalProduct, setModalProduct] = useState<Product | null>(null);

  const { filters } = useFilters();
  const { products, loading: productsLoading } = useProducts(company, brand, period);
  const { shipments, loading: shipmentsLoading } = useShipments(company);
  const { entries, loading: historyLoading } = useHistory(company, brand);
  const { kpis } = useKpis(company, brand, period);

  const handleExport = () => {
    const params = new URLSearchParams();
    if (company !== "All") params.set("company", company);
    if (brand !== "All") params.set("brand", brand);
    params.set("period", String(period));
    window.open(`/api/products/export?${params}`, "_blank");
  };

  const handleProductClick = (p: Product) => {
    setModalProduct(p);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f0f5fa" }}>
      <div className="max-w-[1440px] mx-auto">
        <Header
          company={company}
          period={period}
          onPeriodChange={setPeriod}
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
          onExport={handleExport}
        />
        <div className="bg-white rounded-b-xl shadow-sm">
          <FilterBar
            filters={filters}
            company={company}
            brand={brand}
            onCompanyChange={setCompany}
            onBrandChange={setBrand}
          />
          <TabNav activeTab={activeTab} onChange={setActiveTab} />

          <div style={{ backgroundColor: "#f0f5fa" }}>
            {activeTab === "overview" && (
              <Overview
                products={products}
                kpis={kpis}
                period={period}
                onProductClick={handleProductClick}
              />
            )}
            {activeTab === "inventory" && (
              <Inventory
                products={products}
                period={period}
                onProductClick={handleProductClick}
              />
            )}
            {activeTab === "shipments" && (
              <Shipments shipments={shipments} loading={shipmentsLoading} />
            )}
            {activeTab === "products" && (
              <Products products={products} period={period} loading={productsLoading} />
            )}
            {activeTab === "history" && (
              <History entries={entries} loading={historyLoading} />
            )}
          </div>
        </div>
      </div>

      <ProductModal
        product={modalProduct}
        period={period}
        onClose={() => setModalProduct(null)}
      />
    </div>
  );
}

export default App;
