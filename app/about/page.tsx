import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Syncwave Automation Private Limited designs modular, privacy-first home and industrial automation systems built for Indian infrastructure.",
};

const principles = [
  {
    title: "Modular, not monolithic",
    description:
      "Every product is built around interchangeable modules, so a system can grow with a home or facility instead of being replaced by one.",
  },
  {
    title: "Retrofit-first",
    description:
      "Most Indian homes and buildings weren't wired with automation in mind. We design for that reality instead of assuming new construction.",
  },
  {
    title: "Privacy by architecture",
    description:
      "Where presence or occupancy sensing is needed, we favor privacy-preserving approaches like Wi-Fi CSI over cameras — not as an afterthought, but as a starting constraint.",
  },
  {
    title: "Local-first reliability",
    description:
      "Core control logic runs on-device wherever possible. Cloud and app connectivity add capability — they shouldn't be a single point of failure.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="pt-20 pb-10 sm:pt-28">
        <Container className="text-center">
          <p className="chip chip-mint mx-auto">About Syncwave</p>
          <h1 className="mx-auto mt-6 max-w-2xl text-4xl font-semibold tracking-tight text-ink-0 sm:text-5xl">
            We build automation for the infrastructure India actually has.
          </h1>
        </Container>
      </section>

      <section className="py-10">
        <Container>
          <div className="glass-panel rounded-3xl p-8 sm:p-12">
            <p className="text-base leading-relaxed text-ink-2 sm:text-lg">
              {siteConfig.legalName} was formed to close a specific gap: the
              home and enterprise automation products available in India are
              almost always designed elsewhere — for different wiring
              conventions, more stable power grids, and markets where cameras
              and heavy cloud dependency aren’t a concern. That approach
              doesn’t translate well to Indian homes, older buildings, or
              infrastructure with frequent power fluctuations.
            </p>
            <p className="mt-5 text-base leading-relaxed text-ink-2 sm:text-lg">
              We build under the Automize name around a different set of
              defaults: modular hardware that retrofits into existing
              switchboards, software-defined switches that can be reprogrammed
              without rewiring, and presence-sensing designed around Wi-Fi
              Channel State Information rather than cameras or motion sensors.
              The goal is automation that’s affordable, scalable from a single
              room to an entire campus, and respectful of the privacy of the
              people living or working around it.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-14">
        <Container>
          <SectionHeading
            eyebrow="How we build"
            title="A small number of principles, applied consistently"
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {principles.map((item) => (
              <div key={item.title} className="glass-panel glass-panel-hover rounded-2xl p-7">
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
          <div className="glass-panel grid grid-cols-1 gap-8 rounded-3xl p-8 sm:p-12 lg:grid-cols-2">
            <div>
              <h2 className="text-xl font-semibold text-ink-0">Where we’re headed</h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-2 sm:text-base">
                Our current focus is home and smart-infrastructure automation
                under the Automize name — modular switching, pump control and
                street lighting — alongside an industrial and enterprise
                automation line currently in development with early partners.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-ink-0">Company information</h2>
              <dl className="mt-4 space-y-2 text-sm text-ink-2">
                <div className="flex gap-2">
                  <dt className="font-medium text-ink-1">Legal name:</dt>
                  <dd>{siteConfig.legalName}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-medium text-ink-1">CIN:</dt>
                  <dd>{siteConfig.cin}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="shrink-0 font-medium text-ink-1">Registered office:</dt>
                  <dd>{siteConfig.registeredAddress}</dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-ink-0 sm:text-3xl">
            Want to know more?
          </h2>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/products" className="btn-primary">
              See our products
            </Link>
            <Link href="/contact" className="btn-ghost">
              Get in touch
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
