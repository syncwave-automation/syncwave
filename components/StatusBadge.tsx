import { ProductStatus } from "@/lib/site";

const statusMap: Record<ProductStatus, { label: string; className: string }> = {
  available: { label: "Available", className: "chip-mint" },
  pilot: { label: "In Development · Pilot Program", className: "chip-amber" },
  "coming-soon": { label: "Coming Soon", className: "chip-blue" },
};

export default function StatusBadge({ status }: { status: ProductStatus }) {
  const s = statusMap[status];
  return <span className={`chip ${s.className}`}>{s.label}</span>;
}
