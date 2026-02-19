import { useState } from "react";
import type { Product, Period } from "../types";
import ProductTable from "../components/ProductTable";
import ProductModal from "../components/ProductModal";

interface Props {
  products: Product[];
  period: Period;
  loading: boolean;
}

export default function Products({ products, period, loading }: Props) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  if (loading) {
    return (
      <div className="p-5 text-center py-12" style={{ color: "#94a3b8" }}>
        Loading products...
      </div>
    );
  }

  return (
    <div className="p-5">
      <ProductTable
        products={products}
        period={period}
        onProductClick={setSelectedProduct}
      />
      <ProductModal
        product={selectedProduct}
        period={period}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
