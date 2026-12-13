import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import { legalNav, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal",
  description: `Legal policies for ${siteConfig.name}: terms, privacy, refund, shipping and disclaimer.`,
};

export default function LegalIndexPage() {
  return (
    <section className="pt-20 pb-24 sm:pt-28">
      <Container>
        <p className="chip chip-mint">Legal</p>
        <h1 className="mt-6 max-w-xl text-4xl font-semibold tracking-tight text-ink-0 sm:text-5xl">
          Policies & legal information
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-2">
          Everything about how we operate, how we handle your data, and the
          terms that govern your use of our website and products.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {legalNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="glass-panel glass-panel-hover rounded-2xl p-6 text-base font-medium text-ink-0"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
