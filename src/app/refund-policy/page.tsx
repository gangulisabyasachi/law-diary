import React from "react";
import type { Metadata } from "next";
import LegalPolicyLayout from "@/components/public/LegalPolicyLayout";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy — LexDaily | Jayasree Publications",
  description:
    "Refund and Subscription Cancellation Policy for LexDaily, operated by Jayasree Publications (Proprietor: Prithwish Ganguli).",
};

export default function RefundPolicyPage() {
  return (
    <LegalPolicyLayout
      title="Refund & Cancellation Policy"
      subtitle="Clear, fair cancellation and refund terms for LexDaily chamber subscriptions managed by Jayasree Publications."
    >
      <section className="space-y-3">
        <h2 className="font-cinzel text-lg font-bold text-[#111111] dark:text-[#f3eee3] border-b border-[#111111]/10 dark:border-[#f3eee3]/15 pb-2">
          1. Subscription Cancellation
        </h2>
        <p>
          Chambers may cancel their recurring LexDaily subscription at any time prior to the next
          billing cycle renewal by emailing{" "}
          <a href="mailto:jayasreepublication@gmail.com" className="text-[#d9541e] font-semibold underline">
            jayasreepublication@gmail.com
          </a>{" "}
          or calling{" "}
          <a href="tel:+918910010980" className="text-[#d9541e] font-semibold underline">
            +91 89100 10980
          </a>{" "}
          /{" "}
          <a href="tel:+917449427260" className="text-[#d9541e] font-semibold underline">
            +91 74494 27260
          </a>
          . Upon cancellation, access remains active until the end of the current paid period, with
          no future renewal charges.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-cinzel text-lg font-bold text-[#111111] dark:text-[#f3eee3] border-b border-[#111111]/10 dark:border-[#f3eee3]/15 pb-2">
          2. 7-Day Refund Eligibility
        </h2>
        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
          <li>
            <strong>New Paid Subscriptions:</strong> If a newly subscribed chamber requests a
            cancellation within <strong>7 days</strong> of initial activation due to technical issues
            or dissatisfaction, a 100% refund is issued after verification.
          </li>
          <li>
            <strong>Duplicate or Erroneous Charges:</strong> Any accidental duplicate payment or
            failed transaction debited at the bank end is refunded in full immediately upon
            reconciliation.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-cinzel text-lg font-bold text-[#111111] dark:text-[#f3eee3] border-b border-[#111111]/10 dark:border-[#f3eee3]/15 pb-2">
          3. Refund Processing Timeline (CCAvenue)
        </h2>
        <p>
          Approved refunds are processed via <strong>CCAvenue</strong> directly back to the original
          source payment instrument (UPI, Credit Card, Debit Card, or Net Banking) within{" "}
          <strong>3 to 5 banking business days</strong>.
        </p>
      </section>
    </LegalPolicyLayout>
  );
}
