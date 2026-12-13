import { ReactNode } from "react";
import Container from "./Container";
import { legalNav } from "@/lib/site";
import Link from "next/link";

export default function LegalLayout({
  title,
  effectiveDate,
  children,
}: {
  title: string;
  effectiveDate: string;
  children: ReactNode;
}) {
  return (
    <section className="py-16 sm:py-20">
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-1">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink-2">
              Legal
            </p>
            {legalNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg px-3 py-2 text-sm text-ink-1 transition-colors hover:bg-ink-0/4 hover:text-ink-0"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </aside>

        <article className="glass-panel rounded-3xl p-8 sm:p-12">
          <h1 className="text-3xl font-semibold tracking-tight text-ink-0 sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-sm text-ink-3">Effective date: {effectiveDate}</p>

          <div className="legal-prose mt-10 space-y-8 text-sm leading-relaxed text-ink-1 sm:text-base">
            {children}
          </div>
        </article>
      </Container>
    </section>
  );
}
