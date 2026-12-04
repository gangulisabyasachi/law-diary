import React from "react";
import type { Metadata } from "next";
import LegalPolicyLayout from "@/components/public/LegalPolicyLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions — LexDaily | Jayasree Publications",
  description:
    "Terms and Conditions governing use of LexDaily, owned and operated by Jayasree Publications (Sole Proprietor: Prithwish Ganguli).",
};

export default function TermsPage() {
  return (
    <LegalPolicyLayout
      title="Terms & Conditions"
      subtitle="Contractual terms governing access to LexDaily chamber software and subscriptions provided by Jayasree Publications."
    >
      <section className="space-y-3">
        <h2 className="font-cinzel text-lg font-bold text-[#111111] dark:text-[#f3eee3] border-b border-[#111111]/10 dark:border-[#f3eee3]/15 pb-2">
          1. Legal Entity &amp; Acceptance
        </h2>
        <p>
          These Terms &amp; Conditions form a legally binding agreement between you (&ldquo;User&rdquo;,
          &ldquo;Advocate&rdquo;, &ldquo;Chamber&rdquo;) and <strong>Jayasree Publications</strong>, a
          registered Sole Proprietorship owned by <strong>Prithwish Ganguli</strong>, having its
          registered Indian domicile office at{" "}
          <strong>EE 73, SALT LAKE, KOLKATA 700091</strong>. By registering
          an account or subscribing to LexDaily, you agree to these Terms.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-cinzel text-lg font-bold text-[#111111] dark:text-[#f3eee3] border-b border-[#111111]/10 dark:border-[#f3eee3]/15 pb-2">
          2. Services, Subscriptions &amp; Indian Pricing
        </h2>
        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
          <li>
            LexDaily provides digital legal chamber, cause list, and matter-tracking software plans
            listed transparently in <strong>Indian Rupees (INR ₹)</strong>.
          </li>
          <li>
            Paid plans are processed securely via authorized Indian payment gateways (CCAvenue) in
            INR. Access is activated upon payment confirmation.
          </li>
          <li>
            Jayasree Publications reserves the right to revise future subscription pricing with prior
            notice to active subscribers.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-cinzel text-lg font-bold text-[#111111] dark:text-[#f3eee3] border-b border-[#111111]/10 dark:border-[#f3eee3]/15 pb-2">
          3. Permitted Legal Use &amp; Confidentiality
        </h2>
        <p>
          Users are responsible for maintaining the confidentiality of their login credentials and
          ensuring that court dates and statutory limitation periods are independently verified
          against official court registries. LexDaily serves as a practice management aid and does
          not constitute legal advice.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-cinzel text-lg font-bold text-[#111111] dark:text-[#f3eee3] border-b border-[#111111]/10 dark:border-[#f3eee3]/15 pb-2">
          4. Intellectual Property
        </h2>
        <p>
          All platform software, interface designs, editorial trademarks, and typography on LexDaily
          remain the intellectual property of <strong>Jayasree Publications</strong>, protected under
          the Indian Copyright Act, 1957 and applicable laws. User-uploaded case notes and client
          records remain solely owned by the respective Advocate or Chamber.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-cinzel text-lg font-bold text-[#111111] dark:text-[#f3eee3] border-b border-[#111111]/10 dark:border-[#f3eee3]/15 pb-2">
          5. Governing Law &amp; Jurisdiction
        </h2>
        <p>
          These Terms are governed by the laws of the Republic of India. Any dispute arising out of
          or relating to these Terms or platform subscriptions shall be subject to the exclusive
          jurisdiction of the competent courts in <strong>Kolkata, West Bengal</strong>.
        </p>
      </section>
    </LegalPolicyLayout>
  );
}
