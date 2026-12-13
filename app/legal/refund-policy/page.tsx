import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description: `${siteConfig.name}'s policy on order cancellations, returns and refunds.`,
};

export default function RefundPolicyPage() {
  return (
    <LegalLayout
      title="Refund & Cancellation Policy"
      effectiveDate="13 December 2026"
    >
      <p>
        This Refund & Cancellation Policy applies to purchases of Syncwave
        hardware and related products made directly through{" "}
        {siteConfig.legalName} (“Syncwave”, “we”, “us”). Many products
        referenced on this website are currently offered only through pilot
        or early-access programs rather than general retail sale; where that
        is the case, the specific terms shared with you at the time of
        registration will govern in addition to this Policy.
      </p>

      <section>
        <h2>1. Order Cancellation</h2>
        <p>
          You may request cancellation of a confirmed order at no charge
          provided the order has not yet been shipped or entered production
          for your specific unit. Once an order has shipped, it cannot be
          cancelled, and the applicable return process below will apply
          instead. To request a cancellation, contact{" "}
          <a href={`mailto:${siteConfig.emails.support}`}>
            {siteConfig.emails.support}
          </a>{" "}
          with your order reference as soon as possible.
        </p>
      </section>

      <section>
        <h2>2. Returns</h2>
        <p>
          Where a product has been delivered and you wish to return it, you
          may do so within 7 days of delivery, provided that:
        </p>
        <ul>
          <li>The product is unused, uninstalled, and in its original packaging with all accessories and documentation.</li>
          <li>The product is not a customized, made-to-order, or clearance item explicitly marked as non-returnable.</li>
          <li>The product is not part of a pilot/early-access program governed by separate program terms.</li>
        </ul>
        <p>
          To initiate a return, contact{" "}
          <a href={`mailto:${siteConfig.emails.support}`}>
            {siteConfig.emails.support}
          </a>{" "}
          with your order details and reason for return. We will confirm
          return eligibility and provide instructions for sending the product
          back.
        </p>
      </section>

      <section>
        <h2>3. Damaged, Defective or Incorrect Items</h2>
        <p>
          If you receive a product that is damaged in transit, defective, or
          different from what you ordered, please notify us within 48 hours
          of delivery at{" "}
          <a href={`mailto:${siteConfig.emails.support}`}>
            {siteConfig.emails.support}
          </a>{" "}
          with photographs or a description of the issue. We will arrange a
          replacement, repair, or full refund at our discretion, at no
          additional cost to you.
        </p>
      </section>

      <section>
        <h2>4. Refund Process and Timelines</h2>
        <p>
          Once a returned product is received and inspected, or a
          cancellation is confirmed, we will process the applicable refund to
          the original method of payment. Refunds are typically processed
          within 7–10 business days of approval, though the time for the
          amount to reflect in your account depends on your bank or payment
          provider.
        </p>
      </section>

      <section>
        <h2>5. Non-Refundable Items</h2>
        <ul>
          <li>Products explicitly marked as non-returnable or final sale at the time of purchase.</li>
          <li>Products that have been installed, wired into mains electrical circuits, or physically modified.</li>
          <li>Hardware supplied free of charge or at a discount as part of a pilot/beta program, except where separately agreed.</li>
        </ul>
      </section>

      <section>
        <h2>6. Pilot & Early-Access Programs</h2>
        <p>
          Hardware provided through a pilot or early-access program is
          governed primarily by the terms agreed with participants at
          enrollment, which may include different return, replacement or
          no-refund terms appropriate to pre-commercial hardware.
        </p>
      </section>

      <section>
        <h2>7. Contact for Refund Requests</h2>
        <p>
          For any cancellation, return or refund request, write to{" "}
          <a href={`mailto:${siteConfig.emails.support}`}>
            {siteConfig.emails.support}
          </a>{" "}
          or {siteConfig.emails.general}. Please include your order
          reference and a description of your request.
        </p>
      </section>
    </LegalLayout>
  );
}
