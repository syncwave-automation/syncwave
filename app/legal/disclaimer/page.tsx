import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `General disclaimer for the ${siteConfig.name} website and products.`,
};

export default function DisclaimerPage() {
  return (
    <LegalLayout title="Disclaimer" effectiveDate="13 December 2026">
      <section>
        <h2>1. General Information Only</h2>
        <p>
          The content on this website is provided by {siteConfig.legalName}{" "}
          for general informational purposes only. While we try to keep
          information about our products, features and roadmap accurate and
          up to date, we make no representations or warranties of any kind,
          express or implied, about the completeness, accuracy, reliability
          or availability of any information, product or feature described on
          this website.
        </p>
      </section>

      <section>
        <h2>2. Products in Development</h2>
        <p>
          Several products featured on this website, as indicated by their
          status badge (such as “In Development · Pilot Program” or “Coming
          Soon”), are at various stages of design, prototyping or pilot
          testing. Images, specifications, feature descriptions and
          performance characteristics described for such products are
          indicative of design intent and may change materially before, or
          may never reach, general commercial availability. Nothing on this
          website constitutes a guarantee that any specific feature, timeline
          or product will be released.
        </p>
      </section>

      <section>
        <h2>3. No Professional or Safety Advice</h2>
        <p>
          Information on this website relating to installation, wiring or use
          of our hardware is general in nature and does not substitute for
          advice from a qualified, licensed electrician or engineer. Mains
          electrical work should always be performed by a qualified
          professional in compliance with applicable local electrical codes
          and safety standards.
        </p>
      </section>

      <section>
        <h2>4. Energy Savings and Performance Claims</h2>
        <p>
          Any statements about energy savings, efficiency, scalability or
          operational benefits describe the design intent and general
          engineering approach of our products, and are not guarantees of
          specific numerical outcomes. Actual results depend on factors such
          as installation quality, site conditions, existing infrastructure,
          usage patterns and local electricity tariffs, and will vary across
          deployments.
        </p>
      </section>

      <section>
        <h2>5. Third-Party References</h2>
        <p>
          References to third-party standards, protocols (such as Matter) or
          ecosystems are for descriptive purposes only and do not imply
          certification, partnership or endorsement unless explicitly stated.
        </p>
      </section>

      <section>
        <h2>6. External Links</h2>
        <p>
          This website may contain links to third-party websites. We are not
          responsible for the content, accuracy or practices of any linked
          site, and inclusion of a link does not imply endorsement.
        </p>
      </section>

      <section>
        <h2>7. Limitation of Liability</h2>
        <p>
          To the fullest extent permitted by applicable law, Syncwave
          disclaims liability for any loss or damage arising from reliance on
          information presented on this website. This Disclaimer should be
          read together with our{" "}
          <a href="/legal/terms">Terms & Conditions</a>.
        </p>
      </section>

      <section>
        <h2>8. Contact</h2>
        <p>
          If you believe any information on this website is inaccurate,
          please contact us at{" "}
          <a href={`mailto:${siteConfig.emails.general}`}>
            {siteConfig.emails.general}
          </a>
          .
        </p>
      </section>
    </LegalLayout>
  );
}
