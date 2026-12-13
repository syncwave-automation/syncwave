import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and conditions governing use of the ${siteConfig.name} website and products.`,
};

export default function TermsPage() {
  return (
    <LegalLayout title="Terms & Conditions" effectiveDate="13 December 2026">
      <p>
        These Terms & Conditions (“Terms”) govern access to and use of the
        website operated by {siteConfig.legalName} (“Syncwave”, “we”, “us” or
        “our”), CIN {siteConfig.cin}, having its registered office at{" "}
        {siteConfig.registeredAddress}, along with any products, pilot
        programs, content or services made available through it
        (collectively, the “Services”). By accessing this website or using our
        Services, you agree to be bound by these Terms. If you do not agree,
        please do not use this website or our Services.
      </p>

      <section>
        <h2>1. About the Services</h2>
        <p>
          Syncwave designs modular home, smart-infrastructure and industrial
          automation hardware and related software under the “Automize”
          brand. Several products described on this website are in active
          development or pilot testing, as clearly indicated on each product
          page, and are not yet available for general retail sale unless
          stated otherwise. Specifications, designs, availability, pricing
          and timelines described on this website are subject to change
          without notice as products move through development.
        </p>
      </section>

      <section>
        <h2>2. Eligibility and Accounts</h2>
        <p>
          You must be at least 18 years of age, or of legal age to form a
          binding contract in your jurisdiction, to use this website in a way
          that creates an inquiry, order or contractual relationship with us.
          Where any part of our Services requires you to provide information
          (such as through a contact or pilot-program request form), you
          agree to provide accurate, current and complete information.
        </p>
      </section>

      <section>
        <h2>3. Intellectual Property</h2>
        <p>
          All content on this website — including but not limited to text,
          graphics, logos, product designs, firmware, documentation and the
          “Syncwave” and “Automize” names and marks — is the property of
          Syncwave Automation Private Limited or its licensors and is
          protected by applicable intellectual property laws. Nothing on this
          website grants you any license or right to use any Syncwave trademark,
          trade name or logo without our prior written consent.
        </p>
      </section>

      <section>
        <h2>4. Pilot Programs and Early Access</h2>
        <p>
          Where we invite users to participate in a pilot program, beta test,
          or early-access offering for a product that is still in
          development, such participation is offered on an “as-is” and
          “as-available” basis. Pilot hardware and software may be incomplete,
          may change substantially, and may not meet the performance,
          safety-certification or reliability standards expected of a
          finished commercial product. Any additional terms specific to a
          pilot program will be communicated separately and will supplement
          these Terms for participants in that program.
        </p>
      </section>

      <section>
        <h2>5. Orders and Purchases</h2>
        <p>
          Where a product is made available for purchase, any order placed
          through this website or through our sales team constitutes an
          offer to purchase, which we may accept or decline at our
          discretion. A contract of sale is formed only upon our written
          confirmation of your order. Product images, renders and
          descriptions are for illustrative purposes and may vary slightly
          from the delivered product. Pricing, where displayed, is subject to
          change without notice until an order is confirmed.
        </p>
      </section>

      <section>
        <h2>6. Installation and Use of Hardware Products</h2>
        <p>
          Our hardware products are designed to integrate with household or
          facility electrical wiring. Installation involving mains electrical
          connections should be carried out by a qualified electrician in
          compliance with applicable local electrical codes and safety
          regulations. Syncwave is not responsible for damage, injury or loss
          arising from improper installation, unauthorized modification, or
          use of our products in a manner inconsistent with the documentation
          provided with the product.
        </p>
      </section>

      <section>
        <h2>7. Disclaimer of Warranties</h2>
        <p>
          Except as expressly stated in a written warranty accompanying a
          specific product, our Services and any pilot products are provided
          “as is” and “as available” without warranties of any kind, whether
          express or implied, including implied warranties of
          merchantability, fitness for a particular purpose, and
          non-infringement. See our{" "}
          <a href="/legal/disclaimer">Disclaimer</a> for further detail.
        </p>
      </section>

      <section>
        <h2>8. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by applicable law, Syncwave shall
          not be liable for any indirect, incidental, special, consequential
          or punitive damages, or any loss of profits, revenue, data or
          goodwill, arising out of or in connection with your use of, or
          inability to use, our website, Services or products, even if we
          have been advised of the possibility of such damages. Nothing in
          these Terms limits liability that cannot be excluded under
          applicable Indian law, including liability for death or personal
          injury caused by proven negligence or for fraud.
        </p>
      </section>

      <section>
        <h2>9. Third-Party Links and Integrations</h2>
        <p>
          This website or our products may reference, link to, or integrate
          with third-party platforms, protocols (such as Matter or home
          gateway ecosystems), or services. We do not control and are not
          responsible for the content, policies or practices of any
          third-party service.
        </p>
      </section>

      <section>
        <h2>10. Changes to These Terms</h2>
        <p>
          We may update these Terms from time to time to reflect changes to
          our Services, legal requirements, or business practices. The
          updated Terms will be posted on this page with a revised effective
          date. Continued use of our Services after such changes constitutes
          acceptance of the updated Terms.
        </p>
      </section>

      <section>
        <h2>11. Governing Law and Jurisdiction</h2>
        <p>
          These Terms are governed by the laws of India. Subject to
          applicable law, the courts at Chennai, Tamil Nadu shall have
          exclusive jurisdiction over any dispute arising out of or in
          connection with these Terms or your use of our Services.
        </p>
      </section>

      <section>
        <h2>12. Contact</h2>
        <p>
          For questions about these Terms, write to us at{" "}
          <a href={`mailto:${siteConfig.emails.general}`}>
            {siteConfig.emails.general}
          </a>{" "}
          or at our registered office: {siteConfig.registeredAddress}.
        </p>
      </section>
    </LegalLayout>
  );
}
