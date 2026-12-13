import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore Syncwave's Automize range — modular switch controllers, automated pump controllers and smart street lighting for homes and infrastructure.",
};

export default function ProductsPage() {
  const home = products.filter((p) => p.category === "Home Automation");
  const infra = products.filter((p) => p.category === "Smart Infrastructure");

  return (
    <>
      <section className="pt-20 pb-10 sm:pt-28">
        <Container className="text-center">
          <p className="chip chip-mint mx-auto">Automize Product Range</p>
          <h1 className="mx-auto mt-6 max-w-2xl text-4xl font-semibold tracking-tight text-ink-0 sm:text-5xl">
            Automation for every switchboard, pump and pole.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-2">
            Every Automize product follows the same principles: retrofit-friendly
            installation, local-first reliability, and privacy by architecture —
            whether it’s a single room or an entire campus.
          </p>
        </Container>
      </section>

      <section className="py-10">
        <Container>
          <SectionHeading align="left" title="Home Automation" eyebrow="For homes" />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {home.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-10">
        <Container>
          <SectionHeading
            align="left"
            title="Smart Infrastructure"
            eyebrow="For societies, campuses & cities"
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {infra.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
            <div className="glass-panel flex flex-col items-start justify-center rounded-3xl p-7">
              <span className="chip chip-blue">What’s next</span>
              <h3 className="mt-5 text-xl font-semibold text-ink-0">
                More products coming soon
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-2">
                We’re actively building new additions to the Automize range.
                Get in touch if you’d like to be notified or want early access.
              </p>
              <Link href="/contact" className="btn-ghost mt-6">
                Request early access
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="glass-panel grid grid-cols-1 gap-8 rounded-3xl p-8 sm:p-14 lg:grid-cols-[1.3fr_auto] lg:items-center">
            <div>
              <span className="chip chip-blue">Looking for enterprise scale?</span>
              <h2 className="mt-5 text-2xl font-semibold tracking-tight text-ink-0 sm:text-3xl">
                Industrial & enterprise automation lives on its own page.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-2 sm:text-base">
                Factories, multi-floor buildings and large campuses have
                different needs — scalability, energy management and
                integration across sites. See how Syncwave approaches
                industrial automation and energy savings.
              </p>
            </div>
            <Link href="/industrial" className="btn-primary whitespace-nowrap">
              Explore Industrial Automation
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
