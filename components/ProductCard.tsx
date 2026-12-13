import Link from "next/link";
import { Product } from "@/lib/site";
import StatusBadge from "./StatusBadge";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="glass-panel glass-panel-hover group flex h-full flex-col rounded-3xl p-7"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="chip chip-blue">{product.category}</span>
        <StatusBadge status={product.status} />
      </div>

      <h3 className="mt-5 text-xl font-semibold text-ink-0">{product.name}</h3>
      <p className="mt-2 text-sm font-medium text-brand-700">{product.tagline}</p>
      <p className="mt-4 text-sm leading-relaxed text-ink-2">{product.summary}</p>

      <ul className="mt-5 space-y-2">
        {product.heroPoints.slice(0, 3).map((point) => (
          <li key={point} className="flex items-start gap-2 text-sm text-ink-1">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
            {point}
          </li>
        ))}
      </ul>

      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-0 transition-transform group-hover:translate-x-1">
        View product
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </Link>
  );
}
