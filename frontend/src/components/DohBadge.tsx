import type { Product } from "../types";
import { getDohBadge } from "../utils/calculations";

interface Props {
  product: Product;
}

export default function DohBadge({ product }: Props) {
  const badge = getDohBadge(product);
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap"
      style={{ backgroundColor: badge.bg, color: badge.text }}
    >
      {badge.label}
    </span>
  );
}
