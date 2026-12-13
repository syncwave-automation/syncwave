import Link from "next/link";
import Container from "./Container";
import Logo from "./Logo";
import { legalNav, mainNav, siteConfig } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 border-t border-ink-0/10">
      <Container className="py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-2">
              Modular home and industrial automation, designed and engineered
              in India.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-2">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-1 transition-colors hover:text-brand-700"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-2">
              Legal
            </h3>
            <ul className="mt-4 space-y-2.5">
              {legalNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-1 transition-colors hover:text-brand-700"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-2">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-1">
              <li>
                <a
                  href={`mailto:${siteConfig.emails.general}`}
                  className="transition-colors hover:text-brand-700"
                >
                  {siteConfig.emails.general}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.emails.sales}`}
                  className="transition-colors hover:text-brand-700"
                >
                  {siteConfig.emails.sales}
                </a>
              </li>
              <li className="pt-1 leading-relaxed text-ink-2">
                {siteConfig.registeredAddress}
              </li>
            </ul>
          </div>
        </div>

        <div className="divider-line my-10" />

        <div className="flex flex-col gap-3 text-xs text-ink-3 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <p>CIN: {siteConfig.cin}</p>
        </div>
      </Container>
    </footer>
  );
}
