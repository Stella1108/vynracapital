// app/blogs/open-vs-closed-bridge-loans-key-differences-benefits/page.tsx
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowRight, Clock, Calendar, ChevronRight,
  Zap, CheckCircle2, ArrowLeft, XCircle,
  FileText, AlertTriangle, HelpCircle,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = {
  title: "Open vs. Closed Bridge Loans: Key Differences, Benefits, and How to Choose | Vynra Capital",
  description:
    "Understand the difference between open and closed bridge loans — including interest rates, repayment flexibility, eligibility, costs, and how to choose the right option for your real estate deal.",
};

export default function OpenVsClosedBridgeLoansPage() {
  return (
    <div className="min-h-screen bg-white antialiased">
      <style>{`
        .font-display { font-family: var(--font-dm-serif), Georgia, serif; }
        .gold-btn { background: linear-gradient(135deg, #d97706 0%, #b45309 100%); }
        .gold-btn:hover { background: linear-gradient(135deg, #b45309 0%, #92400e 100%); }
        .dot-pattern { background-image: radial-gradient(#b45309 1px, transparent 1px); background-size: 28px 28px; }
        .grid-pattern {
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 56px 56px;
        }
        .prose-body { font-size: 1.0625rem; line-height: 1.85; color: #374151; }
        .prose-body p { margin-bottom: 1.5rem; max-width: 72ch; }
        .prose-body h2 {
          font-family: var(--font-dm-serif), Georgia, serif;
          font-size: 1.6rem;
          font-weight: 700;
          color: #111727;
          line-height: 1.25;
          margin-top: 3rem;
          margin-bottom: 1rem;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid #f1f5f9;
        }
        .prose-body strong { color: #111827; font-weight: 700; }
        .compare-table { width: 100%; border-collapse: collapse; }
        .compare-table th {
          background: #111727;
          color: #fbbf24;
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          padding: 0.875rem 1.25rem;
          text-align: left;
        }
        .compare-table th:first-child { border-radius: 0; color: rgba(255,255,255,0.4); }
        .compare-table td {
          padding: 0.875rem 1.25rem;
          font-size: 0.875rem;
          border-bottom: 1px solid #f1f5f9;
          vertical-align: top;
          color: #374151;
        }
        .compare-table tr:last-child td { border-bottom: none; }
        .compare-table tr:nth-child(even) td { background: #fafaf9; }
        .compare-table td:first-child { font-weight: 600; color: #111727; font-size: 0.8rem; }
      `}</style>

      <SiteHeader />

      {/* ══ HERO ══ */}
      <section className="bg-[#111727] relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-amber-500/5 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 w-[300px] h-[300px] rounded-full bg-blue-600/4 blur-[80px]" />
        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-amber-500/40 to-transparent" />

        <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 mb-10 text-[11px] text-white/25">
            <Link href="/" className="hover:text-white/55 transition-colors duration-200">Home</Link>
            <ChevronRight size={11} className="text-white/20" />
            <Link href="/blogs" className="hover:text-white/55 transition-colors duration-200">Insights</Link>
            <ChevronRight size={11} className="text-white/20" />
            <span className="text-white/50">Bridge Loans</span>
          </nav>

          {/* Category + meta */}
          <div className="flex flex-wrap items-center gap-3 mb-7">
            <Badge
              variant="outline"
              className="border-amber-500/30 bg-amber-500/10 text-amber-400 text-[10px] uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1.5"
            >
              <Zap size={9} />
              Bridge Loans
            </Badge>
            <span className="flex items-center gap-1.5 text-white/35 text-xs">
              <Calendar size={11} className="text-white/25" />
              May 12, 2026
            </span>
            <span className="flex items-center gap-1.5 text-white/35 text-xs">
              <Clock size={11} className="text-white/25" />
              8 min read
            </span>
          </div>

          {/* Title */}
          <h1 className="font-display text-4xl lg:text-5xl xl:text-[3.25rem] text-white leading-[1.1] mb-6 max-w-4xl">
            Open vs. Closed Bridge Loans:
            <span className="block text-amber-400 mt-1">Key Differences, Benefits & How to Choose</span>
          </h1>

          <p className="text-white/55 text-lg leading-relaxed max-w-2xl">
            Bridge loan types explained simply: they are short-term financing tools designed to "bridge" the financial gap between an immediate need and a long-term solution. Understanding open vs. closed is critical to your financial success.
          </p>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
          <svg viewBox="0 0 1440 48" fill="white" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full">
            <path d="M0,48 C480,0 960,0 1440,48 L1440,48 L0,48 Z" />
          </svg>
        </div>
      </section>

      {/* ══ BODY ══ */}
      <main className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_300px] gap-20 items-start">

            {/* ── Article Content ── */}
            <article className="prose-body">

              {/* Intro */}
              <p>
                When you need to move fast on a real estate deal but your permanent funding isn't ready, a bridge loan can be a lifesaver. Bridge loan types explained simply: they are short-term financing tools designed to "bridge" the financial gap between an immediate need and a long-term solution.
              </p>
              <p>
                Whether you are a homebuyer, a real estate investor, or a business owner, understanding the choice between an open vs closed bridge loan is critical to your financial success. This guide breaks down everything you need to know to decide which bridge loan is better for your specific situation.
              </p>

              {/* 1 — Open Bridge Loan */}
              <h2>1. What Is an Open Bridge Loan?</h2>
              <p>
                An open bridge loan is a flexible, short-term financing option without a fixed repayment date or a finalized "exit strategy" at the time of the initial inquiry.
              </p>

              <div className="my-8 grid sm:grid-cols-2 gap-5">
                {/* Key Features */}
                <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-6">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Key Features</p>
                  <ul className="space-y-3">
                    {[
                      { label: "Flexibility", desc: "No strict end date, providing more breathing room for the borrower." },
                      { label: "Open-Ended Structure", desc: "The repayment method is often undetermined at the start." },
                      { label: "Term Length", desc: "Lenders typically expect repayment within 6 to 24 months." },
                    ].map(({ label, desc }) => (
                      <li key={label} className="flex items-start gap-2.5">
                        <CheckCircle2 size={13} className="text-amber-500 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-600 text-sm leading-relaxed"><strong>{label}:</strong> {desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Typical Use Cases */}
                <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-6">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Typical Use Cases</p>
                  <ul className="space-y-3">
                    {[
                      "Buying a new home before listing your current property for sale.",
                      "Waiting for business proceeds or an investment to mature with an uncertain completion date.",
                      "Complex property chains where timing is highly unpredictable.",
                    ].map((u) => (
                      <li key={u} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 flex-shrink-0" />
                        <span className="text-slate-600 text-sm leading-relaxed">{u}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Pros & Cons — Open */}
              <div className="my-6 rounded-2xl border border-slate-100 overflow-hidden">
                <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
                  <div className="p-6">
                    <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                      <CheckCircle2 size={11} /> Pros
                    </p>
                    <ul className="space-y-2.5">
                      {[
                        "High flexibility — no strict repayment deadline",
                        "No late payment fines for missing a specific date",
                        "Allows you to seize opportunities without a confirmed sale",
                      ].map((p) => (
                        <li key={p} className="flex items-start gap-2.5 text-sm text-slate-600">
                          <CheckCircle2 size={12} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-6">
                    <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                      <XCircle size={11} /> Cons
                    </p>
                    <ul className="space-y-2.5">
                      {[
                        "Higher interest rates than closed loans",
                        "More difficult to secure approval",
                        "Lenders may deduct interest upfront from the advance",
                      ].map((c) => (
                        <li key={c} className="flex items-start gap-2.5 text-sm text-slate-600">
                          <XCircle size={12} className="text-red-400 mt-0.5 flex-shrink-0" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* 2 — Closed Bridge Loan */}
              <h2>2. What Is a Closed Bridge Loan?</h2>
              <p>
                A closed bridge loan is a short-term loan with a predetermined, fixed repayment date agreed upon by both the borrower and the lender.
              </p>

              <div className="my-8 grid sm:grid-cols-2 gap-5">
                {/* Key Features */}
                <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-6">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Key Features</p>
                  <ul className="space-y-3">
                    {[
                      { label: "Fixed Repayment", desc: "Both parties know exactly when and how the loan will be paid back." },
                      { label: "Defined Exit Strategy", desc: "Lenders require proof of a clear exit — a signed purchase agreement or confirmed mortgage offer." },
                      { label: "Certainty", desc: "Provides a clear timeline for both parties, making it a lower-risk option for the lender." },
                    ].map(({ label, desc }) => (
                      <li key={label} className="flex items-start gap-2.5">
                        <CheckCircle2 size={13} className="text-amber-500 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-600 text-sm leading-relaxed"><strong>{label}:</strong> {desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Typical Use Cases */}
                <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-6">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Typical Use Cases</p>
                  <ul className="space-y-3">
                    {[
                      "Securing a property at auction where a firm completion date (often 28 days) is required.",
                      "Bridging a gap between a new purchase and a property sale already \"under contract.\"",
                    ].map((u) => (
                      <li key={u} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 flex-shrink-0" />
                        <span className="text-slate-600 text-sm leading-relaxed">{u}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Pros & Cons — Closed */}
              <div className="my-6 rounded-2xl border border-slate-100 overflow-hidden">
                <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
                  <div className="p-6">
                    <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                      <CheckCircle2 size={11} /> Pros
                    </p>
                    <ul className="space-y-2.5">
                      {[
                        "Lower interest rates than open bridge loans",
                        "Easier and faster approval process",
                        "Gives borrowers a clear deadline to stay on track",
                      ].map((p) => (
                        <li key={p} className="flex items-start gap-2.5 text-sm text-slate-600">
                          <CheckCircle2 size={12} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-6">
                    <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                      <XCircle size={11} /> Cons
                    </p>
                    <ul className="space-y-2.5">
                      {[
                        "Less flexibility in repayment timing",
                        "Substantial financial penalties if you miss the agreed repayment date",
                      ].map((c) => (
                        <li key={c} className="flex items-start gap-2.5 text-sm text-slate-600">
                          <XCircle size={12} className="text-red-400 mt-0.5 flex-shrink-0" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* 3 — Comparison Table */}
              <h2>3. Open vs. Closed Bridge Loans: Key Differences</h2>

              <div className="my-8 rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
                <table className="compare-table">
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th>Open Bridge Loan</th>
                      <th>Closed Bridge Loan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { feature: "Repayment Date",  open: "Flexible (No fixed date)",         closed: "Fixed (Predefined date)"              },
                      { feature: "Interest Rates",  open: "Higher",                            closed: "Lower"                                },
                      { feature: "Risk to Lender",  open: "Higher due to uncertainty",         closed: "Lower due to certainty"               },
                      { feature: "Approval Odds",   open: "Harder; requires more scrutiny",    closed: "Easier; more lenders participate"     },
                      { feature: "Exit Strategy",   open: "Needed, but timeline is uncertain", closed: "Must be clearly defined and evidenced" },
                    ].map(({ feature, open, closed }) => (
                      <tr key={feature}>
                        <td>{feature}</td>
                        <td>{open}</td>
                        <td>{closed}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* 4 — Eligibility */}
              <h2>4. Eligibility Criteria</h2>
              <p>
                While requirements vary by lender, most bridge loan providers look for the following:
              </p>

              <div className="my-6 space-y-3">
                {[
                  { label: "Who Can Apply",        value: "Individuals, partnerships, or limited companies." },
                  { label: "Minimum Age",           value: "Usually at least 18 years old." },
                  { label: "Collateral (Security)", value: "The loan must be backed by real estate or business assets." },
                  { label: "Loan-to-Value (LTV)",   value: "Lenders typically offer up to 75–80% for residential assets and 60–70% for commercial assets." },
                  { label: "Exit Route",            value: "Even for open loans, you must demonstrate a viable repayment plan — such as refinancing or selling an asset." },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-start gap-4 p-5 rounded-2xl border border-slate-100 bg-white hover:border-amber-200 hover:shadow-sm transition-all duration-200">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-[#111727] text-sm mb-0.5">{label}</p>
                      <p className="text-slate-500 text-sm leading-relaxed">{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* 5 — How to Choose */}
              <h2>5. How to Choose the Right Bridge Loan</h2>
              <p>
                Choosing between an open or closed bridge loan depends on your exit strategy certainty and risk tolerance.
              </p>

              <div className="my-8 grid sm:grid-cols-2 gap-5">
                <div className="rounded-2xl bg-[#111727] p-7 relative overflow-hidden">
                  <div className="absolute inset-0 dot-pattern opacity-[0.04]" />
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
                  <div className="relative z-10">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/20 flex items-center justify-center mb-4">
                      <CheckCircle2 size={17} className="text-amber-400" strokeWidth={1.8} />
                    </div>
                    <p className="text-white font-bold text-sm mb-3">Choose a Closed Bridge Loan if…</p>
                    <p className="text-white/50 text-sm leading-relaxed">
                      You have a firm closing date for a property sale or a confirmed mortgage commitment. It is the cheaper, more secure option.
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl bg-amber-50 border border-amber-100 p-7">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center mb-4">
                    <Zap size={17} className="text-amber-600" strokeWidth={1.8} />
                  </div>
                  <p className="text-[#111727] font-bold text-sm mb-3">Choose an Open Bridge Loan if…</p>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    You have found your dream property but haven't found a buyer for your current one yet. The higher cost is the price for the flexibility you need to avoid missing a competitive opportunity.
                  </p>
                </div>
              </div>

              {/* 6 — Application Process */}
              <h2>6. The Application Process</h2>
              <p>
                Getting a bridge loan is often faster than a traditional mortgage, sometimes closing in as little as 5 to 10 days.
              </p>

              <div className="my-8 rounded-2xl bg-[#111727] overflow-hidden">
                <div className="p-7">
                  <p className="text-[10px] text-amber-400/70 font-bold uppercase tracking-widest mb-6">Step-by-Step Process</p>
                  <div className="space-y-5">
                    {[
                      { step: "01", title: "Initial Assessment",     desc: "The lender reviews your property details and exit strategy (24–48 hours)." },
                      { step: "02", title: "Agreement in Principle", desc: "You receive an outline of the potential terms." },
                      { step: "03", title: "Valuation",              desc: "A surveyor assesses the property used as collateral." },
                      { step: "04", title: "Legal Work",             desc: "Lawyers handle searches and title reviews." },
                      { step: "05", title: "Completion",             desc: "Funds are disbursed once all documents are signed." },
                    ].map(({ step, title, desc }) => (
                      <div key={step} className="flex gap-5">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/20 flex items-center justify-center flex-shrink-0">
                          <span className="text-amber-400 text-xs font-bold">{step}</span>
                        </div>
                        <div>
                          <p className="text-white font-semibold text-sm mb-1">{title}</p>
                          <p className="text-white/45 text-sm leading-relaxed">{desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Documentation Checklist */}
              <div className="my-6 rounded-2xl border border-slate-100 bg-slate-50/60 p-6">
                <div className="flex items-center gap-2.5 mb-4">
                  <FileText size={15} className="text-amber-500" />
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Documentation Checklist</p>
                </div>
                <ul className="space-y-2.5">
                  {[
                    "Purchase contract or refinance details.",
                    "Property financials (if income-producing) and rent rolls.",
                    "Detailed explanation of the exit strategy.",
                    "Borrower financial summary and entity documents.",
                  ].map((doc) => (
                    <li key={doc} className="flex items-start gap-2.5">
                      <CheckCircle2 size={13} className="text-amber-500 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-600 text-sm leading-relaxed">{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 7 — Costs and Fees */}
              <h2>7. Costs and Fees</h2>
              <p>
                Bridge loans are more expensive than traditional long-term debt because of their speed and convenience.
              </p>

              <div className="my-6 rounded-2xl border border-slate-100 overflow-hidden">
                <div className="bg-slate-50/80 px-6 py-4 border-b border-slate-100">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Typical Fee Structure</p>
                </div>
                <div className="divide-y divide-slate-100">
                  {[
                    { label: "Interest Rates",             value: "Typically high, calculated and often charged monthly." },
                    { label: "Origination / Arrangement",  value: "Often up to 2% of the loan amount." },
                    { label: "Other Fees",                 value: "Valuation fees, legal fees for both you and the lender, and potential exit or administrative fees." },
                  ].map(({ label, value }) => (
                    <div key={label} className="grid sm:grid-cols-[200px_1fr] gap-4 px-6 py-5 hover:bg-slate-50/50 transition-colors duration-150">
                      <p className="font-semibold text-[#111727] text-sm">{label}</p>
                      <p className="text-slate-500 text-sm leading-relaxed">{value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 8 — Risks */}
              <h2>8. Risks and Considerations</h2>
              <p>Before signing, consider these potential pitfalls:</p>

              <div className="my-6 rounded-2xl bg-red-50 border border-red-100 p-7">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle size={15} className="text-red-500" />
                  </div>
                  <p className="text-red-700 font-bold text-sm pt-1">Key Risks to Watch For</p>
                </div>
                <ul className="space-y-3">
                  {[
                    { title: "Foreclosure Risk",            desc: "If you default, the lender can foreclose on the collateral property." },
                    { title: "Multiple Debt Burden",        desc: "You may end up paying two mortgages and a bridge loan simultaneously." },
                    { title: "Market Fluctuations",         desc: "If the real estate market dips, your property might not sell for enough to cover the loan." },
                    { title: "Refinancing Challenges",      desc: "If you plan to exit via a permanent mortgage, you must ensure you meet the lender's criteria." },
                  ].map(({ title, desc }) => (
                    <li key={title} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                      <span className="text-red-700/80 text-sm leading-relaxed">
                        <strong>{title}:</strong> {desc}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 9 — Tips */}
              <h2>10. Tips to Secure Better Terms</h2>

              <div className="my-6 space-y-4">
                {[
                  {
                    title: "Work with a Specialist",
                    desc: "Consult a mortgage broker who understands the bridging market to find the best deals.",
                  },
                  {
                    title: "Prepare a Strong Exit Strategy",
                    desc: "The clearer your plan to repay, the lower the risk — and interest rate — the lender will offer.",
                  },
                  {
                    title: "Organize Documentation",
                    desc: "Having your financials and property details ready speeds up the process and builds trust with lenders.",
                  },
                ].map(({ title, desc }) => (
                  <div key={title} className="flex items-start gap-4 p-5 rounded-2xl border border-slate-100 bg-white hover:border-amber-200 hover:shadow-sm transition-all duration-200">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-[#111727] text-sm mb-1">{title}</p>
                      <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* 10 — FAQs */}
              <h2>11. FAQs</h2>

              <div className="my-6 space-y-4">
                {[
                  {
                    q: "Which bridge loan is better?",
                    a: "It depends on your timeline. If you have a firm date for repayment, a closed bridge is cheaper. If you need flexibility, an open bridge is better.",
                  },
                  {
                    q: "Can I repay early?",
                    a: "Most bridging loans allow early repayment, though some may charge exit fees. Always check your specific contract terms.",
                  },
                  {
                    q: "Are bridge loans regulated?",
                    a: "In the U.S., regulation depends on the loan's purpose. Loans for a primary residence are generally more strictly regulated than those for business or investment purposes.",
                  },
                  {
                    q: "Do I need a deposit?",
                    a: "Yes, typically around 20% of the property's value is required as equity or a down payment.",
                  },
                ].map(({ q, a }) => (
                  <div key={q} className="rounded-2xl border border-slate-100 bg-white overflow-hidden hover:border-amber-200 transition-colors duration-200">
                    <div className="flex items-start gap-3 px-6 py-4 border-b border-slate-100 bg-slate-50/60">
                      <HelpCircle size={14} className="text-amber-500 mt-0.5 flex-shrink-0" />
                      <p className="font-bold text-[#111727] text-sm">{q}</p>
                    </div>
                    <div className="px-6 py-4">
                      <p className="text-slate-500 text-sm leading-relaxed">{a}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Back link */}
              <div className="mt-12 pt-8 border-t border-slate-100">
                <Link href="/blogs" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-amber-600 transition-colors duration-200 group">
                  <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform duration-200" />
                  Back to All Articles
                </Link>
              </div>
            </article>

            {/* ── Sidebar ── */}
            <aside className="hidden lg:block space-y-6 lg:sticky lg:top-28">

              {/* Article info */}
              <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-6">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-5">Article Details</p>
                <div className="space-y-4">
                  {[
                    { label: "Category",  value: "Bridge Loans" },
                    { label: "Published", value: "May 12, 2026" },
                    { label: "Read Time", value: "8 min read" },
                    { label: "Author",    value: "Vynra Capital Advisory Team" },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between items-start gap-3">
                      <span className="text-slate-400 text-xs">{label}</span>
                      <span className="text-[#111727] font-semibold text-xs text-right">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick comparison */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-4">Quick Comparison</p>
                <div className="space-y-3">
                  {[
                    { label: "Open — Rates",    value: "Higher" },
                    { label: "Closed — Rates",  value: "Lower" },
                    { label: "Open — Approval", value: "Harder" },
                    { label: "Closed — Approval", value: "Easier" },
                    { label: "Typical Term",    value: "6 – 24 months" },
                    { label: "Max LTV (Resi)",  value: "75 – 80%" },
                    { label: "Max LTV (Comm)",  value: "60 – 70%" },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
                      <span className="text-slate-400 text-xs">{label}</span>
                      <span className="text-[#111727] font-semibold text-xs">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key takeaways */}
              <div className="rounded-2xl border border-amber-100 bg-amber-50 p-6">
                <p className="text-[10px] text-amber-600 font-bold uppercase tracking-widest mb-4">Key Takeaways</p>
                <ul className="space-y-3">
                  {[
                    "Open = flexible, higher cost; no fixed repayment date",
                    "Closed = cheaper, stricter; requires defined exit date",
                    "Asset-based — property value drives approval",
                    "Can close in as little as 5–10 days",
                    "Always have a clear, documented exit strategy",
                    "Origination fees can be up to 2% of loan amount",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2.5">
                      <CheckCircle2 size={13} className="text-amber-500 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-600 text-xs leading-relaxed">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="rounded-2xl bg-[#111727] p-6 relative overflow-hidden">
                <div className="absolute inset-0 dot-pattern opacity-[0.04]" />
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
                <div className="relative z-10">
                  <p className="text-white font-bold text-sm mb-2 leading-snug">
                    Explore Bridge Financing
                  </p>
                  <p className="text-white/40 text-xs leading-relaxed mb-5">
                    Our team will help you choose between open and closed bridge options for your specific deal.
                  </p>
                  <Link href="/funding">
                    <Button size="sm" className="w-full gold-btn text-white rounded-xl font-semibold text-xs group">
                      Get Pre-Qualified — Free
                      <ArrowRight size={12} className="ml-1.5 group-hover:translate-x-0.5 transition-transform duration-200" />
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Browse more */}
              <div className="rounded-2xl border border-slate-100 p-6">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-4">Browse More</p>
                <Link href="/blogs" className="flex items-center justify-between gap-2 text-sm font-semibold text-[#111727] hover:text-amber-600 transition-colors duration-200 group">
                  All Insights & Articles
                  <ArrowRight size={13} className="text-slate-300 group-hover:text-amber-500 group-hover:translate-x-0.5 transition-all duration-200" />
                </Link>
              </div>

            </aside>
          </div>
        </div>
      </main>

      {/* ══ CTA STRIP ══ */}
      <section className="py-20 bg-[#111727] relative overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-[0.04]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/15 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-amber-500/4 blur-[80px]" />

        <div className="relative max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <Badge
            variant="outline"
            className="border-amber-500/25 text-amber-400 bg-amber-500/8 text-[10px] uppercase tracking-widest mb-6 rounded-full px-4 py-1.5 flex items-center gap-2 w-fit mx-auto"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
            Ready to Move Forward?
          </Badge>

          <h2 className="font-display text-4xl lg:text-5xl text-white leading-[1.1] mb-5">
            Not Sure Which Bridge Loan
            <span className="block text-amber-400 mt-1">Is Right for You?</span>
          </h2>

          <p className="text-white/45 text-base leading-relaxed mb-10 max-w-lg mx-auto">
            Our advisory team will evaluate your timeline, exit strategy, and deal structure to recommend the right bridge loan option — no credit pull, no obligation.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/funding">
              <Button
                size="lg"
                className="gold-btn text-white font-semibold px-10 rounded-xl text-base hover:shadow-2xl hover:shadow-amber-500/20 transition-all duration-300 group h-14"
              >
                Get Pre-Qualified — It&rsquo;s Free
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-0.5 transition-transform duration-200" />
              </Button>
            </Link>
            <Link href="/solutions/bridge-loans">
              <Button
                size="lg"
                variant="outline"
                className="border border-white/20 text-white/80 bg-transparent hover:bg-white/8 hover:border-white/40 hover:text-white rounded-xl text-base px-10 transition-all duration-300 h-14"
              >
                View Bridge Loan Details
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
