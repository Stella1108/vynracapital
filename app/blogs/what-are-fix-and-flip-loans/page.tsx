// app/blogs/what-are-fix-and-flip-loans/page.tsx
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowRight, Clock, Calendar, ChevronRight,
  Zap, CheckCircle2, ArrowLeft, XCircle,
  AlertTriangle, HelpCircle, DollarSign,
  FileText, BarChart3, TrendingUp,
  RefreshCw, Users, Building2, Hammer,
  Target, ShieldAlert, Home,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = {
  title: "What Are Fix and Flip Loans? | Vynra Capital",
  description:
    "A complete guide to fix and flip loans — how they work, types, eligibility, step-by-step process, required documents, ROI tips, common mistakes, and real-world scenarios for real estate investors in 2026.",
};

export default function FixAndFlipLoansGuidePage() {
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
            <span className="text-white/50">Real Estate Investing</span>
          </nav>

          {/* Category + meta */}
          <div className="flex flex-wrap items-center gap-3 mb-7">
            <Badge
              variant="outline"
              className="border-amber-500/30 bg-amber-500/10 text-amber-400 text-[10px] uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1.5"
            >
              <Hammer size={9} />
              Real Estate Investing
            </Badge>
            <span className="flex items-center gap-1.5 text-white/35 text-xs">
              <Calendar size={11} className="text-white/25" />
              May 12, 2026
            </span>
            <span className="flex items-center gap-1.5 text-white/35 text-xs">
              <Clock size={11} className="text-white/25" />
              10 min read
            </span>
          </div>

          <h1 className="font-display text-4xl lg:text-5xl xl:text-[3.25rem] text-white leading-[1.1] mb-6 max-w-4xl">
            What Are Fix and Flip Loans?
            <span className="block text-amber-400 mt-1">A Complete Investor Guide for 2026</span>
          </h1>

          <p className="text-white/55 text-lg leading-relaxed max-w-2xl">
            With over 78,000 homes flipped in a single quarter, the difference between profit and loss often comes down to one thing: the right fix and flip financing. Here is everything you need to know before your first draw.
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
                Real estate investing is evolving rapidly. In 2026, fix-and-flip activity is expected to rise as interest rates stabilize and property inventory becomes more available. Recent data shows that over <strong>78,000 homes were flipped in a single quarter</strong>, representing roughly 7% of all home sales. However, with tighter profit margins and higher carrying costs, the difference between a successful project and a financial failure often comes down to one thing: fix and flip financing.
              </p>
              <p>
                If you are looking to enter the world of house flipping, understanding how to get a fix and flip loan is your first step toward success.
              </p>

              {/* Market Stats Strip */}
              <div className="my-8 rounded-2xl bg-[#111727] overflow-hidden">
                <div className="p-6">
                  <p className="text-[10px] text-amber-400/70 font-bold uppercase tracking-widest mb-5">2026 Fix &amp; Flip Market Snapshot</p>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { value: "78,000+", label: "Homes flipped per quarter" },
                      { value: "~7%",     label: "Of all home sales" },
                      { value: "$66K",    label: "Avg. gross profit per flip" },
                    ].map(({ value, label }) => (
                      <div key={label} className="bg-white/5 rounded-xl p-4 border border-white/10 text-center">
                        <p className="text-amber-400 font-bold text-xl mb-1">{value}</p>
                        <p className="text-white/35 text-[10px] uppercase tracking-widest font-medium leading-relaxed">{label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── What is a Fix and Flip Loan ── */}
              <h2>What Is a Fix and Flip Loan?</h2>
              <p>
                A fix and flip loan is a <strong>short-term, asset-based financing solution</strong> designed specifically for real estate investors. Unlike a traditional home loan meant for long-term residency, these loans provide the capital needed to purchase a distressed or undervalued property, renovate it, and sell it for a profit within a short timeframe.
              </p>
              <p>
                Lenders focus more on the potential value of the property — known as the <strong>After-Repair Value (ARV)</strong> — rather than just the borrower's personal income. This makes them the primary tool for hard money house flipping, allowing investors to secure properties that would not qualify for standard bank financing due to their poor condition.
              </p>

              {/* ARV callout */}
              <div className="my-6 rounded-2xl bg-amber-50 border border-amber-100 p-6">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Zap size={14} className="text-amber-600" />
                  </div>
                  <div>
                    <p className="text-[#111727] font-bold text-sm mb-1">What Is ARV?</p>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      <strong>After-Repair Value (ARV)</strong> is the estimated market value of the property after all planned renovations are completed. It is the single most important metric in fix and flip underwriting — lenders base their loan amounts on a percentage of the ARV, not the current distressed value.
                    </p>
                  </div>
                </div>
              </div>

              {/* ── How They Work ── */}
              <h2>How Fix and Flip Loans Work</h2>
              <p>
                These loans function as <strong>bridge financing</strong>. They bridge the gap between the initial purchase and the final sale or long-term refinance. Typically, the lender provides a portion of the purchase price and, in many cases, 100% of the renovation costs — released in "draws" as specific project milestones are met.
              </p>

              {/* Comparison Table */}
              <div className="my-8 rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
                <table className="compare-table">
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th>Fix and Flip Loan</th>
                      <th>Traditional Mortgage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { feature: "Loan Term",          flip: "6 to 18 months",              trad: "15 to 30 years" },
                      { feature: "Approval Speed",     flip: "7 to 10 days",                trad: "30 to 60 days" },
                      { feature: "Focus",              flip: "Property value & ARV",         trad: "Borrower income & credit" },
                      { feature: "Property Condition", flip: "Can be distressed / uninhabitable", trad: "Must be move-in ready" },
                      { feature: "Payment Structure",  flip: "Often interest-only",          trad: "Principal + interest" },
                    ].map(({ feature, flip, trad }) => (
                      <tr key={feature}>
                        <td>{feature}</td>
                        <td>{flip}</td>
                        <td>{trad}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* ── Key Features ── */}
              <h2>Key Features of Fix and Flip Financing</h2>
              <p>
                To navigate fix and flip loan requirements, you must understand the metrics lenders use to evaluate your deal:
              </p>

              <div className="my-6 space-y-3">
                {[
                  {
                    label: "Short-Term Duration",
                    value: "6 – 18 months",
                    desc: "Aligns with the typical 5-to-6-month project lifecycle. Longer terms are available for complex renovations.",
                  },
                  {
                    label: "Interest Rates",
                    value: "8% – 12%",
                    desc: "Reflects higher risk and shorter duration compared to standard loans. Rates improve with borrower experience.",
                  },
                  {
                    label: "Loan-to-Value (LTV)",
                    value: "Up to 80% LTV",
                    desc: "The ratio of the loan amount to the appraised value of the property — the primary underwriting metric.",
                  },
                  {
                    label: "Loan-to-Cost (LTC)",
                    value: "Up to 90% LTC",
                    desc: "Determines how much the lender will fund relative to the total project cost, including purchase price and rehab budget.",
                  },
                  {
                    label: "Interest-Only Payments",
                    value: "During renovation",
                    desc: "Most investors only pay interest during the renovation phase, preserving cash flow until the property is sold.",
                  },
                ].map(({ label, value, desc }) => (
                  <div key={label} className="flex items-start gap-4 p-5 rounded-2xl border border-slate-100 bg-white hover:border-amber-200 hover:shadow-sm transition-all duration-200">
                    <div className="flex-shrink-0 text-right min-w-[80px]">
                      <span className="inline-block bg-amber-50 border border-amber-100 text-amber-700 font-bold text-xs rounded-lg px-2 py-1 leading-tight">{value}</span>
                    </div>
                    <div>
                      <p className="font-bold text-[#111727] text-sm mb-1">{label}</p>
                      <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* ── Types of Loans ── */}
              <h2>Common Types of Fix and Flip Loans</h2>
              <p>
                In 2026, investors have several funding options depending on their experience and the project's needs.
              </p>

              <div className="my-6 space-y-4">
                {[
                  {
                    icon: Hammer,
                    num: "01",
                    title: "Hard Money Loans",
                    desc: "The most common house flipping loans. Asset-based, meaning the property itself serves as the primary collateral. Offers the fastest closing times — often within 7 to 10 days — which is crucial in competitive markets.",
                    tag: "Most Common",
                  },
                  {
                    icon: RefreshCw,
                    num: "02",
                    title: "Bridge Loans",
                    desc: "Similar to hard money, bridge loans provide short-term capital (6–18 months) to help an investor acquire a property quickly while securing long-term financing or completing a sale.",
                    tag: "Fast Closing",
                  },
                  {
                    icon: BarChart3,
                    num: "03",
                    title: "Lines of Credit",
                    desc: "Experienced investors often use a revolving line of credit, allowing them to fund multiple projects simultaneously without applying for a new loan every time they find a deal.",
                    tag: "Multi-Project",
                  },
                  {
                    icon: Home,
                    num: "04",
                    title: "Equity-Based Options",
                    desc: "If you already own real estate, you can use a cash-out refinance or a HELOC to fund a new flip. These often have lower interest rates but put your existing assets at risk as collateral.",
                    tag: "Lower Rate",
                  },
                ].map(({ icon: Icon, num, title, desc, tag }) => (
                  <div key={num} className="flex items-start gap-4 p-5 rounded-2xl border border-slate-100 bg-white hover:border-amber-200 hover:shadow-sm transition-all duration-200">
                    <div className="flex-shrink-0 flex flex-col items-center gap-2">
                      <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center">
                        <Icon size={16} className="text-amber-600" strokeWidth={1.8} />
                      </div>
                      <span className="text-[10px] font-bold text-amber-500">{num}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <p className="font-bold text-[#111727] text-sm">{title}</p>
                        <Badge variant="outline" className="border-amber-200 text-amber-700 bg-amber-50 text-[9px] uppercase tracking-wide font-bold rounded-full px-2 py-0.5">{tag}</Badge>
                      </div>
                      <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* ── Eligibility ── */}
              <h2>Eligibility: Who Can Apply?</h2>
              <p>
                While requirements vary by lender, most evaluate three main factors — plus the strength of your exit strategy.
              </p>

              <div className="my-6 grid sm:grid-cols-2 gap-4">
                {[
                  {
                    icon: TrendingUp,
                    title: "Experience Level",
                    desc: "Many lenders use a tiered structure. First-time flippers might get 85% LTC, while experienced investors (5+ flips) can access up to 95%.",
                  },
                  {
                    icon: DollarSign,
                    title: "Liquidity",
                    desc: "Demonstrate enough capital to cover down payments, carrying costs (interest, insurance, taxes), and potential budget overruns.",
                  },
                  {
                    icon: BarChart3,
                    title: "Creditworthiness",
                    desc: "While asset-based, some lenders still require a solid credit profile — typically 620+ — to ensure you can manage the debt.",
                  },
                  {
                    icon: Target,
                    title: "Solid Exit Strategy",
                    desc: "You must prove to the lender how you intend to repay — usually through a retail sale or a refinance into a long-term rental loan.",
                  },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="rounded-2xl border border-slate-100 bg-white p-5 hover:border-amber-200 hover:shadow-sm transition-all duration-200">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center mb-3">
                      <Icon size={16} className="text-amber-600" strokeWidth={1.8} />
                    </div>
                    <p className="font-bold text-[#111727] text-sm mb-1">{title}</p>
                    <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>

              {/* Experience Tier Callout */}
              <div className="my-6 rounded-2xl bg-[#111727] overflow-hidden">
                <div className="p-6">
                  <p className="text-[10px] text-amber-400/70 font-bold uppercase tracking-widest mb-5">Experience-Based Lending Tiers</p>
                  <div className="space-y-3">
                    {[
                      { tier: "First-Time Flipper",       flips: "0 flips",      ltc: "Up to 85% LTC",  detail: "Higher down payment, closer oversight" },
                      { tier: "Intermediate Investor",    flips: "1–4 flips",    ltc: "Up to 90% LTC",  detail: "Standard terms, faster approvals" },
                      { tier: "Experienced Investor",     flips: "5–10 flips",   ltc: "Up to 92% LTC",  detail: "Preferred rates, flexible draws" },
                      { tier: "Professional / Serial",    flips: "10+ flips",    ltc: "Up to 95% LTC",  detail: "Best rates, minimal oversight" },
                    ].map(({ tier, flips, ltc, detail }) => (
                      <div key={tier} className="grid grid-cols-[1fr_90px_100px] gap-4 items-center py-3 border-b border-white/10 last:border-0">
                        <div>
                          <p className="text-white font-semibold text-sm">{tier}</p>
                          <p className="text-white/35 text-xs mt-0.5">{detail}</p>
                        </div>
                        <p className="text-white/50 text-xs text-center">{flips}</p>
                        <div className="text-right">
                          <span className="inline-block bg-amber-500/15 border border-amber-500/25 text-amber-400 font-bold text-xs rounded-lg px-2.5 py-1">{ltc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── Step-by-Step Process ── */}
              <h2>Step-by-Step Process to Get a Fix and Flip Loan</h2>
              <p>
                Getting funded is a structured process. Following these steps will significantly increase your chances of approval and a smooth close.
              </p>

              <div className="my-8 rounded-2xl bg-[#111727] overflow-hidden">
                <div className="p-7">
                  <p className="text-[10px] text-amber-400/70 font-bold uppercase tracking-widest mb-6">5-Step Funding Process</p>
                  <div className="space-y-6">
                    {[
                      {
                        step: "01",
                        icon: Home,
                        title: "Find a Viable Property",
                        desc: "Look for undervalued homes with high appreciation potential. Use Comparable Sales (Comps) to estimate the ARV — what the house will be worth after it is fixed up.",
                      },
                      {
                        step: "02",
                        icon: FileText,
                        title: "Create a Detailed Rehab Budget",
                        desc: "Work with licensed contractors to get firm estimates. Always include a 10%–20% contingency fund for unexpected repairs — underestimating costs is the #1 investor mistake.",
                      },
                      {
                        step: "03",
                        icon: Target,
                        title: "Choose the Right Lender",
                        desc: "Match your project to the lender's specialty. For a \"heavy lift\" (major structural work), you need a lender who offers structured draw schedules for renovation costs.",
                      },
                      {
                        step: "04",
                        icon: Zap,
                        title: "Submit Application & Documents",
                        desc: "Prepare a clear scope of work and rehab budget. The lender will perform due diligence, including an appraisal focused on the ARV — not the current distressed value.",
                      },
                      {
                        step: "05",
                        icon: DollarSign,
                        title: "Close and Start Renovations",
                        desc: "Once approved, you receive the acquisition funds. Renovation funds are held in escrow and released as you complete specific stages of work (draw schedule).",
                      },
                    ].map(({ step, icon: Icon, title, desc }) => (
                      <div key={step} className="flex gap-5">
                        <div className="flex flex-col items-center">
                          <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/20 flex items-center justify-center flex-shrink-0">
                            <Icon size={16} className="text-amber-400" strokeWidth={1.8} />
                          </div>
                          <div className="w-px flex-1 bg-white/10 mt-2" />
                        </div>
                        <div className="pb-4">
                          <p className="text-amber-400 text-[10px] font-bold uppercase tracking-widest mb-0.5">Step {step} — {title}</p>
                          <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Documents Checklist */}
              <div className="my-6 rounded-2xl border border-slate-100 bg-slate-50/60 p-6">
                <div className="flex items-center gap-2.5 mb-4">
                  <FileText size={15} className="text-amber-500" />
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Required Documents Checklist</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-2">
                  {[
                    { doc: "Purchase Contract",       note: "Signed agreement for the property" },
                    { doc: "Detailed Scope of Work",  note: "Line-item breakdown of all planned repairs" },
                    { doc: "Contractor Estimates",    note: "Quotes from licensed & insured professionals" },
                    { doc: "Proof of Funds",          note: "Bank statements showing down payment capital" },
                    { doc: "Experience Ledger",       note: "List of previously completed flips (if any)" },
                    { doc: "Entity Documents",        note: "LLC operating agreement & EIN (if applicable)" },
                  ].map(({ doc, note }) => (
                    <div key={doc} className="flex items-start gap-2.5">
                      <CheckCircle2 size={13} className="text-amber-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-[#111727] font-semibold text-sm">{doc}</p>
                        <p className="text-slate-400 text-xs leading-relaxed">{note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── Tips to Maximize ROI ── */}
              <h2>Tips to Maximize ROI on Your Flip</h2>
              <p>
                With average gross profits around $66,000 per flip, every dollar counts. Use these strategies to protect your margins:
              </p>

              <div className="my-6 space-y-4">
                {[
                  {
                    title: "Follow the 70% Rule",
                    desc: "Do not pay more than 70% of the ARV minus the cost of repairs. This single rule protects your margin even if the market softens slightly before you sell.",
                  },
                  {
                    title: "Manage Your Carrying Costs",
                    desc: "Every week the property sits empty, you pay for interest, taxes, and utilities. Speed is your best friend — every delay is a direct hit to your profit.",
                  },
                  {
                    title: "Focus on High-Value Repairs",
                    desc: "Do not overspend on finishes that don't increase the appraisal value. Stick to conservative, high-demand designs — kitchens, bathrooms, and curb appeal.",
                  },
                  {
                    title: "Plan for Multiple Exits",
                    desc: "If the market shifts and you can't sell, be prepared to rent the property and refinance into a long-term DSCR loan. Always have a Plan B.",
                  },
                ].map(({ title, desc }) => (
                  <div key={title} className="flex items-start gap-4 p-5 rounded-2xl border border-amber-100 bg-amber-50/30 hover:border-amber-200 hover:bg-amber-50/60 transition-all duration-200">
                    <CheckCircle2 size={16} className="text-amber-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-[#111727] text-sm mb-1">{title}</p>
                      <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* 70% Rule Visual */}
              <div className="my-6 rounded-2xl bg-[#111727] overflow-hidden">
                <div className="px-7 py-5">
                  <p className="text-[10px] text-amber-400/60 font-bold uppercase tracking-widest mb-4">The 70% Rule — Live Example</p>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "ARV",         value: "$275,000" },
                      { label: "× 70%",       value: "$192,500" },
                      { label: "− Rehab",     value: "− $50,000" },
                    ].map(({ label, value }) => (
                      <div key={label} className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                        <p className="text-white font-bold text-lg mb-1">{value}</p>
                        <p className="text-white/30 text-[10px] uppercase tracking-widest font-medium">{label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 text-center">
                    <p className="text-amber-400 font-bold text-lg mb-0.5">Max Purchase Price: $142,500</p>
                    <p className="text-white/30 text-[10px] uppercase tracking-widest font-medium">Do not pay more than this to protect your margin</p>
                  </div>
                </div>
              </div>

              {/* ── Common Mistakes ── */}
              <h2>Common Mistakes to Avoid</h2>

              <div className="my-6 space-y-4">
                {[
                  {
                    title: "Underestimating Total Costs",
                    desc: "Many forget to factor in permit fees, inspection delays, and insurance. Always add a 15–20% contingency to your rehab budget.",
                  },
                  {
                    title: "Overestimating the ARV",
                    desc: "Being too optimistic about the final sale price leads to over-leveraging. Base your ARV on conservative, recent comparable sales — not best-case scenarios.",
                  },
                  {
                    title: "Hiring the Wrong Contractors",
                    desc: "Cheap labor often leads to failed inspections and rework, which increases your holding period and interest costs dramatically.",
                  },
                  {
                    title: "Weak Draw Planning",
                    desc: "Delays in submitting paperwork for renovation draws can stop work on the site and kill your timeline — and your budget.",
                  },
                  {
                    title: "Rushing Due Diligence",
                    desc: "Skipping a title check or structural inspection to win a deal can lead to expensive surprises — foundation issues, liens, or code violations that derail the project.",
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

              {/* ── Real-World Scenarios ── */}
              <h2>Real-World Scenario: A Tale of Two Flips</h2>

              <div className="my-8 grid sm:grid-cols-2 gap-5">
                {/* Scenario A */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50/60 overflow-hidden">
                  <div className="bg-[#111727] px-6 py-4">
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle2 size={13} className="text-emerald-400" />
                      <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Scenario A</p>
                    </div>
                    <p className="text-white font-bold text-sm">The Prepared Investor</p>
                  </div>
                  <div className="p-5 space-y-4">
                    <p className="text-slate-600 text-sm leading-relaxed">
                      An investor buys a distressed property for $150,000 with a $50,000 rehab budget and a 15% contingency. They secure a hard money loan at 90% LTC. With a licensed contractor and clear draw schedule, the project finishes in 5 months.
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { label: "Purchase Price", value: "$150,000" },
                        { label: "Rehab Budget",   value: "$50,000" },
                        { label: "Sale Price",     value: "$275,000" },
                        { label: "Timeline",       value: "5 months" },
                      ].map(({ label, value }) => (
                        <div key={label} className="bg-white rounded-lg p-3 border border-slate-100 text-center">
                          <p className="text-[#111727] font-bold text-sm mb-0.5">{value}</p>
                          <p className="text-[10px] text-slate-400 uppercase tracking-widest font-medium">{label}</p>
                        </div>
                      ))}
                    </div>
                    <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 text-center">
                      <p className="text-emerald-700 font-bold text-sm">✓ Healthy profit after interest &amp; closing costs</p>
                    </div>
                  </div>
                </div>

                {/* Scenario B */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50/60 overflow-hidden">
                  <div className="bg-red-800 px-6 py-4">
                    <div className="flex items-center gap-2 mb-1">
                      <XCircle size={13} className="text-red-300" />
                      <p className="text-[10px] text-red-300 font-bold uppercase tracking-widest">Scenario B</p>
                    </div>
                    <p className="text-white font-bold text-sm">The Under-Budgeted Flip</p>
                  </div>
                  <div className="p-5 space-y-4">
                    <p className="text-slate-600 text-sm leading-relaxed">
                      A first-time flipper buys the same house for $150,000 but only budgets $30,000 for repairs, ignoring a faulty foundation. They don't account for carrying costs. The project drags on for 12 months.
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { label: "Purchase Price", value: "$150,000" },
                        { label: "Rehab Budget",   value: "$30,000" },
                        { label: "Actual Costs",   value: "$80,000+" },
                        { label: "Timeline",       value: "12 months" },
                      ].map(({ label, value }) => (
                        <div key={label} className="bg-white rounded-lg p-3 border border-slate-100 text-center">
                          <p className="text-[#111727] font-bold text-sm mb-0.5">{value}</p>
                          <p className="text-[10px] text-slate-400 uppercase tracking-widest font-medium">{label}</p>
                        </div>
                      ))}
                    </div>
                    <div className="bg-red-50 border border-red-100 rounded-xl p-3 text-center">
                      <p className="text-red-700 font-bold text-sm">✗ Sold at a loss to repay the lender</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* ── FAQs ── */}
              <h2>Frequently Asked Questions</h2>

              <div className="my-6 space-y-4">
                {[
                  {
                    q: "Can I get a fix and flip loan with no experience?",
                    a: "Yes. Many lenders offer programs for first-time flippers, though they may require a higher down payment (15–20%) and closer oversight of the renovation budget.",
                  },
                  {
                    q: "What is the typical interest rate for a house flipping loan?",
                    a: "In the 2026 market, rates typically range from 8% to 12% depending on the loan type, the lender, and the borrower's experience and track record.",
                  },
                  {
                    q: "How long does it take to get funded?",
                    a: "Private and hard money lenders can often fund a deal in 7 to 10 days, compared to 30 to 45 days for a traditional bank — a critical advantage in competitive markets.",
                  },
                  {
                    q: "What is ARV?",
                    a: "ARV stands for After-Repair Value — the estimated market value of the property after all planned renovations are completed. It is the primary metric used by lenders to determine loan amounts.",
                  },
                  {
                    q: "Do I need a down payment for a fix and flip loan?",
                    a: "Most lenders require a down payment of 5% to 15% of the purchase price, though they may fund up to 100% of the renovation costs depending on your experience level.",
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

              {/* Final Thoughts */}
              <div className="my-8 rounded-2xl border border-amber-100 bg-amber-50 p-7">
                <div className="w-8 h-0.5 bg-amber-500 mb-5 rounded-full" />
                <p className="font-display text-xl text-[#111727] leading-snug mb-3">
                  Fix and Flip Loans Are Built for Speed and Opportunity
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  These are powerful tools that allow real estate investors to move quickly and capitalize on opportunities that traditional buyers simply cannot. By understanding the requirements, avoiding common pitfalls, and choosing a lender that offers flexible, experience-based terms, you can build a sustainable and profitable house-flipping business in 2026 and beyond.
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

              {/* Article Info */}
              <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-6">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-5">Article Details</p>
                <div className="space-y-4">
                  {[
                    { label: "Category",  value: "Real Estate Investing" },
                    { label: "Published", value: "May 12, 2026" },
                    { label: "Read Time", value: "10 min read" },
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
                    { label: "Loan Term",       value: "6 – 18 months" },
                    { label: "Interest Rates",  value: "8% – 12%" },
                    { label: "Approval Speed",  value: "7 – 10 days" },
                    { label: "Max LTC",         value: "Up to 95% (exp.)" },
                    { label: "Max LTV",         value: "Up to 80%" },
                    { label: "Repayment",       value: "Interest-only + balloon" },
                    { label: "Down Payment",    value: "5% – 15%" },
                    { label: "Min. Credit",     value: "620+ typical" },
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
                    "Asset-based — ARV drives loan sizing",
                    "Closes in 7–10 days vs. 30–60 for banks",
                    "Interest-only payments during renovation",
                    "Up to 100% of rehab costs covered",
                    "First-timers start at 85% LTC",
                    "Always follow the 70% Rule",
                    "Have a clear, documented exit strategy",
                    "Budget a 15–20% cost contingency",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2.5">
                      <CheckCircle2 size={13} className="text-amber-500 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-600 text-xs leading-relaxed">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 70% Rule Quick Ref */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-4">The 70% Rule Formula</p>
                <div className="space-y-2">
                  <div className="bg-slate-50 rounded-xl p-3 text-center font-mono text-sm text-[#111727] font-bold border border-slate-100">
                    Max Offer = (ARV × 0.70) − Rehab
                  </div>
                  <p className="text-slate-400 text-xs text-center leading-relaxed pt-1">
                    Never pay more than this to protect your margin
                  </p>
                </div>
              </div>

              {/* CTA */}
              <div className="rounded-2xl bg-[#111727] p-6 relative overflow-hidden">
                <div className="absolute inset-0 dot-pattern opacity-[0.04]" />
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
                <div className="relative z-10">
                  <p className="text-white font-bold text-sm mb-2 leading-snug">
                    Ready to Fund Your Next Flip?
                  </p>
                  <p className="text-white/40 text-xs leading-relaxed mb-5">
                    Our team will evaluate your deal, run the ARV, and connect you with the right hard money or bridge lender within 24 hours.
                  </p>
                  <Link href="/funding">
                    <Button size="sm" className="w-full gold-btn text-white rounded-xl font-semibold text-xs group">
                      Get Pre-Qualified — Free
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
            Close in 7–10 Days
          </Badge>

          <h2 className="font-display text-4xl lg:text-5xl text-white leading-[1.1] mb-5">
            Found Your Next Flip?
            <span className="block text-amber-400 mt-1">Let&rsquo;s Fund It Fast.</span>
          </h2>

          <p className="text-white/45 text-base leading-relaxed mb-10 max-w-lg mx-auto">
            Our advisory team will evaluate your deal, validate the ARV, and match you with the right fix and flip lender — hard money, bridge, or line of credit — based on your experience level and project scope.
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
            <Link href="/solutions/fix-and-flip-loans">
              <Button
                size="lg"
                variant="outline"
                className="border border-white/20 text-white/80 bg-transparent hover:bg-white/8 hover:border-white/40 hover:text-white rounded-xl text-base px-10 transition-all duration-300 h-14"
              >
                View Fix &amp; Flip Solutions
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
