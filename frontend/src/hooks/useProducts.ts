import { useState, useEffect } from "react";
import type { Product, Period } from "../types";

export function useProducts(company: string, brand: string, period: Period) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const params = new URLSearchParams();
    if (company && company !== "All") params.set("company", company);
    if (brand && brand !== "All") params.set("brand", brand);
    params.set("period", String(period));

    fetch(`/api/products?${params}`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(setProducts)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [company, brand, period]);

  return { products, loading, error };
}

export function useProduct(asin: string | null) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!asin) { setProduct(null); return; }
    setLoading(true);
    fetch(`/api/products/${asin}`)
      .then((r) => r.json())
      .then(setProduct)
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [asin]);

  return { product, loading };
}
