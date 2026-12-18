// components/site-footer.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import { Phone, Mail, MapPin } from "lucide-react";

// ── Primary real-estate solutions (guide p.2–p.3) ──
const FOOTER_SOLUTIONS_PRIMARY = [
  { title: "DSCR & Rental Property Loans", slug: "dscr-loans" },
  { title: "Acquisition & Renovation", slug: "fix-and-flip-loans" },
  { title: "Bridge & Hard Money", slug: "hard-money-loans" },
  { title: "Commercial Real Estate", slug: "commercial-purchase-loans" },
  { title: "Development & Construction", slug: "construction-loans" },
];

// ── Additional Business Financing (guide p.2/p.4) ──
const FOOTER_SOLUTIONS_BUSINESS = [
  { title: "SBA Financing", slug: "sba-loans" },
  { title: "Working Capital & MCA Solutions", slug: "merchant-cash-advances" },
];

const FOOTER_PARTNERS = [
  { label: "Professional Partners", href: "/partners" },
  { label: "Commercial Real Estate Professionals", href: "/partners/commercial-real-estate-professionals" },
  { label: "Residential Real Estate Professionals", href: "/partners/residential-real-estate-professionals" },
  { label: "Loan Officers & Mortgage Professionals", href: "/partners/loan-officers" },
  { label: "Professional Advisors", href: "/partners/professional-advisors" },
];

export function SiteFooter() {
  const router = useRouter();
  const goToSubmit = () => router.push("/submit-a-deal");

  return (
    <footer className="bg-[#111727] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent mb-14" />

        <div className="grid lg:grid-cols-5 gap-10 pb-12">
          <div className="lg:col-span-2">
            <div className="relative w-50 h-20 bg-[#111727] mb-6">
              <Image src="/Vynra_Capital_Logo.png" alt="Vynra Capital" fill className="object-contain" />
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-6 max-w-xs">
              Commercial finance brokerage and capital advisory firm. Structured financing for businesses,
              investors, and developers — backed by 20+ years of experience and 50+ capital partners.
            </p>
            <div className="inline-flex items-center gap-2.5 bg-white/5 border border-white/8 rounded-full px-4 py-2 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500/60 flex-shrink-0 animate-pulse" />
              <span className="text-white/35 text-[10px] font-medium uppercase tracking-widest">
                Strategic Capital Advisory & Brokerage
              </span>
            </div>
            <Separator className="bg-white/8 mb-6" />
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Phone, text: "(800) 937-6039", label: "Main", href: "tel:+18009376039" },
                { icon: Mail, text: "info@vynracapital.com", label: "Email", href: "mailto:info@vynracapital.com" },
                { icon: MapPin, text: "United States", label: "Location", href: "#" },
              ].map(({ icon: Icon, text, label, href }) => (
                <a
                  key={text}
                  href={href}
                  className="flex items-start gap-2 text-white/35 text-xs hover:text-white/70 transition-colors duration-200 group"
                >
                  <div className="w-6 h-6 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-amber-500/15 transition-colors duration-200">
                    <Icon size={12} className="text-amber-500" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white/35 text-[11px]">{text}</span>
                    <span className="text-white/25 text-[9px] uppercase tracking-widest font-semibold mt-0.5">
                      {label}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-white/60 font-semibold text-[10px] uppercase tracking-widest mb-5 flex items-center gap-2">
              <span className="w-3 h-px bg-amber-500" />Financing Solutions
            </p>
            <ul className="space-y-3">
              {FOOTER_SOLUTIONS_PRIMARY.map(({ title, slug }) => (
                <li key={slug}>
                  <Link
                    href={`/solutions/${slug}`}
                    className="text-white/35 text-sm hover:text-amber-400 transition-colors duration-200 hover:translate-x-0.5 inline-block"
                  >
                    {title}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="text-white/60 font-semibold text-[10px] uppercase tracking-widest mt-8 mb-5 flex items-center gap-2">
              <span className="w-3 h-px bg-amber-500" />Additional Business Financing
            </p>
            <ul className="space-y-3">
              {FOOTER_SOLUTIONS_BUSINESS.map(({ title, slug }) => (
                <li key={slug}>
                  <Link
                    href={`/solutions/${slug}`}
                    className="text-white/35 text-sm hover:text-amber-400 transition-colors duration-200 hover:translate-x-0.5 inline-block"
                  >
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-white/60 font-semibold text-[10px] uppercase tracking-widest mb-5 flex items-center gap-2">
              <span className="w-3 h-px bg-amber-500" />Professional Partners
            </p>
            <ul className="space-y-3">
              {FOOTER_PARTNERS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-white/35 text-sm hover:text-amber-400 transition-colors duration-200 hover:translate-x-0.5 inline-block"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="text-white/60 font-semibold text-[10px] uppercase tracking-widest mt-8 mb-5 flex items-center gap-2">
              <span className="w-3 h-px bg-amber-500" />Company
            </p>
            <ul className="space-y-3">
              {[
                { label: "About Vynra", href: "/about" },
                { label: "Representative Transactions", href: "/representative-transactions" },
                { label: "Blogs", href: "/blogs" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-white/35 text-sm hover:text-amber-400 transition-colors duration-200 hover:translate-x-0.5 inline-block"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-white/60 font-semibold text-[10px] uppercase tracking-widest mb-5 flex items-center gap-2">
              <span className="w-3 h-px bg-amber-500" />Resources
            </p>
            <ul className="space-y-3">
              {[
                { label: "Submit a Deal", action: "submit" },
                { label: "Discuss Your Deal", action: "submit" },
                { label: "Partner Network", action: "partners" },
              ].map(({ label, action }) => (
                <li key={label}>
                  {action === "submit" ? (
                    <button
                      onClick={goToSubmit}
                      className="text-white/35 text-sm hover:text-amber-400 transition-colors duration-200 hover:translate-x-0.5 inline-block text-left"
                    >
                      {label}
                    </button>
                  ) : (
                    <Link
                      href="/partners"
                      className="text-white/35 text-sm hover:text-amber-400 transition-colors duration-200 hover:translate-x-0.5 inline-block"
                    >
                      {label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-white/5 border border-white/8 rounded-xl px-6 py-4 mb-8">
          <p className="text-white/25 text-xs leading-relaxed">
            <span className="text-white/40 font-semibold">Disclosure: </span>
            Vynra Capital is a commercial finance brokerage and capital advisory firm. Vynra Capital is not a direct lender.
            All financing is provided through third-party lending partners within our network. Loan approval, terms, and
            availability are subject to lender underwriting criteria and market conditions. This website is for informational
            purposes only and does not constitute an offer or commitment to lend.
          </p>
        </div>

        <div className="h-px bg-white/8 mb-6" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500/60" />
            <p className="text-white/20 text-xs">© {new Date().getFullYear()} Vynra Capital. All rights reserved.</p>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="text-white/20 text-xs hover:text-white/50 transition-colors duration-200">
              Privacy Policy
            </Link>
            <span className="w-px h-3 bg-white/10" />
            <Link href="/terms-and-conditions" className="text-white/20 text-xs hover:text-white/50 transition-colors duration-200">
              Terms of Use
            </Link>
            <span className="w-px h-3 bg-white/10" />
            <Link href="/disclosures" className="text-white/20 text-xs hover:text-white/50 transition-colors duration-200">
              Disclosures
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}