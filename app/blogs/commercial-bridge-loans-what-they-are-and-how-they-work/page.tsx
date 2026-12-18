// app/blogs/commercial-bridge-loans-what-they-are-and-how-they-work/page.tsx
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowRight, Clock, Calendar, ChevronRight,
  Zap, CheckCircle2, ArrowLeft, XCircle,
  AlertTriangle, HelpCircle, Building2,
  FileText, BarChart3, DollarSign,
  TrendingUp, RefreshCw, Users,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = {
  title: "Commercial Bridge Loans: What They Are & How They Work | Vynra Capital",
  description:
    "A comprehensive guide to commercial bridge loans — mechanics, use cases, key terms, eligibility, step-by-step process, exit strategies, real-world scenarios, and tips to secure better terms.",
};

export default function CommercialBridgeLoansGuidePage() {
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
            <span className="text-white/50">Bridge Loans</span>
          </nav>

          {/* Category + meta */}
          <div className="flex flex-wrap items-center gap-3 mb-7">
            <Badge
              variant="outline"
              className="border-amber-500/30 bg-amber-500/10 text-amber-400 text-[10px] uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1.5"
            >
              <Building2 size={9} />
              Commercial Real Estate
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
            Commercial Bridge Loans:
            <span className="block text-amber-400 mt-1">What They Are & How They Work</span>
          </h1>

          <p className="text-white/55 text-lg leading-relaxed max-w-2xl">
            In commercial real estate, timing is often the difference between a landmark deal and a missed opportunity. A commercial bridge loan bridges the gap between immediate capital need and long-term permanent financing.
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
                In the world of commercial real estate and business growth, timing is often the difference between a landmark deal and a missed opportunity. A commercial bridge loan is a specialized, short-term financing tool used to "bridge the gap" between an immediate need for capital and the procurement of long-term, permanent financing.
              </p>
              <p>
                Whether you are an investor looking to secure a prime property before a traditional mortgage can close, or a developer needing capital to reposition an underperforming asset, understanding how to leverage short-term commercial real estate financing is essential.
              </p>

              {/* 1 — What Is a Commercial Bridge Loan */}
              <h2>What Is a Commercial Bridge Loan and How Does It Work?</h2>
              <p>
                At its core, a commercial bridge loan acts as <strong>interim funding</strong>. It provides immediate cash flow when funding is required but not yet available through conventional channels. Unlike long-term mortgages that may take months to process, bridge loans are designed for speed and flexibility.
              </p>

              {/* Mechanics callout */}
              <div className="my-8 rounded-2xl bg-[#111727] overflow-hidden">
                <div className="p-7">
                  <p className="text-[10px] text-amber-400/70 font-bold uppercase tracking-widest mb-6">The Mechanics of "Bridging the Gap"</p>
                  <div className="space-y-5">
                    {[
                      {
                        icon: Building2,
                        label: "Step 1 — Secured by Collateral",
                        desc: "Bridge loans are almost always secured by the commercial real estate being purchased or renovated. Lenders prioritize the property's value and future potential over personal credit score.",
                      },
                      {
                        icon: DollarSign,
                        label: "Step 2 — Immediate Obligation",
                        desc: "The borrower uses the bridge loan proceeds to meet immediate obligations — such as a down payment, property acquisition, or renovation costs.",
                      },
                      {
                        icon: RefreshCw,
                        label: "Step 3 — Exit the Bridge",
                        desc: "Once the bridge period ends — when a long-term loan is approved or the property is sold — the borrower uses those new funds to repay the bridge loan in full.",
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

              {/* Open vs Closed */}
              <h2>Open vs. Closed Bridge Loans</h2>
              <p>There are two primary structures for commercial bridge loans:</p>

              <div className="my-6 grid sm:grid-cols-2 gap-5">
                <div className="rounded-2xl border border-slate-100 bg-white overflow-hidden hover:border-amber-200 transition-colors duration-200">
                  <div className="bg-[#111727] px-6 py-4">
                    <p className="text-amber-400 text-[10px] font-bold uppercase tracking-widest">Closed Bridge Loan</p>
                  </div>
                  <div className="p-5 space-y-3">
                    <p className="text-slate-600 text-sm leading-relaxed">
                      These have a <strong>predetermined repayment date</strong> agreed upon by both parties. Preferred by lenders due to greater certainty, often resulting in slightly lower interest rates.
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      <CheckCircle2 size={13} className="text-emerald-500 flex-shrink-0" />
                      <span className="text-slate-500 text-xs">Lower rate — more lender certainty</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <XCircle size={13} className="text-red-400 flex-shrink-0" />
                      <span className="text-slate-500 text-xs">Less flexibility on repayment timing</span>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-100 bg-white overflow-hidden hover:border-amber-200 transition-colors duration-200">
                  <div className="bg-amber-600 px-6 py-4">
                    <p className="text-white text-[10px] font-bold uppercase tracking-widest">Open Bridge Loan</p>
                  </div>
                  <div className="p-5 space-y-3">
                    <p className="text-slate-600 text-sm leading-relaxed">
                      No fixed payoff date, providing <strong>more flexibility</strong> for borrowers uncertain when long-term financing will come through. Higher risk to lender = higher interest rates.
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      <CheckCircle2 size={13} className="text-emerald-500 flex-shrink-0" />
                      <span className="text-slate-500 text-xs">Maximum repayment flexibility</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <XCircle size={13} className="text-red-400 flex-shrink-0" />
                      <span className="text-slate-500 text-xs">Higher rate due to lender uncertainty</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="my-4 rounded-xl border border-amber-100 bg-amber-50 px-5 py-4 flex items-center gap-3">
                <Zap size={14} className="text-amber-500 flex-shrink-0" />
                <p className="text-slate-600 text-sm leading-relaxed">
                  Want to go deeper?{" "}
                  <Link href="/blogs/open-vs-closed-bridge-loans-key-differences-benefits" className="text-amber-700 font-semibold hover:text-amber-800 underline underline-offset-2 transition-colors duration-200">
                    Read our full guide: Open vs. Closed Bridge Loans →
                  </Link>
                </p>
              </div>

              {/* 2 — Key Use Cases */}
              <h2>Key Use Cases for Commercial Bridge Financing</h2>
              <p>
                Investors and business owners use commercial bridge loans for various strategic reasons, ranging from property acquisitions to maintaining operational cash flow.
              </p>

              <div className="my-6 space-y-4">
                {[
                  {
                    icon: Building2,
                    num: "01",
                    title: "Commercial Real Estate Acquisitions",
                    desc: "In competitive markets, sellers often favor buyers who can close quickly. A bridge loan can be executed in days or weeks, allowing an investor to seize an opportunity while waiting for a traditional commercial mortgage — which can take 60–90 days.",
                  },
                  {
                    icon: TrendingUp,
                    num: "02",
                    title: "Property Repositioning & Value-Add Projects",
                    desc: "If a property is underperforming — due to high vacancy or need for major renovations — traditional lenders may see it as too risky. Bridge loans provide the capital to reposition the asset, renovate, and attract tenants before refinancing into a long-term loan.",
                  },
                  {
                    icon: Users,
                    num: "03",
                    title: "Lease-Up Strategies",
                    desc: "Recently developed properties often face a gap where they are built but not yet fully occupied. A bridge loan can finance this phase, providing interest-only payments while the owner secures a stabilized tenant base required for permanent financing.",
                  },
                  {
                    icon: RefreshCw,
                    num: "04",
                    title: "Bridge-to-Agency or Bridge-to-HUD Financing",
                    desc: "For multifamily investors, bridge loans are frequently used as a temporary step before securing HUD or Agency financing (Fannie Mae / Freddie Mac). These government-backed loans have rigorous requirements and long lead times — bridge loans fill that gap.",
                  },
                  {
                    icon: DollarSign,
                    num: "05",
                    title: "Business Operations & Working Capital",
                    desc: "Beyond real estate, businesses may use bridge loans to cover payroll, inventory costs, or utility bills while awaiting a large expected payment or a new round of long-term investment.",
                  },
                ].map(({ icon: Icon, num, title, desc }) => (
                  <div key={num} className="flex items-start gap-4 p-5 rounded-2xl border border-slate-100 bg-white hover:border-amber-200 hover:shadow-sm transition-all duration-200">
                    <div className="flex-shrink-0 flex flex-col items-center gap-2">
                      <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center">
                        <Icon size={16} className="text-amber-600" strokeWidth={1.8} />
                      </div>
                      <span className="text-[10px] font-bold text-amber-500">{num}</span>
                    </div>
                    <div>
                      <p className="font-bold text-[#111727] text-sm mb-1">{title}</p>
                      <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* 3 — Comparison Table */}
              <h2>How Bridge Loans Differ from Traditional Commercial Mortgages</h2>
              <p>
                Understanding the differences between these two products is vital for choosing the right financing for your project.
              </p>

              <div className="my-8 rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
                <table className="compare-table">
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th>Commercial Bridge Loan</th>
                      <th>Traditional Commercial Mortgage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { feature: "Loan Term",       bridge: "Short-term (6 months to 3 years)",          trad: "Long-term (5 to 25+ years)"              },
                      { feature: "Speed to Fund",   bridge: "Fast (days to a few weeks)",                trad: "Slow (typically 45 to 90 days)"          },
                      { feature: "Interest Rates",  bridge: "Higher (typically 6% to 14%+)",             trad: "Lower (market-standard rates)"           },
                      { feature: "Repayment",       bridge: "Often interest-only with a balloon payment", trad: "Fully amortizing (principal + interest)" },
                      { feature: "Focus",           bridge: "Asset value and future potential",          trad: "Borrower credit and historical income"   },
                    ].map(({ feature, bridge, trad }) => (
                      <tr key={feature}>
                        <td>{feature}</td>
                        <td>{bridge}</td>
                        <td>{trad}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* 4 — Key Features & Terms */}
              <h2>Key Features and Terms to Know</h2>
              <p>
                When exploring how to get a commercial bridge loan, you will encounter several specific financial metrics and terms:
              </p>

              <div className="my-6 space-y-3">
                {[
                  {
                    label: "Short Duration",
                    desc: "Most bridge loans are intended to last between 6 months and 3 years.",
                  },
                  {
                    label: "Higher Interest Rates",
                    desc: "Because they are short-term and carry higher risk for the lender, rates are typically higher than permanent financing — usually 6% to 14%+.",
                  },
                  {
                    label: "Loan-to-Value (LTV)",
                    desc: "The ratio of the loan amount to the appraised value of the property. Lenders typically offer 60% to 80% LTV.",
                  },
                  {
                    label: "Loan-to-Cost (LTC)",
                    desc: "Used for construction or renovation projects — the ratio of the loan amount to the total cost of the project.",
                  },
                  {
                    label: "Repayment Structure",
                    desc: "Many bridge loans allow for interest-only payments, keeping cash flow strong during the renovation or stabilization phase, ending in a balloon payment.",
                  },
                  {
                    label: "First vs. Second Charge",
                    desc: "A \"first charge\" bridge loan gives the lender priority for repayment if the borrower defaults. A \"second charge\" loan sits behind an existing mortgage — carrying higher risk and higher rates.",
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

              {/* 5 — Benefits */}
              <h2>Benefits of Commercial Bridge Loans</h2>
              <p>For the right borrower, the advantages of a bridge loan far outweigh the higher costs.</p>

              <div className="my-8 rounded-2xl bg-amber-50 border border-amber-100 p-7">
                <p className="text-[10px] text-amber-600 font-bold uppercase tracking-widest mb-5">Key Advantages</p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    {
                      title: "Speed of Execution",
                      desc: "Secure properties that require a quick close — often beating out competitors who rely on traditional financing.",
                    },
                    {
                      title: "Increased Property Value",
                      desc: "Provides capital for improvements that significantly boost the asset's ultimate appraisal value before refinancing.",
                    },
                    {
                      title: "Flexibility",
                      desc: "Terms are often negotiable and tailored to the specific needs of complex projects and timelines.",
                    },
                    {
                      title: "Simple Prepayment",
                      desc: "Many bridge loans have no prepayment penalties — exit as soon as permanent financing is ready.",
                    },
                  ].map(({ title, desc }) => (
                    <div key={title} className="bg-white rounded-xl p-5 border border-amber-100">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle2 size={13} className="text-amber-500 flex-shrink-0" />
                        <p className="font-bold text-[#111727] text-sm">{title}</p>
                      </div>
                      <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 6 — Risks */}
              <h2>Risks and Considerations</h2>
              <p>While powerful, these loans come with inherent risks that must be managed carefully:</p>

              <div className="my-6 rounded-2xl bg-red-50 border border-red-100 p-7">
                <div className="flex items-start gap-3 mb-5">
                  <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle size={15} className="text-red-500" />
                  </div>
                  <p className="text-red-700 font-bold text-sm pt-1">Risks to Evaluate Before Proceeding</p>
                </div>
                <div className="space-y-4">
                  {[
                    {
                      title: "High Costs",
                      desc: "In addition to high interest rates, you may face origination fees (1% to 5%), appraisal fees, and legal costs that add up quickly.",
                    },
                    {
                      title: "Refinancing Pressure",
                      desc: "The short term demands a clear exit strategy. If you cannot refinance or sell before the loan matures, you face a massive balloon payment.",
                    },
                    {
                      title: "Asset Risk",
                      desc: "Since the loan is secured by collateral, failing to repay can result in the loss of the property through foreclosure.",
                    },
                  ].map(({ title, desc }) => (
                    <div key={title} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                      <div>
                        <p className="text-red-800 font-bold text-sm mb-0.5">{title}</p>
                        <p className="text-red-700/70 text-sm leading-relaxed">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 7 — Eligibility */}
              <h2>Commercial Bridge Loan Requirements: Who Can Apply?</h2>
              <p>
                Eligibility criteria vary by lender, but bridge loans are generally more accessible than traditional bank loans because of their focus on the asset rather than the borrower's personal credit history.
              </p>

              <div className="my-6 space-y-3">
                {[
                  {
                    icon: TrendingUp,
                    label: "Real Estate Investors and Developers",
                    desc: "Those looking to flip properties, stabilize multifamily units, or reposition commercial assets.",
                  },
                  {
                    icon: Users,
                    label: "Business Owners",
                    desc: "Companies needing temporary working capital or funding for an immediate expansion opportunity.",
                  },
                  {
                    icon: BarChart3,
                    label: "Credit Profile",
                    desc: "While excellent credit is preferred by traditional banks, private and direct lenders are often willing to work with borrowers who have less-than-perfect credit if the property equity is strong.",
                  },
                ].map(({ icon: Icon, label, desc }) => (
                  <div key={label} className="flex items-start gap-4 p-5 rounded-2xl border border-slate-100 bg-white hover:border-amber-200 hover:shadow-sm transition-all duration-200">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center flex-shrink-0">
                      <Icon size={16} className="text-amber-600" strokeWidth={1.8} />
                    </div>
                    <div>
                      <p className="font-bold text-[#111727] text-sm mb-1">{label}</p>
                      <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="my-4 rounded-xl border border-amber-100 bg-amber-50 px-5 py-4 flex items-center gap-3">
                <Zap size={14} className="text-amber-500 flex-shrink-0" />
                <p className="text-slate-600 text-sm leading-relaxed">
                  Want full eligibility details?{" "}
                  <Link href="/solutions/bridge-loans" className="text-amber-700 font-semibold hover:text-amber-800 underline underline-offset-2 transition-colors duration-200">
                    View Commercial Bridge Loan Requirements →
                  </Link>
                </p>
              </div>

              {/* 8 — Step-by-Step Process */}
              <h2>How to Get a Commercial Bridge Loan: Step-by-Step</h2>
              <p>
                The application process for a bridge loan is streamlined to facilitate speed. Here is what to expect:
              </p>

              <div className="my-8 rounded-2xl bg-[#111727] overflow-hidden">
                <div className="p-7">
                  <p className="text-[10px] text-amber-400/70 font-bold uppercase tracking-widest mb-6">6-Step Application Process</p>
                  <div className="space-y-5">
                    {[
                      {
                        step: "01",
                        icon: Users,
                        title: "Intake and Discovery",
                        desc: "You discuss your project, timeline, and financing needs with a lender or broker to establish fit and initial feasibility.",
                      },
                      {
                        step: "02",
                        icon: Building2,
                        title: "Property Valuation",
                        desc: "The lender conducts an appraisal or valuation to determine the asset's current and potential value (as-is vs. as-stabilized).",
                      },
                      {
                        step: "03",
                        icon: BarChart3,
                        title: "Capital Assessment",
                        desc: "The lender reviews your financials and the property's income potential to determine lending capacity.",
                      },
                      {
                        step: "04",
                        icon: FileText,
                        title: "Term Sheet Issuance",
                        desc: "If approved, you receive a term sheet outlining the interest rate, fees, LTV, and repayment terms.",
                      },
                      {
                        step: "05",
                        icon: CheckCircle2,
                        title: "Due Diligence",
                        desc: "The lender performs a legal and technical assessment, including a title search and property inspection.",
                      },
                      {
                        step: "06",
                        icon: DollarSign,
                        title: "Closing and Funding",
                        desc: "Once the final contract is signed, funds are disbursed — often in as little as 24 to 48 hours for certain lenders.",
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
              </div>

              {/* Documentation Checklist */}
              <div className="my-6 rounded-2xl border border-slate-100 bg-slate-50/60 p-6">
                <div className="flex items-center gap-2.5 mb-4">
                  <FileText size={15} className="text-amber-500" />
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Required Documents — Preparation Checklist</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-2">
                  {[
                    "Executive summary of the project or business plan",
                    "Purchase agreement or property deed",
                    "Current and projected rent rolls (income-producing properties)",
                    "Detailed renovation budget and timeline (if applicable)",
                    "Financial statements — balance sheets and tax returns",
                    "Experience resume — proof of successful past projects",
                  ].map((doc) => (
                    <div key={doc} className="flex items-start gap-2.5">
                      <CheckCircle2 size={13} className="text-amber-500 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-600 text-sm leading-relaxed">{doc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 9 — Exit Strategies */}
              <h2>Repayment Options and Exit Strategies</h2>
              <p>
                A bridge loan is only as good as its exit strategy. Lenders will insist on a clear, documented plan for how the loan will be paid off:
              </p>

              <div className="my-6 grid sm:grid-cols-3 gap-4">
                {[
                  {
                    icon: RefreshCw,
                    title: "Refinance into Permanent Debt",
                    desc: "The most common strategy. Once the property is stabilized, move to a long-term commercial mortgage or agency loan.",
                  },
                  {
                    icon: DollarSign,
                    title: "Sale of the Asset",
                    desc: "For fix-and-flip or development projects, the proceeds from the sale are used to pay off the bridge loan.",
                  },
                  {
                    icon: TrendingUp,
                    title: "Property Stabilization",
                    desc: "Use the bridge period to increase occupancy and income so the property qualifies for lower-interest conventional financing.",
                  },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="rounded-2xl border border-slate-100 bg-white p-6 hover:border-amber-200 hover:shadow-sm transition-all duration-200">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center mb-4">
                      <Icon size={16} className="text-amber-600" strokeWidth={1.8} />
                    </div>
                    <p className="font-bold text-[#111727] text-sm mb-2">{title}</p>
                    <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>

              {/* 10 — Real-World Scenarios */}
              <h2>Real-World Scenarios</h2>

              <div className="my-8 space-y-5">
                {[
                  {
                    label: "Scenario A",
                    title: "The Multifamily Quick-Close",
                    body: "An investor finds a 72-unit apartment complex priced below market value, but the seller requires a close within 30 days. Traditional financing takes 60 days. The investor uses a multifamily bridge loan to secure the property in 25 days, then spends the next few months transitioning to a long-term Freddie Mac loan.",
                    metrics: [
                      { label: "Close Timeline", value: "25 days" },
                      { label: "Exit Strategy", value: "Freddie Mac" },
                      { label: "Units",         value: "72-unit complex" },
                    ],
                  },
                  {
                    label: "Scenario B",
                    title: "The Office Repositioning",
                    body: "A developer buys a vacant, aging office building. Because it has no tenants, a bank won't provide a mortgage. The developer takes a bridge loan to fund the purchase and extensive modern renovations. A year later, with the building 90% leased, they refinance into a 20-year commercial mortgage at a much lower rate.",
                    metrics: [
                      { label: "Occupancy",      value: "0% → 90%" },
                      { label: "Exit Strategy",  value: "20-yr mortgage" },
                      { label: "Timeline",       value: "~12 months" },
                    ],
                  },
                ].map(({ label, title, body, metrics }) => (
                  <div key={label} className="rounded-2xl border border-slate-200 bg-slate-50/60 overflow-hidden">
                    <div className="bg-[#111727] px-7 py-5">
                      <p className="text-[10px] text-amber-400/70 font-bold uppercase tracking-widest mb-1">{label}</p>
                      <p className="text-white font-bold text-sm">{title}</p>
                    </div>
                    <div className="p-7 space-y-5">
                      <p className="text-slate-600 text-sm leading-relaxed">{body}</p>
                      <div className="grid grid-cols-3 gap-3">
                        {metrics.map(({ label: ml, value }) => (
                          <div key={ml} className="bg-white rounded-xl p-4 border border-slate-100 text-center">
                            <p className="text-[#111727] font-bold text-sm mb-1">{value}</p>
                            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">{ml}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* 11 — Tips */}
              <h2>Tips to Secure Better Terms and Avoid Pitfalls</h2>

              <div className="my-6 space-y-4">
                {[
                  {
                    title: "Work with Specialists",
                    desc: "Choose a lender with experience in your specific property type — multifamily vs. industrial vs. office — as underwriting norms differ significantly.",
                  },
                  {
                    title: "Negotiate Prepayment Terms",
                    desc: "Seek loans that allow you to exit early without penalty if you stabilize the property faster than expected.",
                  },
                  {
                    title: "Have a Plan B",
                    desc: "If market conditions change and you can't refinance, know whether your lender offers loan extensions and on what terms.",
                  },
                  {
                    title: "Mind the Total Fees",
                    desc: "Don't just look at the interest rate; compare the total cost, including origination fees (1%–5%) and all closing costs.",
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

              {/* 12 — FAQs */}
              <h2>Frequently Asked Questions</h2>

              <div className="my-6 space-y-4">
                {[
                  {
                    q: "How long does it take to get a commercial bridge loan?",
                    a: "Timelines vary, but many lenders can close a bridge loan in 10 to 30 days, with some specialized providers offering decisions in 24–48 hours.",
                  },
                  {
                    q: "What are typical interest rates?",
                    a: "Rates generally range from 6% to 14%, depending on the lender, the borrower's experience, and the risk level of the asset.",
                  },
                  {
                    q: "Can I use a bridge loan for renovations?",
                    a: "Yes. Many bridge loans include \"future advances\" or \"earn-out\" structures specifically designed to fund capital improvements and renovations over time.",
                  },
                  {
                    q: "Are commercial bridge loans non-recourse?",
                    a: "Some bridge loans are non-recourse, meaning the lender's only claim in default is the property itself — though this often depends on the loan size and property type.",
                  },
                  {
                    q: "Is a bridge loan the same as hard money?",
                    a: "While they share similarities (short-term, asset-based), bridge loans are often provided by a wider range of institutions including banks and specialized funds, whereas hard money typically refers to loans from private individuals or smaller firms with even higher rates and shorter timelines.",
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
                    { label: "Category",  value: "Commercial Real Estate" },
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
                    { label: "Typical Term",      value: "6 months – 3 years" },
                    { label: "Interest Rates",    value: "6% – 14%+" },
                    { label: "Funding Speed",     value: "Days to a few weeks" },
                    { label: "Max LTV",           value: "60% – 80%" },
                    { label: "Repayment",         value: "Interest-only + balloon" },
                    { label: "Origination Fees",  value: "1% – 5%" },
                    { label: "Recourse",          value: "Full or non-recourse" },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
                      <span className="text-slate-400 text-xs">{label}</span>
                      <span className="text-[#111727] font-semibold text-xs text-right">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key takeaways */}
              <div className="rounded-2xl border border-amber-100 bg-amber-50 p-6">
                <p className="text-[10px] text-amber-600 font-bold uppercase tracking-widest mb-4">Key Takeaways</p>
                <ul className="space-y-3">
                  {[
                    "Acts as interim funding between deals",
                    "Secured by commercial real estate collateral",
                    "Closes in days vs. 45–90 days for mortgages",
                    "Interest-only payments during bridge period",
                    "Must have a clear, documented exit strategy",
                    "Origination fees range from 1%–5%",
                    "Available to investors with less-than-perfect credit",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2.5">
                      <CheckCircle2 size={13} className="text-amber-500 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-600 text-xs leading-relaxed">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Exit Strategies Quick Ref */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-4">Exit Strategy Options</p>
                <div className="space-y-3">
                  {[
                    { icon: RefreshCw, label: "Refinance to permanent loan" },
                    { icon: DollarSign, label: "Sell the asset at stabilization" },
                    { icon: TrendingUp, label: "Increase occupancy → qualify for conventional" },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center flex-shrink-0">
                        <Icon size={12} className="text-amber-600" strokeWidth={1.8} />
                      </div>
                      <span className="text-slate-600 text-xs leading-relaxed">{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Related article */}
              <div className="rounded-2xl border border-amber-100 bg-amber-50/50 p-5">
                <p className="text-[10px] text-amber-600 font-bold uppercase tracking-widest mb-3">Related Article</p>
                <Link href="/blogs/open-vs-closed-bridge-loans-key-differences-benefits" className="block group">
                  <p className="text-[#111727] font-bold text-sm leading-snug group-hover:text-amber-700 transition-colors duration-200 mb-1">
                    Open vs. Closed Bridge Loans: Key Differences & Benefits
                  </p>
                  <div className="flex items-center gap-1 text-amber-600 text-xs font-semibold group-hover:gap-2 transition-all duration-200">
                    Read Article <ArrowRight size={11} />
                  </div>
                </Link>
              </div>

              {/* CTA */}
              <div className="rounded-2xl bg-[#111727] p-6 relative overflow-hidden">
                <div className="absolute inset-0 dot-pattern opacity-[0.04]" />
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
                <div className="relative z-10">
                  <p className="text-white font-bold text-sm mb-2 leading-snug">
                    Need a Commercial Bridge Loan?
                  </p>
                  <p className="text-white/40 text-xs leading-relaxed mb-5">
                    Our team will evaluate your property, project, and timeline to structure the right bridge financing solution.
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
            Close Faster. Win More Deals.
          </Badge>

          <h2 className="font-display text-4xl lg:text-5xl text-white leading-[1.1] mb-5">
            Ready to Secure Your Next
            <span className="block text-amber-400 mt-1">Commercial Property Fast?</span>
          </h2>

          <p className="text-white/45 text-base leading-relaxed mb-10 max-w-lg mx-auto">
            Our advisory team will evaluate your project, structure the right commercial bridge loan, and connect you with the best capital source — no credit pull, no obligation.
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
