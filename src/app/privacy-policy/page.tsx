import React from "react";
import type { Metadata } from "next";
import LegalPolicyLayout from "@/components/public/LegalPolicyLayout";

export const metadata: Metadata = {
  title: "Privacy Policy — LexDaily | Jayasree Publications",
  description:
    "Privacy Policy and advocate chamber data protection standards at LexDaily, operated by Jayasree Publications.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPolicyLayout
      title="Privacy Policy"
      subtitle="How Jayasree Publications protects chamber, advocate, and payment information across LexDaily."
    >
      <section className="space-y-3">
        <h2 className="font-cinzel text-lg font-bold text-[#111111] dark:text-[#f3eee3] border-b border-[#111111]/10 dark:border-[#f3eee3]/15 pb-2">
          1. Commitment to Data Privacy &amp; Attorney-Client Confidentiality
        </h2>
        <p>
          <strong>Jayasree Publications</strong> (Proprietor: <strong>Prithwish Ganguli</strong>)
          respects the strict confidentiality required by advocates and legal chambers under the
          Advocates Act and Indian Evidence / Bharatiya Sakshya Adhiniyam principles. We never sell,
          rent, or share chamber matter records or contact details with third-party marketers.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-cinzel text-lg font-bold text-[#111111] dark:text-[#f3eee3] border-b border-[#111111]/10 dark:border-[#f3eee3]/15 pb-2">
          2. Information Collected
        </h2>
        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
          <li>
            <strong>Account &amp; Profile Details:</strong> Advocate/chamber name, email address,
            Indian contact number, and Bar enrolment details provided during registration.
          </li>
          <li>
            <strong>Chamber Workspace Data:</strong> Case dossiers, calendar dates, and client notes
            stored inside your tenant-isolated workspace.
          </li>
          <li>
            <strong>Payment References:</strong> Transaction IDs, subscription plan, and GST billing
            details for CCAvenue invoice reconciliation (we never store full card numbers or CVVs).
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-cinzel text-lg font-bold text-[#111111] dark:text-[#f3eee3] border-b border-[#111111]/10 dark:border-[#f3eee3]/15 pb-2">
          3. Security &amp; Encryption
        </h2>
        <p>
          All traffic is encrypted over HTTPS/TLS, account passwords are salted and cryptographically
          hashed, and online payments are processed exclusively through PCI-DSS compliant CCAvenue
          gateways.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-cinzel text-lg font-bold text-[#111111] dark:text-[#f3eee3] border-b border-[#111111]/10 dark:border-[#f3eee3]/15 pb-2">
          4. Grievance &amp; Privacy Officer
        </h2>
        <p>
          To request data export, correction, or account deletion, contact Grievance Officer{" "}
          <strong>Prithwish Ganguli</strong> at{" "}
          <a href="mailto:jayasreepublication@gmail.com" className="text-[#d9541e] font-semibold underline">
            jayasreepublication@gmail.com
          </a>{" "}
          or{" "}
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
