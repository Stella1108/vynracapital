// app/blogs/bridge-loans-what-they-are-and-how-they-work/page.tsx
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowRight, Clock, Calendar, ChevronRight,
  Zap, CheckCircle2, ArrowLeft, XCircle,
  AlertTriangle, HelpCircle, Home, TrendingUp,
  FileText, DollarSign, Users,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = {
  title: "Bridge Loans: What They Are & How They Work | Vynra Capital",
  description:
    "A bridge loan acts as a temporary financial bridge, providing the capital you need to close on a new property while you wait for your current one to sell. Learn how they work, who qualifies, costs, risks, and step-by-step how to get one.",
};

export default function BridgeLoansWhatTheyArePage() {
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
              <Zap size={9} />
              Bridge Loans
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
            Bridge Loans: What They Are
            <span className="block text-amber-400 mt-1">& How They Work</span>
          </h1>

          <p className="text-white/55 text-lg leading-relaxed max-w-2xl">
            A bridge loan acts as a temporary financial "bridge," providing the capital you need to close on a new property while you wait for your current one to sell. Here's everything you need to know.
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
                Navigating the real estate market often feels like a high-stakes balancing act. One of the most stressful scenarios is finding your dream home before you have sold your current property. If you do not have the cash on hand for a down payment because your funds are tied up in your existing home's equity, you may feel stuck.
              </p>
              <p>
                This is where short-term financing options like bridge loans come into play. A bridge loan acts as a temporary financial "bridge," providing the capital you need to close on a new property while you wait for your current one to sell.
              </p>

              {/* 1 — What Is a Bridge Loan */}
              <h2>What Is a Bridge Loan and How Does It Work?</h2>
              <p>
                A bridge loan (also known as a "swing loan") is a short-term, secured loan designed to provide immediate cash flow during a transitional period. In the context of real estate, it allows a homeowner to borrow against the value of their current home to fund the purchase of a new one.
              </p>

              {/* How the Bridge Works */}
              <div className="my-8 rounded-2xl bg-[#111727] overflow-hidden">
                <div className="p-7">
                  <p className="text-[10px] text-amber-400/70 font-bold uppercase tracking-widest mb-6">How the "Bridge" Works</p>
                  <div className="space-y-0">
                    {[
                      { step: "01", label: "The Gap",  desc: "You want to buy Home B but haven't sold Home A.", icon: Home },
                      { step: "02", label: "The Loan", desc: "You take out a bridge loan using Home A as collateral.", icon: FileText },
                      { step: "03", label: "The Use",  desc: "You use that lump sum for the down payment and closing costs on Home B.", icon: DollarSign },
                      { step: "04", label: "The Exit", desc: "Once Home A sells, you use the proceeds to pay off the bridge loan in full.", icon: CheckCircle2 },
                    ].map(({ step, label, desc, icon: Icon }, i, arr) => (
                      <div key={step} className="flex gap-5">
                        <div className="flex flex-col items-center">
                          <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/20 flex items-center justify-center flex-shrink-0">
                            <Icon size={16} className="text-amber-400" strokeWidth={1.8} />
                          </div>
                          {i < arr.length - 1 && (
                            <div className="w-px flex-1 bg-amber-500/15 my-1" />
                          )}
                        </div>
                        <div className={i < arr.length - 1 ? "pb-5" : ""}>
                          <p className="text-amber-400 text-[10px] font-bold uppercase tracking-widest mb-0.5">{step} — {label}</p>
                          <p className="text-white/55 text-sm leading-relaxed">{desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 2 — Common Use Cases */}
              <h2>Common Use Cases for Bridge Loans</h2>
              <p>
                While most commonly associated with residential moves, bridge loans serve several critical functions in the U.S. market:
              </p>

              <div className="my-6 space-y-4">
                {[
                  {
                    icon: Home,
                    title: "Buying Before Selling",
                    desc: "This is the primary use case for homeowners who find a new house but haven't closed the sale on their old one.",
                  },
                  {
                    icon: TrendingUp,
                    title: "Competitive Real Estate Markets",
                    desc: "In \"hot\" markets, sellers often prefer non-contingent offers. A bridge loan allows you to make an offer without a \"sale contingency,\" making you a more competitive buyer.",
                  },
                  {
                    icon: Zap,
                    title: "Real Estate Investment (Fix-and-Flip)",
                    desc: "Investors use bridge loans to purchase properties they intend to renovate and resell quickly for a profit.",
                  },
                  {
                    icon: Users,
                    title: "Business Cash Flow Gaps",
                    desc: "Companies may use bridge loans when purchasing commercial real estate or to support operations following a natural disaster while waiting for long-term financing.",
                  },
                  {
                    icon: FileText,
                    title: "New Construction",
                    desc: "If you are building a home, a bridge loan can help manage costs until permanent financing is secured.",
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

              {/* 3 — Comparison Table */}
              <h2>Bridge Loans vs. Traditional Mortgages</h2>
              <p>
                Understanding the difference between short-term financing and long-term debt is crucial for your financial strategy.
              </p>

              <div className="my-8 rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
                <table className="compare-table">
                  <thead>
                    <tr>
                      <th>Feature</th>
                      <th>Bridge Loan</th>
                      <th>Traditional Mortgage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { feature: "Duration",       bridge: "3 months to 3 years",                     trad: "10 to 30 years"                     },
                      { feature: "Interest Rates", bridge: "Generally higher (e.g., 2% above prime)", trad: "Lower, market-standard rates"       },
                      { feature: "Speed",          bridge: "Approval in 72 hours; funding in 2 weeks", trad: "Usually takes 30–45 days"          },
                      { feature: "Repayment",      bridge: "Often ends with a large \"balloon payment\"", trad: "Monthly principal and interest" },
                      { feature: "Lender Type",    bridge: "Specialized lenders or select banks",     trad: "Most banks and credit unions"       },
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

              {/* 4 — Key Features */}
              <h2>Key Features of Bridge Financing</h2>

              <div className="my-6 space-y-3">
                {[
                  {
                    label: "Short-Term Duration",
                    desc: "These loans are not meant for the long haul. Terms typically range from six months to three years, though some are as short as 90 days.",
                  },
                  {
                    label: "Higher Interest Rates",
                    desc: "Because lenders take on more risk with quick, short-term funding, interest rates are typically higher than conventional mortgage rates.",
                  },
                  {
                    label: "Loan-to-Value (LTV) Limits",
                    desc: "Most lenders allow you to borrow up to 80% of your home's appraised value. This means you generally need at least 20% equity in your current home to qualify.",
                  },
                  {
                    label: "Repayment Structure",
                    desc: "Depending on the lender, you might make monthly interest-only payments, or you might defer all payments until the loan matures, ending in a single large \"balloon payment\".",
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
              <h2>Benefits of Choosing a Bridge Loan</h2>

              <div className="my-8 rounded-2xl bg-amber-50 border border-amber-100 p-7">
                <p className="text-[10px] text-amber-600 font-bold uppercase tracking-widest mb-5">Key Benefits</p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    {
                      title: "Speed and Agility",
                      desc: "You can secure funding much faster than a standard mortgage, allowing you to move quickly on a property you love.",
                    },
                    {
                      title: "No Sale Contingencies",
                      desc: "Sellers are more likely to accept your offer because it isn't dependent on your current home selling first.",
                    },
                    {
                      title: "Avoid PMI",
                      desc: "By using the bridge loan to put down 20% or more on your new home, you can avoid the added cost of Private Mortgage Insurance.",
                    },
                    {
                      title: "Flexibility",
                      desc: "Some programs allow you to defer payments for up to 12 months, giving you time to stage and repair your old home to get the best sale price.",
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
              <h2>Risks and Important Considerations</h2>
              <p>Before you sign, you must weigh the potential downsides:</p>

              <div className="my-6 rounded-2xl bg-red-50 border border-red-100 p-7">
                <div className="flex items-start gap-3 mb-5">
                  <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle size={15} className="text-red-500" />
                  </div>
                  <p className="text-red-700 font-bold text-sm pt-1">Risks to Consider Before Signing</p>
                </div>
                <div className="space-y-4">
                  {[
                    {
                      title: "Costly Fees",
                      desc: "Bridge loans come with high up-front expenses, including origination fees, appraisal costs, and closing costs that can total thousands of dollars.",
                    },
                    {
                      title: "Risk of Foreclosure",
                      desc: "These loans are secured by your existing property. If you default or your home doesn't sell, the lender can foreclose on your home.",
                    },
                    {
                      title: "Managing Two Mortgages",
                      desc: "You may find yourself responsible for the bridge loan payments plus your existing mortgage simultaneously, which can cause significant financial strain.",
                    },
                    {
                      title: "Timing Pressures",
                      desc: "If the real estate market slows down and your home doesn't sell within the bridge loan's term (3–12 months), you must still repay the loan in full.",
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
              <h2>Eligibility: Who Can Get a Bridge Loan?</h2>
              <p>
                To qualify for a bridge loan, lenders typically look for "ideal" candidates with strong financial backgrounds. Bridge loan requirements often include:
              </p>

              <div className="my-6 rounded-2xl border border-slate-100 overflow-hidden">
                <div className="bg-slate-50/80 px-6 py-4 border-b border-slate-100">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Qualification Requirements</p>
                </div>
                <div className="divide-y divide-slate-100">
                  {[
                    { label: "Home Equity",           value: "At least 20% equity in your current home." },
                    { label: "Credit Score",          value: "Minimum 700; some lenders require 740 or higher." },
                    { label: "Debt-to-Income (DTI)",  value: "Ideally below 50% to handle multiple loan payments." },
                    { label: "Verifiable Income",     value: "Proof that your household income can support the debt." },
                  ].map(({ label, value }) => (
                    <div key={label} className="grid sm:grid-cols-[200px_1fr] gap-4 px-6 py-5 hover:bg-slate-50/50 transition-colors duration-150">
                      <p className="font-semibold text-[#111727] text-sm">{label}</p>
                      <p className="text-slate-500 text-sm leading-relaxed">{value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 8 — Step by Step */}
              <h2>Step-by-Step: How to Get a Bridge Loan</h2>
              <p>
                If you've decided this is the right path, follow these steps to secure your financing:
              </p>

              <div className="my-8 rounded-2xl bg-[#111727] overflow-hidden">
                <div className="p-7">
                  <p className="text-[10px] text-amber-400/70 font-bold uppercase tracking-widest mb-6">7-Step Process</p>
                  <div className="space-y-5">
                    {[
                      {
                        step: "01",
                        title: "Assess Your Equity",
                        desc: "Use an online calculator or talk to a professional to estimate your current home's value and how much equity you have.",
                      },
                      {
                        step: "02",
                        title: "Gather Your Documents",
                        desc: "Prepare a checklist including: recent mortgage statements, proof of income (pay stubs, tax returns), credit report, and details on the property you intend to purchase.",
                      },
                      {
                        step: "03",
                        title: "Find a Specialized Lender",
                        desc: "Not all banks offer bridge loans. You may need to look for \"non-QM\" (non-qualified mortgage) lenders or specialized mortgage firms.",
                      },
                      {
                        step: "04",
                        title: "Submit Your Application",
                        desc: "The lender will review your credentials and the value of your collateral.",
                      },
                      {
                        step: "05",
                        title: "Appraisal and Approval",
                        desc: "An appraisal of your current home is usually required to confirm the LTV ratio. Approval can happen in as little as 72 hours.",
                      },
                      {
                        step: "06",
                        title: "Receive Funding",
                        desc: "Once closed, you receive the lump sum to use for your new purchase.",
                      },
                      {
                        step: "07",
                        title: "Execute Your Exit Strategy",
                        desc: "List and sell your old home as quickly as possible to pay off the bridge loan.",
                      },
                    ].map(({ step, title, desc }) => (
                      <div key={step} className="flex gap-5">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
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

              {/* 9 — Real-World Scenario */}
              <h2>Real-World Scenario: The "Buy Before You Sell" Move</h2>

              <div className="my-8 rounded-2xl border border-slate-200 bg-slate-50/60 overflow-hidden">
                <div className="bg-[#111727] px-7 py-5">
                  <p className="text-[10px] text-amber-400/70 font-bold uppercase tracking-widest mb-1">Case Study</p>
                  <p className="text-white font-bold text-sm">A Family in Austin or Nashville</p>
                </div>
                <div className="p-7 space-y-4">
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Imagine a family in a competitive market like Austin or Nashville. They find a larger home that is perfect for their growing family, but their current home isn't even listed yet. Without a bridge loan, they would have to include a contingency in their offer stating they can only buy if their current home sells. The seller, having multiple offers, rejects the contingent bid.
                  </p>
                  <div className="h-px bg-slate-200" />
                  <p className="text-slate-600 text-sm leading-relaxed">
                    With a bridge loan, the family borrows <strong>$100,000</strong> against their current home's equity. They make a non-contingent offer on the new house, which is accepted. They move into the new house, take two months to paint and stage the old one, and sell it for a premium. They then use the sale proceeds to pay off the $100,000 bridge loan and any accrued interest, successfully "bridging" the gap between the two homes.
                  </p>
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    {[
                      { label: "Bridge Amount",  value: "$100,000" },
                      { label: "Staging Period", value: "2 months" },
                      { label: "Outcome",        value: "Sold at premium" },
                    ].map(({ label, value }) => (
                      <div key={label} className="bg-white rounded-xl p-4 border border-slate-100 text-center">
                        <p className="text-lg font-bold text-[#111727] mb-1">{value}</p>
                        <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">{label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 10 — Tips */}
              <h2>Tips to Secure Better Terms and Avoid Pitfalls</h2>

              <div className="my-6 space-y-4">
                {[
                  {
                    title: "Shop Around",
                    desc: "Terms, fees, and interest rates vary significantly between lenders.",
                  },
                  {
                    title: "Check for Repayment Penalties",
                    desc: "Ensure the loan allows for \"early repayment\" without penalties, as you want to pay it off the moment your home sells.",
                  },
                  {
                    title: "Have a Backup Plan",
                    desc: "What happens if your home doesn't sell in six months? Ensure you have enough savings to cover the payments if the transition takes longer than expected.",
                  },
                  {
                    title: "Improve Your Credit First",
                    desc: "A higher credit score can help you secure a lower interest rate, saving you thousands even over a short term.",
                  },
                  {
                    title: "Consider Alternatives",
                    desc: "If you don't need the money immediately, a Home Equity Line of Credit (HELOC) or a Cash-out Refinance might offer lower interest rates and longer repayment periods.",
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

              {/* 11 — FAQs */}
              <h2>Bridge Loan FAQs</h2>

              <div className="my-6 space-y-4">
                {[
                  {
                    q: "Is it a good idea to get a bridge loan?",
                    a: "It can be an excellent tool for short-term transitions or investment properties, but it is generally not recommended for long-term financing due to the high costs.",
                  },
                  {
                    q: "What is the minimum credit score for a bridge loan?",
                    a: "Most lenders require a minimum of 700, though some specialized programs may have different requirements depending on your overall equity.",
                  },
                  {
                    q: "Can I get a bridge loan from my local bank?",
                    a: "Many major banks, like Chase, do not offer bridge loans and instead suggest alternatives like HELOCs. You may need to look for specialized mortgage lenders.",
                  },
                  {
                    q: "How long do I have to pay it back?",
                    a: "Typical terms are between 3 and 12 months, though some lenders offer terms up to 3 years.",
                  },
                  {
                    q: "What if my home doesn't sell?",
                    a: "This is the primary risk. You are still responsible for the loan. If you cannot pay the balloon payment at the end of the term, you risk foreclosure on your property.",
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

              {/* Loan snapshot */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-4">At a Glance</p>
                <div className="space-y-3">
                  {[
                    { label: "Typical Term",    value: "3 months – 3 years" },
                    { label: "Approval Speed",  value: "As fast as 72 hours" },
                    { label: "Max LTV",         value: "Up to 80%" },
                    { label: "Min. Equity",     value: "20% in current home" },
                    { label: "Min. Credit",     value: "700+ score" },
                    { label: "Max DTI",         value: "Below 50%" },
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
                    "Bridges the gap between buying and selling a home",
                    "Approval in as fast as 72 hours",
                    "Requires at least 20% equity in current home",
                    "Ends in a \"balloon payment\" when home sells",
                    "Higher cost than traditional mortgages",
                    "Enables non-contingent offers in competitive markets",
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
                    Need a Bridge Loan?
                  </p>
                  <p className="text-white/40 text-xs leading-relaxed mb-5">
                    Our team will evaluate your equity position and connect you with the right bridge program — no credit pull required.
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
            Ready to Bridge the Gap
            <span className="block text-amber-400 mt-1">on Your Next Property?</span>
          </h2>

          <p className="text-white/45 text-base leading-relaxed mb-10 max-w-lg mx-auto">
            Our advisory team will help you evaluate your equity, exit strategy, and bridge loan options — no credit pull, no obligation.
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
