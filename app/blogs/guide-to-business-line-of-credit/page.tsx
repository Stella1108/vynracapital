// app/blogs/guide-to-business-line-of-credit/page.tsx
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowRight, Clock, Calendar, ChevronRight,
  Zap, CheckCircle2, ArrowLeft, XCircle,
  AlertTriangle, HelpCircle, DollarSign,
  FileText, BarChart3, TrendingUp,
  RefreshCw, Users, Building2, Landmark,
  ShieldAlert, Target,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = {
  title: "Guide to Business Line of Credit | Vynra Capital",
  description:
    "A strategic deep dive into business lines of credit — how they work, ideal use cases, cost structures, banks vs. fintech providers, risks, and a decision framework for capital-efficient growth.",
};

export default function BusinessLineOfCreditGuidePage() {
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
        .compare-table th:first-child { color: rgba(255,255,255,0.4); }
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
            <span className="text-white/50">Business Financing</span>
          </nav>

          {/* Category + meta */}
          <div className="flex flex-wrap items-center gap-3 mb-7">
            <Badge
              variant="outline"
              className="border-amber-500/30 bg-amber-500/10 text-amber-400 text-[10px] uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1.5"
            >
              <Landmark size={9} />
              Business Financing
            </Badge>
            <span className="flex items-center gap-1.5 text-white/35 text-xs">
              <Calendar size={11} className="text-white/25" />
              May 12, 2026
            </span>
            <span className="flex items-center gap-1.5 text-white/35 text-xs">
              <Clock size={11} className="text-white/25" />
              9 min read
            </span>
          </div>

          <h1 className="font-display text-4xl lg:text-5xl xl:text-[3.25rem] text-white leading-[1.1] mb-6 max-w-4xl">
            Guide to Business
            <span className="block text-amber-400 mt-1">Line of Credit</span>
          </h1>

          <p className="text-white/55 text-lg leading-relaxed max-w-2xl">
            Capital efficiency is the differentiator between stagnant operations and scaled growth. A business line of credit offers a sophisticated mechanism to manage liquidity without the rigidity of traditional debt.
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

            {/* ── Article ── */}
            <article className="prose-body">

              {/* Intro */}
              <p>
                In the modern financial landscape, capital efficiency is the differentiator between stagnant operations and scaled growth. For real estate investors, commercial operators, and financial institutions, the <strong>business line of credit</strong> in the USA market offers a sophisticated mechanism to manage liquidity without the rigidity of traditional debt. This guide provides a strategic deep dive into the mechanics, applications, and optimization of this revolving credit tool.
              </p>

              {/* ── 1. What is a Business Line of Credit ── */}
              <h2>1. What Is a Business Line of Credit?</h2>
              <p>
                A commercial line of credit is a <strong>revolving financing arrangement</strong> that grants a business access to a predetermined pool of capital. Unlike a standard loan where funds are disbursed in a single installment, a line of credit allows for on-demand access to cash. It is often described as a hybrid between a business credit card and a term loan — offering the liquidity of cash with the flexible reusability of a card.
              </p>

              {/* Draw-and-repay cycle */}
              <div className="my-8 rounded-2xl bg-[#111727] overflow-hidden">
                <div className="p-7">
                  <p className="text-[10px] text-amber-400/70 font-bold uppercase tracking-widest mb-6">How the Draw &amp; Repay Cycle Works</p>
                  <div className="space-y-5">
                    {[
                      {
                        icon: BarChart3,
                        label: "01 — Credit Limit",
                        desc: "The lender establishes a maximum ceiling based on the business's financial health, revenue stability, and creditworthiness.",
                      },
                      {
                        icon: DollarSign,
                        label: "02 — Draw Period",
                        desc: "The borrower can withdraw any amount up to the limit at any time — no new application required for each draw.",
                      },
                      {
                        icon: TrendingUp,
                        label: "03 — Interest Accrual",
                        desc: "Interest is only charged on the outstanding balance — the portion actually used — rather than the total credit limit.",
                      },
                      {
                        icon: RefreshCw,
                        label: "04 — Replenishment",
                        desc: "As the principal is repaid, the available credit resets automatically, allowing the borrower to reuse the funds without a new application.",
                      },
                    ].map(({ icon: Icon, label, desc }) => (
                      <div key={label} className="flex gap-5">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Icon size={16} className="text-amber-400" strokeWidth={1.8} />
                        </div>
                        <div>
                          <p className="text-amber-400 text-[10px] font-bold uppercase tracking-widest mb-1">{label}</p>
                          <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* LOC vs Term Loan */}
              <div className="my-8 rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
                <div className="bg-[#111727] px-6 py-4">
                  <p className="text-amber-400 text-[10px] font-bold uppercase tracking-widest">Business Line of Credit vs. Term Loan</p>
                </div>
                <table className="compare-table">
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th>Business Line of Credit</th>
                      <th>Term Loan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { feature: "Disbursement",  loc: "On-demand, any amount up to limit",             term: "Lump sum, one-time" },
                      { feature: "Interest",      loc: "Only on drawn balance",                         term: "On full amount from day one" },
                      { feature: "Reusability",   loc: "Revolving — replenishes as you repay",          term: "One-time — closed after repayment" },
                      { feature: "Best For",      loc: "Recurring short-term needs, working capital",   term: "One-time capital investments" },
                      { feature: "Flexibility",   loc: "Very high — draw what you need, when you need", term: "Low — fixed disbursement & schedule" },
                    ].map(({ feature, loc, term }) => (
                      <tr key={feature}>
                        <td>{feature}</td>
                        <td>{loc}</td>
                        <td>{term}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* ── 2. Why Use It ── */}
              <h2>2. Why Use a Business Line of Credit?</h2>
              <p>
                Understanding how a business line of credit works involves identifying the strategic scenarios where it outperforms other financing structures.
              </p>

              <div className="my-6 space-y-4">
                {[
                  {
                    icon: BarChart3,
                    title: "Working Capital Management",
                    desc: "For commercial businesses, cash flow is rarely linear. A line of credit serves as a buffer to manage the working capital cycle — bridging the gap between accounts payable and accounts receivable — ensuring operational momentum even when client payments are delayed.",
                  },
                  {
                    icon: Building2,
                    title: "Real Estate & Project Cash Flow Gaps",
                    desc: "A real estate line of credit is essential for developers and investors. It provides liquidity for unexpected repair costs during renovation, materials and labor before a construction draw, and quick-close opportunities where traditional mortgage financing would be too slow.",
                  },
                  {
                    icon: TrendingUp,
                    title: "Inventory & Operational Efficiency",
                    desc: "Businesses can capitalize on volume discounts for inventory or manage seasonal spikes in operational costs. Using flexible credit instead of depleting cash reserves maintains a stronger liquidity position for unforeseen emergencies.",
                  },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-4 p-5 rounded-2xl border border-slate-100 bg-white hover:border-amber-200 hover:shadow-sm transition-all duration-200">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center flex-shrink-0">
                      <Icon size={16} className="text-amber-600" strokeWidth={1.8} />
                    </div>
                    <div>
                      <p className="font-bold text-[#111727] text-sm mb-1">{title}</p>
                      <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* ── 3. Who Should Consider It ── */}
              <h2>3. Who Should Consider It?</h2>
              <p>
                A business line of credit is most effective for businesses with a track record of consistent revenue. Here are the ideal borrower profiles and key suitability considerations.
              </p>

              <div className="my-6 grid sm:grid-cols-3 gap-4">
                {[
                  {
                    icon: Building2,
                    title: "Real Estate Investors",
                    desc: "Those maintaining \"dry powder\" for rapid acquisition or to cover carrying costs across a portfolio.",
                  },
                  {
                    icon: TrendingUp,
                    title: "Commercial Operators",
                    desc: "Businesses with high overhead but cyclical revenue — retail, hospitality, or manufacturing.",
                  },
                  {
                    icon: Users,
                    title: "Service-Based SMBs",
                    desc: "Firms relying on human capital that need payroll stability despite fluctuating billing cycles.",
                  },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="rounded-2xl border border-slate-100 bg-white p-5 hover:border-amber-200 hover:shadow-sm transition-all duration-200">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center mb-4">
                      <Icon size={16} className="text-amber-600" strokeWidth={1.8} />
                    </div>
                    <p className="font-bold text-[#111727] text-sm mb-2">{title}</p>
                    <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>

              <div className="my-6 rounded-2xl bg-amber-50 border border-amber-100 p-6">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Target size={14} className="text-amber-600" />
                  </div>
                  <div>
                    <p className="text-[#111727] font-bold text-sm mb-1">Risk vs. Suitability</p>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      A line of credit requires financial discipline. Lenders evaluate the <strong>Debt Service Coverage Ratio (DSCR)</strong> and profitability trends to determine if a borrower can handle revolving debt. It is most suitable for businesses with consistent revenue — not pre-revenue startups.
                    </p>
                  </div>
                </div>
              </div>

              {/* ── 4. When Is the Right Time ── */}
              <h2>4. When Is the Right Time to Use It?</h2>
              <p>
                Timing the market and internal growth phases is critical for ROI-driven capital deployment.
              </p>

              <div className="my-6 space-y-4">
                {[
                  {
                    label: "Growth & Scaling Phases",
                    desc: "During expansion, businesses often face \"growth pains\" — costs like hiring or marketing that precede new revenue. A line of credit provides the necessary bridge to reach the next tier of profitability.",
                  },
                  {
                    label: "Seasonal & Cyclical Dips",
                    desc: "For businesses with high seasonality, a line of credit acts as off-season working capital, allowing the business to maintain staff and inventory levels during slower months.",
                  },
                  {
                    label: "Bridge Financing & Market Timing",
                    desc: "In the real estate and commercial sectors, the ability to move fast is a competitive advantage. A line of credit allows a business to seize a time-sensitive opportunity — such as an equipment auction or a distressed property sale — without waiting for a weeks-long loan approval process.",
                  },
                ].map(({ label, desc }) => (
                  <div key={label} className="flex items-start gap-4 p-5 rounded-2xl border border-slate-100 bg-white hover:border-amber-200 hover:shadow-sm transition-all duration-200">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-[#111727] text-sm mb-1">{label}</p>
                      <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* ── 5. Banks vs. Fintech ── */}
              <h2>5. Banks vs. Fintech Providers</h2>

              <div className="my-6 grid sm:grid-cols-2 gap-5">
                <div className="rounded-2xl border border-slate-100 bg-white overflow-hidden hover:border-amber-200 transition-colors duration-200">
                  <div className="bg-[#111727] px-6 py-4">
                    <p className="text-amber-400 text-[10px] font-bold uppercase tracking-widest">Traditional Banks</p>
                  </div>
                  <div className="p-5 space-y-3">
                    <p className="text-slate-500 text-sm leading-relaxed">
                      Offer the <strong>lowest interest rates</strong> and highest limits but have the most stringent requirements and slowest approval times.
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={13} className="text-emerald-500 flex-shrink-0" />
                        <span className="text-slate-500 text-xs">Lowest interest rates</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={13} className="text-emerald-500 flex-shrink-0" />
                        <span className="text-slate-500 text-xs">Highest credit limits</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <XCircle size={13} className="text-red-400 flex-shrink-0" />
                        <span className="text-slate-500 text-xs">1–2 week approval time</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <XCircle size={13} className="text-red-400 flex-shrink-0" />
                        <span className="text-slate-500 text-xs">Strict eligibility requirements</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-100 bg-white overflow-hidden hover:border-amber-200 transition-colors duration-200">
                  <div className="bg-amber-600 px-6 py-4">
                    <p className="text-white text-[10px] font-bold uppercase tracking-widest">Online / Fintech Lenders</p>
                  </div>
                  <div className="p-5 space-y-3">
                    <p className="text-slate-500 text-sm leading-relaxed">
                      Prioritize <strong>speed and accessibility</strong>. Often approve within 24–72 hours and may accept lower credit scores (500–600 range).
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={13} className="text-emerald-500 flex-shrink-0" />
                        <span className="text-slate-500 text-xs">Approval in 24–72 hours</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={13} className="text-emerald-500 flex-shrink-0" />
                        <span className="text-slate-500 text-xs">Accepts credit scores 500–600+</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <XCircle size={13} className="text-red-400 flex-shrink-0" />
                        <span className="text-slate-500 text-xs">Higher interest rates</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <XCircle size={13} className="text-red-400 flex-shrink-0" />
                        <span className="text-slate-500 text-xs">Lower credit limits typically</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Application Process */}
              <div className="my-8 rounded-2xl bg-[#111727] overflow-hidden">
                <div className="p-7">
                  <p className="text-[10px] text-amber-400/70 font-bold uppercase tracking-widest mb-6">The Application Process</p>
                  <div className="space-y-5">
                    {[
                      {
                        step: "01",
                        icon: Target,
                        title: "Preparation",
                        desc: "Audit your personal and business credit scores. Know your numbers before approaching any lender.",
                      },
                      {
                        step: "02",
                        icon: FileText,
                        title: "Documentation",
                        desc: "Gather at least 3–6 months of bank statements, tax returns, and financial statements (P&L and Balance Sheet).",
                      },
                      {
                        step: "03",
                        icon: Zap,
                        title: "Submission",
                        desc: "Apply through a lender's portal. Some fintechs connect directly to your accounting software for real-time underwriting.",
                      },
                    ].map(({ step, icon: Icon, title, desc }) => (
                      <div key={step} className="flex gap-5">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Icon size={16} className="text-amber-400" strokeWidth={1.8} />
                        </div>
                        <div>
                          <p className="text-amber-400 text-[10px] font-bold uppercase tracking-widest mb-0.5">{step} — {title}</p>
                          <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Key Evaluation Criteria */}
                <div className="border-t border-white/10 px-7 py-5">
                  <p className="text-[10px] text-amber-400/60 font-bold uppercase tracking-widest mb-4">Key Evaluation Criteria</p>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {[
                      { label: "Credit Score",    value: "600+ personal" },
                      { label: "Annual Revenue",  value: "$100K minimum" },
                      { label: "Time in Business", value: "6 mo (fintech) / 2 yr (bank)" },
                    ].map(({ label, value }) => (
                      <div key={label} className="bg-white/5 rounded-xl p-4 border border-white/10 text-center">
                        <p className="text-white font-bold text-sm mb-1">{value}</p>
                        <p className="text-white/30 text-[10px] uppercase tracking-widest font-medium">{label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── Cost & Structure ── */}
              <h2>Cost &amp; Structure Breakdown</h2>
              <p>
                Navigating the cost of a line of credit requires looking beyond the headline interest rate. There are several layers to evaluate:
              </p>

              <div className="my-6 rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
                <div className="bg-slate-50 border-b border-slate-100 px-6 py-4">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Common Fee Structures to Watch</p>
                </div>
                <div className="divide-y divide-slate-100">
                  {[
                    {
                      fee: "Interest Rate",
                      detail: "Often variable, tied to the prime rate. This is the core cost on your drawn balance.",
                      watch: "Rate resets can increase payments unexpectedly.",
                    },
                    {
                      fee: "Draw Fee",
                      detail: "A percentage of each draw amount, charged by some lenders in addition to interest.",
                      watch: "Significantly raises effective APR on small draws.",
                    },
                    {
                      fee: "Origination / Setup Fee",
                      detail: "A one-time fee to open the line, typically 0.5%–3% of the limit.",
                      watch: "Higher on fintech products.",
                    },
                    {
                      fee: "Maintenance / Annual Fee",
                      detail: "A recurring charge to keep the line active, regardless of use.",
                      watch: "Adds cost even when you don't draw.",
                    },
                    {
                      fee: "Inactivity Fee",
                      detail: "Charged if the line is not used for a specific period.",
                      watch: "Penalizes conservative borrowers.",
                    },
                  ].map(({ fee, detail, watch }) => (
                    <div key={fee} className="grid grid-cols-[140px_1fr_1fr] gap-4 px-6 py-4 hover:bg-slate-50/60 transition-colors duration-150">
                      <p className="font-semibold text-[#111727] text-sm">{fee}</p>
                      <p className="text-slate-500 text-sm leading-relaxed">{detail}</p>
                      <div className="flex items-start gap-2">
                        <AlertTriangle size={12} className="text-amber-400 mt-0.5 flex-shrink-0" />
                        <p className="text-amber-700 text-xs leading-relaxed">{watch}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── Benefits vs Risks ── */}
              <h2>Benefits vs. Risks</h2>

              <div className="my-6 grid sm:grid-cols-2 gap-6">
                {/* Benefits */}
                <div className="rounded-2xl bg-amber-50 border border-amber-100 p-6">
                  <p className="text-[10px] text-amber-600 font-bold uppercase tracking-widest mb-4">Strategic Advantages</p>
                  <div className="space-y-4">
                    {[
                      {
                        title: "Liquidity Control",
                        desc: "A financial safety net that stays idle until needed — zero cost when unused (beyond maintenance fees).",
                      },
                      {
                        title: "Cost Efficiency",
                        desc: "Often more economical than a merchant cash advance or high-interest business credit card.",
                      },
                      {
                        title: "Credit Building",
                        desc: "Responsible use and repayment builds a business credit profile, leading to better terms on future financing.",
                      },
                    ].map(({ title, desc }) => (
                      <div key={title} className="flex items-start gap-3">
                        <CheckCircle2 size={14} className="text-amber-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-bold text-[#111727] text-sm mb-0.5">{title}</p>
                          <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Risks */}
                <div className="rounded-2xl bg-red-50 border border-red-100 p-6">
                  <p className="text-[10px] text-red-600 font-bold uppercase tracking-widest mb-4">Operational Risks</p>
                  <div className="space-y-4">
                    {[
                      {
                        title: "Over-Leveraging",
                        desc: "The ease of access can lead to a cycle of borrowing and making only minimum payments.",
                      },
                      {
                        title: "Revocability",
                        desc: "Lenders can freeze or lower a credit limit if your business's financial health declines or the economy shifts.",
                      },
                      {
                        title: "Collateral Requirements",
                        desc: "Secured lines may require a blanket lien on business assets or a personal guarantee, putting personal property at risk.",
                      },
                    ].map(({ title, desc }) => (
                      <div key={title} className="flex items-start gap-3">
                        <ShieldAlert size={14} className="text-red-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-bold text-red-800 text-sm mb-0.5">{title}</p>
                          <p className="text-red-700/70 text-xs leading-relaxed">{desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── Common Mistakes ── */}
              <h2>Common Mistakes to Avoid</h2>

              <div className="my-6 space-y-4">
                {[
                  {
                    title: "Using for Long-Term Investments",
                    desc: "A line of credit is designed for short-term needs (6–24 month repayment). Using it for a 10-year asset like a building can create a dangerous cash flow mismatch.",
                  },
                  {
                    title: "Ignoring the Fee Structure",
                    desc: "Maintenance and draw fees can significantly increase the effective APR. Always calculate the total cost of capital before drawing.",
                  },
                  {
                    title: "Mismanaging the Draw Cycle",
                    desc: "Drawing funds for \"wants\" instead of \"needs\" can deplete your buffer before a genuine emergency occurs, leaving you without liquidity when it matters most.",
                  },
                ].map(({ title, desc }) => (
                  <div key={title} className="flex items-start gap-4 p-5 rounded-2xl border border-red-100 bg-red-50/40 hover:border-red-200 transition-colors duration-200">
                    <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <XCircle size={14} className="text-red-500" />
                    </div>
                    <div>
                      <p className="font-bold text-red-800 text-sm mb-1">{title}</p>
                      <p className="text-red-700/70 text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* ── Decision Framework ── */}
              <h2>Decision Framework: Is It the Right Fit?</h2>
              <p>
                To evaluate if a commercial line of credit is your best move, apply the following four-question rubric:
              </p>

              <div className="my-8 rounded-2xl bg-[#111727] overflow-hidden">
                <div className="p-7">
                  <p className="text-[10px] text-amber-400/70 font-bold uppercase tracking-widest mb-6">4-Question Decision Rubric</p>
                  <div className="space-y-5">
                    {[
                      {
                        q: "Is the need recurring or one-time?",
                        a: "Recurring → Line of Credit.  One-time → Term Loan.",
                        icon: RefreshCw,
                      },
                      {
                        q: "Does the investment have a clear ROI window under 24 months?",
                        a: "Yes → Line of credit aligns well with the short repayment cycle. No → Consider longer-term financing.",
                        icon: Target,
                      },
                      {
                        q: "Can the business maintain payments during a revenue dip?",
                        a: "If not, the revolving nature of a LOC can accelerate financial distress. Evaluate your DSCR carefully.",
                        icon: BarChart3,
                      },
                      {
                        q: "Does the borrower have sufficient collateral or a personal guarantee?",
                        a: "For lenders: secured lines carry lower risk and better rates. For borrowers: ensure you are comfortable with the lien.",
                        icon: ShieldAlert,
                      },
                    ].map(({ q, a, icon: Icon }) => (
                      <div key={q} className="flex gap-5">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Icon size={16} className="text-amber-400" strokeWidth={1.8} />
                        </div>
                        <div>
                          <p className="text-white font-semibold text-sm mb-1">{q}</p>
                          <p className="text-white/45 text-sm leading-relaxed">{a}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Conclusion */}
              <div className="my-8 rounded-2xl border border-amber-100 bg-amber-50 p-7">
                <div className="w-8 h-0.5 bg-amber-500 mb-5 rounded-full" />
                <p className="font-display text-xl text-[#111727] leading-snug mb-3">
                  A Business Line of Credit Is a Strategic Asset
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  When used with precision, it provides the agility required to navigate market volatility and the capital efficiency to maximize project returns. For the financially literate professional, it remains one of the most powerful tools in the corporate treasury — not just a loan, but a dynamic financial instrument that grows with your business.
                </p>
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
                    { label: "Category",  value: "Business Financing" },
                    { label: "Published", value: "May 12, 2026" },
                    { label: "Read Time", value: "9 min read" },
                    { label: "Author",    value: "Vynra Capital Advisory Team" },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between items-start gap-3">
                      <span className="text-slate-400 text-xs">{label}</span>
                      <span className="text-[#111727] font-semibold text-xs text-right">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* At a Glance */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-4">At a Glance</p>
                <div className="space-y-3">
                  {[
                    { label: "Structure",       value: "Revolving credit" },
                    { label: "Interest",        value: "On drawn balance only" },
                    { label: "Min. Credit",     value: "600+ (bank) / 500+ (fintech)" },
                    { label: "Min. Revenue",    value: "$100K annual" },
                    { label: "Time in Biz",     value: "6 mo – 2 years" },
                    { label: "Approval Speed",  value: "24 hrs – 2 weeks" },
                    { label: "Repayment",       value: "6–24 months typical" },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
                      <span className="text-slate-400 text-xs">{label}</span>
                      <span className="text-[#111727] font-semibold text-xs text-right">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Takeaways */}
              <div className="rounded-2xl border border-amber-100 bg-amber-50 p-6">
                <p className="text-[10px] text-amber-600 font-bold uppercase tracking-widest mb-4">Key Takeaways</p>
                <ul className="space-y-3">
                  {[
                    "Revolving — replenishes as you repay",
                    "Interest only on the drawn balance",
                    "Best for recurring, short-term needs",
                    "Fintechs are faster; banks are cheaper",
                    "Watch for draw fees & maintenance fees",
                    "Don't use it for long-term investments",
                    "Secured lines may require a blanket lien",
                    "Builds business credit when used responsibly",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2.5">
                      <CheckCircle2 size={13} className="text-amber-500 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-600 text-xs leading-relaxed">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Decision Quick Ref */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-4">LOC vs. Term Loan — Quick Pick</p>
                <div className="space-y-3">
                  {[
                    { scenario: "Recurring cash need",        pick: "Line of Credit" },
                    { scenario: "One-time capital purchase",  pick: "Term Loan" },
                    { scenario: "Seasonal working capital",   pick: "Line of Credit" },
                    { scenario: "Equipment purchase",         pick: "Term Loan" },
                    { scenario: "Opportunity / quick-close",  pick: "Line of Credit" },
                  ].map(({ scenario, pick }) => (
                    <div key={scenario} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
                      <span className="text-slate-500 text-xs leading-relaxed">{scenario}</span>
                      <Badge
                        variant="outline"
                        className={`text-[9px] uppercase tracking-wide font-bold rounded-full px-2 py-0.5 flex-shrink-0 ${
                          pick === "Line of Credit"
                            ? "border-amber-200 text-amber-700 bg-amber-50"
                            : "border-slate-200 text-slate-500 bg-slate-50"
                        }`}
                      >
                        {pick}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="rounded-2xl bg-[#111727] p-6 relative overflow-hidden">
                <div className="absolute inset-0 dot-pattern opacity-[0.04]" />
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
                <div className="relative z-10">
                  <p className="text-white font-bold text-sm mb-2 leading-snug">
                    Ready to Explore a Business Line of Credit?
                  </p>
                  <p className="text-white/40 text-xs leading-relaxed mb-5">
                    Our advisors will match you with the right revolving credit solution based on your revenue, credit profile, and growth goals.
                  </p>
                  <Link href="/funding">
                    <Button size="sm" className="w-full gold-btn text-white rounded-xl font-semibold text-xs group">
                      Apply Now — No Obligation
                      <ArrowRight size={12} className="ml-1.5 group-hover:translate-x-0.5 transition-transform duration-200" />
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Browse */}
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
            Flexible Capital, On Demand
          </Badge>

          <h2 className="font-display text-4xl lg:text-5xl text-white leading-[1.1] mb-5">
            Access Capital When You
            <span className="block text-amber-400 mt-1">Need It — Not When You Can Get It.</span>
          </h2>

          <p className="text-white/45 text-base leading-relaxed mb-10 max-w-lg mx-auto">
            Our team will evaluate your business profile and connect you with the right revolving credit facility — banks, credit unions, or fintech — tailored to your revenue cycle and growth plans.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/funding">
              <Button
                size="lg"
                className="gold-btn text-white font-semibold px-10 rounded-xl text-base hover:shadow-2xl hover:shadow-amber-500/20 transition-all duration-300 group h-14"
              >
                Get Pre-Qualified — Free
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-0.5 transition-transform duration-200" />
              </Button>
            </Link>
            <Link href="/solutions">
              <Button
                size="lg"
                variant="outline"
                className="border border-white/20 text-white/80 bg-transparent hover:bg-white/8 hover:border-white/40 hover:text-white rounded-xl text-base px-10 transition-all duration-300 h-14"
              >
                Explore All Solutions
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
