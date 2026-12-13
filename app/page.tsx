import Link from "next/link";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import { products, siteConfig } from "@/lib/site";

const trustStrip = [
  "Designed in India",
  "Retrofit-friendly",
  "Privacy by architecture",
  "Modular & scalable",
];

const whyUs = [
  {
    title: "Modular by design",
    description:
      "Start small and expand module by module — from a single switchboard to a multi-floor building — without replacing what you already installed.",
  },
  {
    title: "No rewiring required",
    description:
      "Built for Indian switchboards and existing wiring. Retrofit automation into older homes and buildings without an electrician tearing open the walls.",
  },
  {
    title: "Works without the internet",
    description:
      "Core switching logic runs locally on-device. A lost Wi-Fi connection should never mean a room stuck in the dark.",
  },
  {
    title: "Privacy-first sensing",
    description:
      "Occupancy and presence sensing is designed around Wi-Fi CSI, not cameras — automation without surveillance, by architecture, not by policy.",
  },
  {
    title: "Real energy visibility",
    description:
      "See what's actually consuming power and act on it, instead of finding out only when the electricity bill arrives.",
  },
  {
    title: "Built for Indian infrastructure",
    description:
      "Engineered with voltage fluctuations, older wiring and intermittent power in mind — not just the stable grids most imported systems assume.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-20 pb-16 sm:pt-28 sm:pb-24">
        <Container className="text-center">
          <p className="chip chip-mint mx-auto">Syncwave Automation Pvt. Ltd.</p>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-ink-0 sm:text-6xl sm:leading-tight">
            Modular automation, <span className="text-gradient">engineered for India.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-2">
            {siteConfig.description}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/products" className="btn-primary">
              Explore Products
            </Link>
            <Link href="/industrial" className="btn-ghost">
              Industrial Automation
            </Link>
          </div>

          <div className="mx-auto mt-14 flex max-w-3xl flex-wrap items-center justify-center gap-3">
            {trustStrip.map((item) => (
              <span key={item} className="glass-pill rounded-full px-4 py-2 text-xs font-medium text-ink-1">
                {item}
              </span>
            ))}
          </div>
        </Container>
      </section>

      {/* About / intro */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="glass-panel grid grid-cols-1 gap-10 rounded-3xl p-8 sm:p-12 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="chip chip-blue">Who we are</p>
              <h2 className="mt-5 text-2xl font-semibold tracking-tight text-ink-0 sm:text-3xl">
                Automation that fits the homes and buildings we actually have.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-2">
                Most automation systems sold in India are rebranded imports built for
                different wiring standards, stable power grids and camera-based
                convenience. Syncwave builds from the ground up for the Indian
                market instead — modular hardware that retrofits into existing
                switchboards, software-defined switches that can be reprogrammed
                without an electrician, and privacy-preserving presence sensing
                that never needs a camera.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 self-center">
              <div className="rounded-2xl border border-ink-0/10 bg-ink-0/4 p-5">
                <p className="text-sm font-semibold text-ink-0">Home</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-2">
                  Switch control, pump automation and smart lighting for
                  households.
                </p>
              </div>
              <div className="rounded-2xl border border-ink-0/10 bg-ink-0/4 p-5">
                <p className="text-sm font-semibold text-ink-0">Infrastructure</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-2">
                  Street lighting networks for societies, campuses and cities.
                </p>
              </div>
              <div className="rounded-2xl border border-ink-0/10 bg-ink-0/4 p-5">
                <p className="text-sm font-semibold text-ink-0">Industrial</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-2">
                  Scalable automation and energy management for enterprises.
                </p>
              </div>
              <div className="rounded-2xl border border-ink-0/10 bg-ink-0/4 p-5">
                <p className="text-sm font-semibold text-ink-0">Privacy</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-2">
                  Local-first control. No cameras, no mandatory cloud.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Why us */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Why Syncwave"
            title="Engineering choices most automation brands skip"
            description="Every decision in the Automize range traces back to one question: does this actually work for an Indian home, building or campus?"
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.map((item) => (
              <div key={item.title} className="glass-panel glass-panel-hover rounded-2xl p-6">
                <h3 className="text-base font-semibold text-ink-0">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-2">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Products preview */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Automize Product Range"
            title="Home & smart infrastructure automation"
            description="Our current Automize line-up covers switching, water pump control and smart street lighting — with more in active development."
          />

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}

            <div className="glass-panel flex flex-col items-start justify-center rounded-3xl p-7 text-left">
              <span className="chip chip-blue">What’s next</span>
              <h3 className="mt-5 text-xl font-semibold text-ink-0">
                More products coming soon
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-2">
                We’re actively expanding the Automize range with new modules
                for home and infrastructure automation. Reach out if you’d
                like early access or want to shape what we build next.
              </p>
              <Link href="/contact" className="btn-ghost mt-6">
                Request early access
              </Link>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link href="/products" className="btn-primary">
              View all products
            </Link>
          </div>
        </Container>
      </section>

      {/* Industrial CTA */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="glass-panel relative overflow-hidden rounded-3xl p-8 sm:p-14">
            <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-[1.3fr_auto] lg:items-center">
              <div>
                <span className="chip chip-blue">For enterprises & infrastructure</span>
                <h2 className="mt-5 text-2xl font-semibold tracking-tight text-ink-0 sm:text-3xl">
                  Scaling automation beyond the home — for factories, campuses
                  and buildings.
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-2 sm:text-base">
                  The same modular architecture that powers an Automize home
                  extends to enterprise-scale deployments, with real-time
                  energy monitoring and automation built for multi-floor
                  buildings and industrial facilities.
                </p>
              </div>
              <Link href="/industrial" className="btn-primary whitespace-nowrap">
                Explore Industrial Automation
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="py-16 sm:py-24">
        <Container className="text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-ink-0 sm:text-3xl">
            Let’s talk about what you’re automating.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ink-2 sm:text-base">
            Whether it’s a single home, a residential society, or a full
            facility — our team can walk you through what fits.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/contact" className="btn-primary">
              Contact our team
            </Link>
            <a href={`mailto:${siteConfig.emails.sales}`} className="btn-ghost">
              {siteConfig.emails.sales}
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
