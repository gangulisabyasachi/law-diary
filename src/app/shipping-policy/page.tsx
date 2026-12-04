import React from "react";
import type { Metadata } from "next";
import LegalPolicyLayout from "@/components/public/LegalPolicyLayout";

export const metadata: Metadata = {
  title: "Delivery & Shipping Policy — LexDaily | Jayasree Publications",
  description:
    "Digital service activation and delivery timelines for LexDaily, owned and operated by Jayasree Publications.",
};

export default function ShippingPolicyPage() {
  return (
    <LegalPolicyLayout
      title="Delivery & Shipping Policy"
      subtitle="Instant digital provisioning and delivery terms for LexDaily software plans operated by Jayasree Publications."
    >
      <section className="space-y-3">
        <h2 className="font-cinzel text-lg font-bold text-[#111111] dark:text-[#f3eee3] border-b border-[#111111]/10 dark:border-[#f3eee3]/15 pb-2">
          1. Instant Digital Provisioning
        </h2>
        <p>
          <strong>LexDaily</strong> is a cloud-based digital chamber and case management platform
          provided by <strong>Jayasree Publications</strong>. No physical shipping is required for
          standard digital subscriptions, and <strong>zero shipping charges</strong> apply.
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
          <li>
            <strong>Activation Window:</strong> Paid workspace tiers and associate seats are
            provisioned <strong>instantly upon CCAvenue payment confirmation</strong> (within
            minutes, and no later than 2 business hours for manual verification tiers).
          </li>
          <li>
            <strong>Delivery Confirmation:</strong> Subscription activation details and GST tax
            invoices are delivered electronically to your registered email address and available
            immediately inside your Chamber Dashboard.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-cinzel text-lg font-bold text-[#111111] dark:text-[#f3eee3] border-b border-[#111111]/10 dark:border-[#f3eee3]/15 pb-2">
          2. Physical Dispatch (Institutional Kits / Print Manuals, if applicable)
        </h2>
        <p>
          Where an enterprise retainer explicitly includes physical hardbound statutory diaries or
          printed manuals, items are dispatched complimentary pan-India within{" "}
          <strong>24 to 48 business hours</strong> from our Kolkata office (EE 73, SALT LAKE, KOLKATA 700091) via registered Indian courier partners, with delivery in 3 to 6 business
          days.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-cinzel text-lg font-bold text-[#111111] dark:text-[#f3eee3] border-b border-[#111111]/10 dark:border-[#f3eee3]/15 pb-2">
          3. Delivery Support
        </h2>
        <p>
          If your paid chamber access does not activate promptly, contact Proprietor{" "}
          <strong>Prithwish Ganguli</strong> at{" "}
          <a href="mailto:jayasreepublication@gmail.com" className="text-[#d9541e] font-semibold underline">
            jayasreepublication@gmail.com
          </a>{" "}
          or call{" "}
          <a href="tel:+918910010980" className="text-[#d9541e] font-semibold underline">
            +91 89100 10980
          </a>{" "}
          /{" "}
          <a href="tel:+917449427260" className="text-[#d9541e] font-semibold underline">
            +91 74494 27260
          </a>
          .
        </p>
      </section>
    </LegalPolicyLayout>
  );
}
