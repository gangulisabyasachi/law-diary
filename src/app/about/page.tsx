import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import LegalPolicyLayout from "@/components/public/LegalPolicyLayout";

export const metadata: Metadata = {
  title: "About Us — LexDaily | Jayasree Publications",
  description:
    "About LexDaily, the legal chamber and docket management platform owned and operated by Jayasree Publications (Proprietor: Prithwish Ganguli), Kolkata.",
};

export default function AboutPage() {
  return (
    <LegalPolicyLayout
      title="About Us"
      subtitle="LexDaily is a sovereign legal practice and chamber docket management platform owned and operated by Jayasree Publications."
    >
      <section className="space-y-3">
        <h2 className="font-cinzel text-lg font-bold text-[#111111] dark:text-[#f3eee3] border-b border-[#111111]/10 dark:border-[#f3eee3]/15 pb-2">
          1. Our Heritage &amp; Legal Ownership
        </h2>
        <p>
          <strong>LexDaily</strong> (Law Diary) is developed, published, and operated by{" "}
          <strong>Jayasree Publications</strong>, a registered Sole Proprietorship established in
          1978 in Kolkata under the proprietorship of{" "}
          <strong>Prithwish Ganguli</strong> (EE 73, SALT LAKE, KOLKATA 700091). Building on
          nearly five decades of serving Indian
          jurists, scholars, and legal practitioners, Jayasree Publications created LexDaily to
          bring classical archival rigor to daily court practice.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-cinzel text-lg font-bold text-[#111111] dark:text-[#f3eee3] border-b border-[#111111]/10 dark:border-[#f3eee3]/15 pb-2">
          2. Built for Indian Advocates &amp; Chambers
        </h2>
        <p>
          Designed specifically for High Court Advocates, Supreme Court practitioners, trial court
          counsel, and chamber briefing associates across India, LexDaily simplifies:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
          <li>Daily Cause List &amp; court hearing calendar synchronization</li>
          <li>Active case dossiers, client records, and vakalatnama management</li>
          <li>Statutory Limitation Act 1963 deadline alerts</li>
          <li>Associate draft review and chamber collaboration</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-cinzel text-lg font-bold text-[#111111] dark:text-[#f3eee3] border-b border-[#111111]/10 dark:border-[#f3eee3]/15 pb-2">
          3. Transparent Indian Pricing &amp; Support
        </h2>
        <p>
          All subscription plans are billed transparently in Indian Rupees (INR ₹) with local support
          direct from our Kolkata domicile desk. Explore our plans on the{" "}
          <Link href="/pricing" className="text-[#d9541e] font-semibold underline">
            Pricing (INR)
          </Link>{" "}
          page or reach us via{" "}
          <Link href="/contact" className="text-[#d9541e] font-semibold underline">
            Contact Us
          </Link>
          .
        </p>
      </section>
    </LegalPolicyLayout>
  );
}
