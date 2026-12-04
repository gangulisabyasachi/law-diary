import React from "react";
import Link from "next/link";
import { PublicLayout } from "./PublicLayout";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export default function LegalPolicyLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <PublicLayout>
      <section className="w-full py-16 md:py-24 px-6 md:px-10 lg:px-16 xl:px-20">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="space-y-4 pb-8 border-b border-[#111111]/15 dark:border-[#f3eee3]/20">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-cinzel font-bold text-[#d9541e] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Home</span>
            </Link>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-cinzel font-bold tracking-widest text-[#d9541e] border border-[#d9541e]/30 bg-[#d9541e]/10 ml-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>JAYASREE PUBLICATIONS · LEGAL COMPLIANCE</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#111111] dark:text-[#f3eee3] leading-tight">
              {title}
            </h1>
            <p className="text-sm sm:text-base font-serif italic text-[#111111]/75 dark:text-[#f3eee3]/70">
              {subtitle}
            </p>
          </div>

          <div className="p-6 sm:p-10 rounded-3xl bg-white/80 dark:bg-[#181818] border border-[#111111]/15 dark:border-[#f3eee3]/20 shadow-xs space-y-8 text-sm font-serif leading-relaxed text-[#111111]/85 dark:text-[#f3eee3]/85">
            {children}

            <div className="pt-6 border-t border-[#111111]/15 dark:border-[#f3eee3]/15">
              <div className="p-5 rounded-2xl bg-[#f3eee3]/70 dark:bg-[#111111]/60 border border-[#111111]/15 dark:border-[#f3eee3]/20 text-xs font-mono space-y-1.5">
                <p>
                  <strong>Legal Entity:</strong> Jayasree Publications (Registered Sole Proprietorship)
                </p>
                <p>
                  <strong>Proprietor:</strong> Prithwish Ganguli
                </p>
                <p>
                  <strong>Platform:</strong> LexDaily — Advocate Chamber &amp; Docket Management
                </p>
                <p>
                  <strong>Registered Indian Address:</strong> EE 73, SALT LAKE, KOLKATA 700091
                </p>
                <p>
                  <strong>Indian Contact Number:</strong>{" "}
                  <a href="tel:+918910010980" className="text-[#d9541e] underline">
                    +91 89100 10980
                  </a>{" "}
                  /{" "}
                  <a href="tel:+917449427260" className="text-[#d9541e] underline">
                    +91 74494 27260
                  </a>{" "}
                  · <strong>Email:</strong>{" "}
                  <a href="mailto:jayasreepublication@gmail.com" className="text-[#d9541e] underline">
                    jayasreepublication@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
