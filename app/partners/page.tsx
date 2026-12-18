// app/partners/page.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight, Building2, Home, Briefcase, Users, CheckCircle2, ShieldAlert
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function ProfessionalPartnersPage() {
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = "Professional Partner Network | Vynra Capital";

    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "The Vynra Capital Partner Network connects real estate and financial professionals with financing resources for investment properties, commercial acquisitions, development projects and time-sensitive transactions.";
  }, []);

  const scrollToForm = () => {
    document.getElementById("interest-form")?.scrollIntoView({ behavior: "smooth" });
  };

  // Exact audience content from Pages 6 & 7 — only what is in the document
  const audiences = [
    {
      icon: Building2,
      label: "Commercial real estate professionals",
      headline: "Help Your Commercial Clients Secure the Right Capital",
      body: "Vynra helps evaluate financing for acquisitions, refinances, development projects and transitional situations—from small-balance commercial loans to transactions exceeding $20 million.",
      extra: "Feature multifamily, mixed-use, retail, industrial, office, portfolios, development, bridge and equity recap/cash-out.",
      statement: "Bring us the transaction early. We will help identify the financing path, likely documentation and execution risks.",
      href: "/partners/commercial-real-estate-professionals",
    },
    {
      icon: Home,
      label: "Residential real estate professionals",
      headline: "Financing Options for Investor Clients and Difficult Transactions",
      body: "When traditional residential financing does not fit an investment-property transaction, Vynra can evaluate DSCR, Fix-and-Flip, bridge, renovation and hard-money options.",
      extra: "Scenarios: rentals, flips, vacant/non-stabilized assets, portfolios, 5+ units, distressed timing and conventional denials.",
      statement: "Business-purpose investment-property financing only; no consumer owner-occupied mortgages.",
      href: "/partners/residential-real-estate-professionals",
    },
    {
      icon: Briefcase,
      label: "Loan officers & mortgage professionals",
      headline: "Keep the Client Relationship When a Deal Falls Outside Your Lending Box",
      body: "Vynra works with loan officers and mortgage professionals on business-purpose transactions outside conventional residential, agency or bank guidelines.",
      extra: "Programs: DSCR, Fix-and-Flip, bridge/hard money, small-balance commercial, multifamily, mixed-use, construction and portfolios.",
      statement: "We respect the referring professional's relationship, communicate throughout the process and focus on the submitted business-purpose opportunity.",
      href: "/partners/loan-officers",
    },
    {
      icon: Users,
      label: "Professional advisors",
      headline: "A Real Estate Financing Resource for Your Clients",
      body: "Attorneys, accountants, property managers, insurance professionals, contractors and other trusted advisors often identify a financing need before a lender is engaged. Vynra can review the situation and suggest a practical financing path.",
      extra: "",
      statement: "",
      href: "/partners/professional-advisors",
    },
  ];

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white antialiased flex flex-col">
      <style>{`
        .font-display { font-family: var(--font-dm-serif), Georgia, serif; }
        .hero-bg { background: linear-gradient(135deg, #111727 0%, #111727 45%, #111727 100%); }
        .gold-btn { background: linear-gradient(135deg, #d97706 0%, #b45309 100%); }
        .gold-btn:hover { background: linear-gradient(135deg, #b45309 0%, #92400e 100%); }
        .dot-pattern { background-image: radial-gradient(#b45309 1px, transparent 1px); background-size: 28px 28px; }
        .grid-pattern {
          background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 56px 56px;
        }
      `}</style>

      <SiteHeader />

      {/* ── NETWORK LANDING PAGE (Page 6) ── */}
      <section className="hero-bg relative pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-amber-500/5 blur-[100px]" />
        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-amber-500/50 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <Badge
            variant="outline"
            className="border-white/20 bg-white/10 text-white/70 text-[10px] uppercase tracking-widest px-4 py-1.5 mb-8 rounded-full"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-2 animate-pulse inline-block" />
            Professional Partner Network
          </Badge>

          <h1 className="font-display text-4xl lg:text-6xl text-white leading-tight mb-6 max-w-4xl mx-auto">
            Financing Support for Your Clients and Transactions
          </h1>

          <p className="text-white/60 text-lg leading-relaxed mb-10 max-w-3xl mx-auto">
            The Vynra Capital Partner Network connects real estate and financial professionals with financing
            resources for investment properties, commercial acquisitions, development projects and time-sensitive
            transactions.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="gold-btn text-white font-semibold rounded-xl px-8 h-13 text-base group"
              onClick={scrollToForm}
            >
              Submit a Client Opportunity
              <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/25 text-white bg-transparent hover:bg-white/10 hover:border-white/50 hover:text-white rounded-xl px-8 h-13 text-base transition-all duration-300"
              onClick={scrollToForm}
            >
              Join the Partner Network
            </Button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
          <svg
            viewBox="0 0 1440 64"
            fill="white"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="w-full"
          >
            <path d="M0,64 C360,0 1080,0 1440,64 L1440,64 L0,64 Z" />
          </svg>
        </div>
      </section>

      {/* ── FOUR AUDIENCE PAGES (Pages 6–7) ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {audiences.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.href}
                  className="border border-slate-100 shadow-sm hover:shadow-xl hover:border-amber-200 transition-all duration-300 bg-white rounded-2xl flex flex-col"
                >
                  <CardContent className="p-8 flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-11 h-11 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 flex-shrink-0">
                        <Icon size={20} strokeWidth={1.8} />
                      </div>
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-amber-700 bg-amber-50 border border-amber-100 rounded-full px-3 py-1">
                        {item.label}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl text-[#111727] leading-snug mb-3">
                      {item.headline}
                    </h2>

                    <p className="text-slate-600 text-sm leading-relaxed mb-3">
                      {item.body}
                    </p>

                    {item.extra && (
                      <p className="text-slate-500 text-sm leading-relaxed mb-4">
                        {item.extra}
                      </p>
                    )}

                    <div className="mt-auto pt-5 border-t border-slate-100">
                      {item.statement && (
                        <p className="text-[#111727] text-sm font-medium italic leading-relaxed mb-4">
                          &ldquo;{item.statement}&rdquo;
                        </p>
                      )}
                      <Link href={item.href}>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-[#111727] hover:text-amber-600 p-0 h-auto font-semibold group"
                        >
                          Learn More
                          <ArrowRight
                            size={14}
                            className="ml-2 group-hover:translate-x-1 transition-transform duration-200"
                          />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── PARTNER FORM, DISCLAIMER & WORKFLOW (Page 8) ── */}
      <section id="interest-form" className="py-24 bg-slate-50/70 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-10 shadow-sm">
            <Badge
              variant="outline"
              className="border-amber-200 text-amber-700 bg-amber-50 text-[10px] uppercase tracking-widest mb-4"
            >
              Partner Network
            </Badge>
            <h2 className="font-display text-3xl md:text-4xl text-[#111727] mb-8">
              Vynra Capital Partner Network Interest Form
            </h2>

            {submitted ? (
              <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-8 text-center">
                <div className="w-12 h-12 rounded-full bg-white border border-amber-200 flex items-center justify-center text-amber-600 mx-auto mb-4">
                  <CheckCircle2 size={24} />
                </div>
                <p className="text-[#111727] font-medium text-base leading-relaxed">
                  Thank you for your interest in the Vynra Capital Partner Network. A member of our team will
                  review your information and contact you to discuss potential opportunities, program
                  eligibility and any applicable partnership terms.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                {/* Name, Company */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#111727] mb-1.5">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111727] mb-1.5">
                      Company *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                {/* Role, Email */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#111727] mb-1.5">
                      Role *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111727] mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                {/* Phone, State(s) of business */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#111727] mb-1.5">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111727] mb-1.5">
                      State(s) of business *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                {/* License type/number and employing broker or company, if applicable */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#111727] mb-1.5">
                      License type/number (if applicable)
                    </label>
                    <input
                      type="text"
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111727] mb-1.5">
                      Employing broker or company (if applicable)
                    </label>
                    <input
                      type="text"
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                {/* Client/deal category, property state */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#111727] mb-1.5">
                      Client/deal category *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111727] mb-1.5">
                      Property state *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                {/* Estimated loan amount, concise opportunity summary */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#111727] mb-1.5">
                      Estimated loan amount *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111727] mb-1.5">
                      Concise opportunity summary *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                {/* Client permission to be contacted (Page 8 "Collect") */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
                  <p className="text-[#111727] text-xs font-semibold uppercase tracking-widest mb-2">
                    Client permission
                  </p>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" className="mt-1 accent-amber-600" />
                    <span className="text-xs text-slate-600 leading-relaxed">
                      Client permission to be contacted
                    </span>
                  </label>
                  <p className="text-slate-400 text-[11px] leading-relaxed mt-3">
                    Do not collect SSNs, bank statements or sensitive financial documents in a public form.
                  </p>
                </div>

                {/* Disclaimer immediately above Submit (exact Page 8 text) */}
                <div className="bg-slate-50 border-l-4 border-amber-500 p-5 rounded-r-xl flex gap-3 items-start">
                  <ShieldAlert size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-slate-600 text-xs leading-relaxed">
                    Submission of this form does not create a referral, brokerage, employment, agency or
                    compensation agreement with Vynra Capital. Referral compensation may be available for
                    certain eligible business-purpose or commercial transactions, but is determined separately
                    for each transaction and is subject to applicable federal and state laws, licensing
                    requirements, lender restrictions and Vynra Capital&apos;s written approval. No compensation
                    is earned or payable unless confirmed in a separate written agreement executed by the
                    appropriate parties.
                  </p>
                </div>

                {/* Required Checkbox */}
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" required className="mt-1 accent-amber-600" />
                  <span className="text-xs text-slate-600 leading-relaxed">
                    I understand that submitting this form does not guarantee acceptance into the Vynra
                    Capital Partner Network or payment of referral compensation.
                  </span>
                </label>

                {/* Optional Contact Consent */}
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" className="mt-1 accent-amber-600" />
                  <span className="text-xs text-slate-600 leading-relaxed">
                    I authorize Vynra Capital to contact me regarding potential partnership opportunities and
                    submitted transactions.
                  </span>
                </label>

                <div className="pt-2">
                  <Button
                    type="submit"
                    size="lg"
                    className="gold-btn text-white font-semibold rounded-xl px-8 h-13 text-base w-full sm:w-auto"
                  >
                    Submit
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}