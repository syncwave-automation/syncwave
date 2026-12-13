import type { Metadata } from "next";
import Container from "@/components/Container";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Syncwave Automation for general inquiries, sales, or product support.",
};

const channels = [
  {
    title: "General Inquiries",
    description: "Questions about Syncwave, our products or our roadmap.",
    email: siteConfig.emails.general,
  },
  {
    title: "Sales",
    description: "Interested in a product or an industrial pilot program.",
    email: siteConfig.emails.sales,
  },
  {
    title: "Customer Support",
    description: "Need help with a Syncwave product you already have.",
    email: siteConfig.emails.support,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="pt-20 pb-10 sm:pt-28">
        <Container className="text-center">
          <p className="chip chip-mint mx-auto">Contact</p>
          <h1 className="mx-auto mt-6 max-w-2xl text-4xl font-semibold tracking-tight text-ink-0 sm:text-5xl">
            Let’s talk about your automation needs.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink-2">
            Reach out directly by email, or send a message below and we’ll
            route it to the right team.
          </p>
        </Container>
      </section>

      <section className="py-10">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-5">
            {channels.map((c) => (
              <div key={c.title} className="glass-panel rounded-2xl p-6">
                <h3 className="text-base font-semibold text-ink-0">{c.title}</h3>
                <p className="mt-1.5 text-sm text-ink-2">{c.description}</p>
                <a
                  href={`mailto:${c.email}`}
                  className="mt-3 inline-block text-sm font-medium text-brand-700"
                >
                  {c.email}
                </a>
              </div>
            ))}

            <div className="glass-panel rounded-2xl p-6">
              <h3 className="text-base font-semibold text-ink-0">Registered Office</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-2">
                {siteConfig.registeredAddress}
              </p>
              <p className="mt-3 text-xs text-ink-3">CIN: {siteConfig.cin}</p>
            </div>
          </div>

          <ContactForm />
        </Container>
      </section>
    </>
  );
}
