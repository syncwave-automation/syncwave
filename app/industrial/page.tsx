import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { industrialHighlights, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industrial Automation",
  description:
    "Scalable industrial and enterprise automation from Syncwave — modular control architecture, real-time energy monitoring and privacy-conscious occupancy sensing for factories, campuses and multi-floor buildings.",
};

const energySteps = [
  {
    step: "01",
    title: "Measure",
    description:
      "Real-time monitoring of connected loads gives a facility team an accurate picture of where energy is actually going, instead of relying on monthly bills alone.",
  },
  {
    step: "02",
    title: "Automate",
    description:
      "Rule-based scheduling and occupancy-aware control reduce consumption in unoccupied areas and around shift patterns, without manual intervention.",
  },
  {
    step: "03",
    title: "Scale",
    description:
      "The modular control architecture extends from a single floor to multiple buildings by adding control units and modules — not by replacing what's already installed.",
  },
];

export default function IndustrialPage() {
  return (
    <>
      <section className="pt-20 pb-10 sm:pt-28">
        <Container className="text-center">
          <p className="chip chip-blue mx-auto">Industrial & Enterprise Automation</p>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-ink-0 sm:text-5xl">
            Automation and energy savings that scale past the home.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-2 sm:text-lg">
            Factories, multi-floor buildings and large campuses need more than
            a smart switch — they need a control architecture that scales,
            real visibility into energy use, and the resilience to handle
            Indian power infrastructure. That’s what we’re building toward.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/contact" className="btn-primary">
              Talk to our team
            </Link>
            <a href={`mailto:${siteConfig.emails.sales}`} className="btn-ghost">
              {siteConfig.emails.sales}
            </a>
          </div>
        </Container>
      </section>

      <section className="py-14">
        <Container>
          <div className="glass-panel rounded-3xl p-8 sm:p-12">
            <span className="chip chip-amber">Program status</span>
            <h2 className="mt-5 text-2xl font-semibold tracking-tight text-ink-0">
              A dedicated industrial product line is in development.
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-2 sm:text-base">
              Our Automize architecture — modular control units, software-defined
              switching and privacy-preserving occupancy sensing — is built to
              extend from a single home to enterprise scale. We’re currently
              working with early partners to adapt this foundation into a
              dedicated industrial and enterprise automation line. If you’re
              evaluating automation or energy-management upgrades for a
              facility, we’d like to talk to you.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-14">
        <Container>
          <SectionHeading
            eyebrow="Why enterprises are watching Syncwave"
            title="One architecture, built to scale"
            description="The same modular, local-first principles behind our home products carry directly into enterprise environments."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industrialHighlights.map((item) => (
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

      <section className="py-14">
        <Container>
          <SectionHeading
            eyebrow="Energy savings, the practical way"
            title="Measure. Automate. Scale."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {energySteps.map((item) => (
              <div key={item.step} className="glass-panel rounded-2xl p-7">
                <span className="text-sm font-mono text-brand-700">{item.step}</span>
                <h3 className="mt-3 text-lg font-semibold text-ink-0">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-2">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-ink-0 sm:text-3xl">
            Evaluating automation or energy management for a facility?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ink-2 sm:text-base">
            Share a few details about your site and what you’re trying to
            solve — we’ll get back to you about pilot availability and fit.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/contact" className="btn-primary">
              Contact our team
            </Link>
            <Link href="/products" className="btn-ghost">
              See our home automation range
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
