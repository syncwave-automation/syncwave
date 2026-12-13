import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shipping & Delivery Policy",
  description: `How ${siteConfig.name} ships and delivers orders.`,
};

export default function ShippingPolicyPage() {
  return (
    <LegalLayout
      title="Shipping & Delivery Policy"
      effectiveDate="13 December 2026"
    >
      <p>
        This Shipping & Delivery Policy explains how {siteConfig.legalName}{" "}
        (“Syncwave”, “we”, “us”) ships hardware orders placed directly with
        us. Delivery timelines for pilot or early-access units may differ and
        will be communicated separately at the time of registration.
      </p>

      <section>
        <h2>1. Shipping Coverage</h2>
        <p>
          We currently ship within India. For locations outside India, or for
          bulk/enterprise orders, please contact{" "}
          <a href={`mailto:${siteConfig.emails.sales}`}>
            {siteConfig.emails.sales}
          </a>{" "}
          to check feasibility and shipping terms before placing an order.
        </p>
      </section>

      <section>
        <h2>2. Processing Time</h2>
        <p>
          Orders are typically processed and dispatched within 3–7 business
          days of confirmation, unless otherwise communicated. Some products,
          particularly those produced in limited pilot batches, may carry
          longer lead times — these will be clearly stated at the time of
          order.
        </p>
      </section>

      <section>
        <h2>3. Delivery Timelines</h2>
        <p>
          Standard delivery within India typically takes 3–10 business days
          from dispatch, depending on the destination and courier partner
          used. Delivery timelines are estimates and not guaranteed, and may
          be affected by courier delays, regional restrictions, or
          circumstances outside our control.
        </p>
      </section>

      <section>
        <h2>4. Shipping Charges</h2>
        <p>
          Applicable shipping charges, if any, will be shown at checkout or
          communicated by our sales team before an order is confirmed.
        </p>
      </section>

      <section>
        <h2>5. Order Tracking</h2>
        <p>
          Once your order is dispatched, we will share tracking details (where
          available from the courier partner) to the email or phone number
          provided at the time of order.
        </p>
      </section>

      <section>
        <h2>6. Failed or Delayed Delivery</h2>
        <p>
          Please ensure the shipping address and contact details provided are
          accurate and that someone is available to receive the shipment. We
          are not responsible for delays or failed delivery caused by
          incorrect address information or unavailability of the recipient,
          though we will make reasonable efforts to assist in redelivery.
        </p>
      </section>

      <section>
        <h2>7. Installation</h2>
        <p>
          Shipping covers delivery of the product only. Installation
          involving mains electrical wiring should be performed by a
          qualified electrician; Syncwave does not include electrician
          services as part of standard shipping unless explicitly agreed for
          a specific order or pilot deployment.
        </p>
      </section>

      <section>
        <h2>8. Contact</h2>
        <p>
          For shipping questions or delivery issues, contact{" "}
          <a href={`mailto:${siteConfig.emails.support}`}>
            {siteConfig.emails.support}
          </a>
          .
        </p>
      </section>
    </LegalLayout>
  );
}
