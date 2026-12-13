import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import Container from "@/components/Container";
import StatusBadge from "@/components/StatusBadge";
import SwitchDiagram from "@/components/diagrams/SwitchDiagram";
import PumpDiagram from "@/components/diagrams/PumpDiagram";
import { products, siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.summary,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const otherProducts = products.filter((p) => p.slug !== product.slug);

  return (
    <>
      <section className="pt-16 pb-10 sm:pt-24">
        <Container>
          <Link href="/products" className="text-sm text-ink-2 hover:text-ink-0">
            ← All products
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="chip chip-blue">{product.category}</span>
            <StatusBadge status={product.status} />
          </div>

          <h1 className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight text-ink-0 sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg font-medium text-brand-700">
            {product.tagline}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-2">
            {product.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {product.heroPoints.map((point) => (
              <span key={point} className="glass-pill rounded-full px-4 py-2 text-xs font-medium text-ink-1">
                {point}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="/contact" className="btn-primary">
              Talk to our team
            </Link>
            <a href={`mailto:${siteConfig.emails.sales}`} className="btn-ghost">
              Email sales
            </a>
          </div>
        </Container>
      </section>

      {product.slug === "smart-street-light" && (
        <section className="py-6">
          <Container>
            <div className="glass-panel overflow-hidden rounded-3xl">
              <Image
                src="/images/street-light/hero_streetlight.webp"
                alt="Isometric diagram of a base station tower connecting wirelessly to a row of individually addressable street light nodes"
                width={1600}
                height={1241}
                className="w-full"
                priority
              />
            </div>
          </Container>
        </section>
      )}

      {product.slug === "modular-switch-controller" && (
        <section className="py-6">
          <Container>
            <div className="glass-panel rounded-3xl p-4 sm:p-8">
              <SwitchDiagram />
            </div>
          </Container>
        </section>
      )}

      {product.slug === "automated-pump-controller" && (
        <section className="py-6">
          <Container>
            <div className="glass-panel rounded-3xl p-4 sm:p-8">
              <PumpDiagram />
            </div>
          </Container>
        </section>
      )}

      <section className="py-10">
        <Container>
          <div className="glass-panel rounded-3xl p-8 sm:p-12">
            <h2 className="text-xl font-semibold text-ink-0">Overview</h2>
            <div className="mt-5 space-y-4">
              {product.overview.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="text-sm leading-relaxed text-ink-2 sm:text-base">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {product.slug === "smart-street-light" && (
        <section className="py-10">
          <Container>
            <div className="glass-panel rounded-3xl p-8 sm:p-12">
              <h2 className="text-xl font-semibold text-ink-0">How the mesh works</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-2 sm:text-base">
                Pole, mesh, zone master and dashboard form one continuous
                loop — commands flow down, status flows back up.
              </p>
              <div className="mt-8 overflow-hidden rounded-2xl border border-line">
                <Image
                  src="/images/street-light/mesh_diagram.webp"
                  alt="Cycle diagram: light pole, wireless mesh of poles, zone master gateway, and a monitoring dashboard, connected in a loop"
                  width={1490}
                  height={1322}
                  className="w-full"
                />
              </div>
            </div>
          </Container>
        </section>
      )}

      <section className="py-10">
        <Container>
          <h2 className="text-xl font-semibold text-ink-0">Key features</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {product.features.map((feature) => (
              <div key={feature.title} className="glass-panel glass-panel-hover rounded-2xl p-6">
                <h3 className="text-base font-semibold text-ink-0">{feature.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-2">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {product.slug === "smart-street-light" && (
        <>
          <section className="py-10">
            <Container>
              <div className="glass-panel rounded-3xl p-8 sm:p-12">
                <h2 className="text-xl font-semibold text-ink-0">Adaptive night mode</h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-2 sm:text-base">
                  Dim or stagger lights after midnight automatically, then
                  return to full brightness before dawn — no manual zone
                  switching required.
                </p>
                <div className="mt-8 overflow-hidden rounded-2xl border border-line">
                  <Image
                    src="/images/street-light/night_mode.webp"
                    alt="Comparison diagram: all streetlights on during evening hours, and alternating lights dimmed during late-night hours for energy saving"
                    width={1600}
                    height={797}
                    className="w-full"
                  />
                </div>
              </div>
            </Container>
          </section>

          <section className="py-10">
            <Container>
              <div className="glass-panel rounded-3xl p-8 sm:p-12">
                <h2 className="text-xl font-semibold text-ink-0">Energy savings, worked out</h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-2 sm:text-base">
                  An illustrative example for a 10&nbsp;km stretch with 450
                  lights at 80&nbsp;W each, comparing normal operation against
                  night mode.
                </p>
                <div className="mt-8 overflow-hidden rounded-2xl border border-line">
                  <Image
                    src="/images/street-light/energy_savings.webp"
                    alt="Energy savings worked example: 450 lights at 80 watts over one year, comparing 157,680 kWh normal consumption to 118,260 kWh with night mode — a 39,420 kWh, 25% annual saving"
                    width={1600}
                    height={814}
                    className="w-full"
                  />
                </div>
                <p className="mt-5 text-xs leading-relaxed text-ink-3">
                  Illustrative figures based on the stated assumptions (lights
                  per km, wattage, run hours). Actual savings depend on
                  installed lamp wattage, density, local tariffs and usage
                  patterns, and will vary by deployment.
                </p>
              </div>
            </Container>
          </section>
        </>
      )}

      <section className="py-10">
        <Container>
          <div className="glass-panel rounded-3xl p-8 sm:p-12">
            <h2 className="text-xl font-semibold text-ink-0">Ideal for</h2>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {product.idealFor.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 rounded-2xl border border-ink-0/10 bg-ink-0/4 p-4 text-sm text-ink-1"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {product.status !== "available" && (
        <section className="py-10">
          <Container>
            <div className="glass-panel rounded-3xl border-amber-400/20 p-8 text-sm leading-relaxed text-ink-2 sm:p-10">
              <strong className="text-ink-0">A note on availability:</strong>{" "}
              This product is currently in active development and pilot
              testing. Specifications, design and availability may change
              before general release. Contact us if you’d like to be
              considered for an early pilot.
            </div>
          </Container>
        </section>
      )}

      <section className="py-16 sm:py-20">
        <Container>
          <h2 className="text-xl font-semibold text-ink-0">Other Automize products</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {otherProducts.map((p) => (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                className="glass-panel glass-panel-hover rounded-2xl p-6"
              >
                <span className="chip chip-blue">{p.category}</span>
                <h3 className="mt-4 text-base font-semibold text-ink-0">{p.name}</h3>
                <p className="mt-2 text-sm text-ink-2">{p.tagline}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
