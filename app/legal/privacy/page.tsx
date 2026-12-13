import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses and protects personal data.`,
};

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" effectiveDate="13 December 2026">
      <p>
        {siteConfig.legalName} (“Syncwave”, “we”, “us” or “our”) respects your
        privacy. This Privacy Policy explains what personal data we collect
        through this website and through our products, how we use it, and the
        choices available to you. It applies to visitors of this website and,
        where applicable, to users of Syncwave hardware and companion
        applications.
      </p>

      <section>
        <h2>1. Our Privacy-First Design Principle</h2>
        <p>
          Our products are designed around a local-first, privacy-preserving
          philosophy: wherever feasible, occupancy and presence sensing (such
          as Wi-Fi Channel State Information based detection) is designed to
          operate without cameras, images or video capture, and core
          switching and control logic is designed to run on local hardware
          rather than depending on continuous cloud transmission of your data.
          Cloud connectivity, where offered, is an optional convenience layer,
          not a mandatory requirement for core device operation.
        </p>
      </section>

      <section>
        <h2>2. Information We Collect</h2>
        <p>We may collect the following categories of information:</p>
        <ul>
          <li>
            <strong>Information you provide:</strong> name, email address,
            and any details you submit through our contact form, pilot
            program sign-up, or correspondence with our sales or support
            teams.
          </li>
          <li>
            <strong>Device and usage data:</strong> where you use a Syncwave
            companion app or local/cloud dashboard, we may process device
            status, relay/switch state, energy-usage data and diagnostic logs
            necessary to operate and support the product.
          </li>
          <li>
            <strong>Website usage data:</strong> standard technical data such
            as IP address, browser type and pages visited, which may be
            collected automatically for security and analytics purposes.
          </li>
        </ul>
        <p>
          We do not collect camera images or video as part of our occupancy
          or presence-sensing features.
        </p>
      </section>

      <section>
        <h2>3. How We Use Information</h2>
        <ul>
          <li>To respond to inquiries and provide customer support.</li>
          <li>To process orders, pilot-program registrations, and related communication.</li>
          <li>To operate, maintain and improve our products and Services.</li>
          <li>To send product, service or policy updates relevant to users who have opted in.</li>
          <li>To comply with applicable legal obligations.</li>
        </ul>
      </section>

      <section>
        <h2>4. Data Storage and Local vs. Cloud Processing</h2>
        <p>
          Depending on the connectivity tier you choose for a product, your
          device data may be processed entirely on local infrastructure (such
          as the device itself or a local home/facility gateway), or
          optionally synced to cloud infrastructure to enable remote access,
          automation or multi-site reporting. Where cloud processing is used,
          we take reasonable technical and organizational measures to protect
          that data, consistent with applicable Indian data protection law,
          including the Digital Personal Data Protection Act, 2023, where
          applicable.
        </p>
      </section>

      <section>
        <h2>5. Sharing of Information</h2>
        <p>
          We do not sell personal data. We may share information with:
        </p>
        <ul>
          <li>
            Service providers who support our operations (such as hosting,
            email or logistics partners), bound by confidentiality
            obligations.
          </li>
          <li>Authorities, where required to comply with applicable law.</li>
          <li>
            A successor entity in connection with a merger, acquisition or
            sale of assets, subject to continued protection of your data.
          </li>
        </ul>
      </section>

      <section>
        <h2>6. Data Retention</h2>
        <p>
          We retain personal data only for as long as necessary to fulfil the
          purposes described in this Policy, comply with our legal
          obligations, resolve disputes, and enforce our agreements.
        </p>
      </section>

      <section>
        <h2>7. Your Rights</h2>
        <p>
          Subject to applicable law, you may request access to, correction
          of, or deletion of your personal data held by us, and may withdraw
          consent to optional communications or cloud features at any time.
          To exercise these rights, contact us at{" "}
          <a href={`mailto:${siteConfig.emails.general}`}>
            {siteConfig.emails.general}
          </a>
          .
        </p>
      </section>

      <section>
        <h2>8. Cookies and Website Analytics</h2>
        <p>
          This website may use strictly necessary cookies and privacy-respecting
          analytics to understand aggregate usage and improve the site. We do
          not use such data to build individual advertising profiles.
        </p>
      </section>

      <section>
        <h2>9. Children’s Privacy</h2>
        <p>
          Our website and Services are not directed at children under 18, and
          we do not knowingly collect personal data from children.
        </p>
      </section>

      <section>
        <h2>10. Changes to this Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. Material
          changes will be reflected by updating the effective date at the top
          of this page.
        </p>
      </section>

      <section>
        <h2>11. Grievance Officer / Contact</h2>
        <p>
          For privacy-related queries, grievances, or to exercise your rights
          under applicable data protection law, please write to our
          grievance contact at{" "}
          <a href={`mailto:${siteConfig.emails.general}`}>
            {siteConfig.emails.general}
          </a>
          , or by post to: {siteConfig.registeredAddress}.
        </p>
      </section>
    </LegalLayout>
  );
}
