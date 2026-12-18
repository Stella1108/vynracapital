// app/blogs/merchant-cash-advance-for-small-business-owners-a-complete-guide/page.tsx
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowRight, Clock, Calendar, ChevronRight,
  Zap, CheckCircle2, ArrowLeft, XCircle,
  AlertTriangle, HelpCircle, DollarSign,
  FileText, BarChart3, CreditCard, ShieldOff,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = {
  title: "Merchant Cash Advance for Small Business Owners: A Complete Guide | Vynra Capital",
  description:
    "Learn how a merchant cash advance (MCA) works, its costs, eligibility requirements, benefits, risks, and how to choose the right provider for your small business.",
};

export default function MerchantCashAdvanceGuidePage() {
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
              <CreditCard size={9} />
              Business Financing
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

          <h1 className="font-display text-4xl lg:text-5xl xl:text-[3.25rem] text-white leading-[1.1] mb-6 max-w-4xl">
            Merchant Cash Advance for
            <span className="block text-amber-400 mt-1">Small Business Owners: A Complete Guide</span>
          </h1>

          <p className="text-white/55 text-lg leading-relaxed max-w-2xl">
            An MCA can deliver the funds you need in as little as 24 to 48 hours — by prioritizing your business performance over your credit score. Here is everything you need to know before signing.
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
                For many small business owners, opportunities for growth or unexpected expenses often arise when cash flow is tight. Whether it is a sudden equipment failure or a chance to buy inventory at a discount, the need for fast business funding is a common reality. Traditional bank loans often involve long waiting periods and strict credit requirements that many small businesses cannot meet.
              </p>
              <p>
                A merchant cash advance for small business provides an alternative path to capital. By prioritizing your business performance over your credit score, an MCA can deliver the funds you need in as little as 24 to 48 hours.
              </p>

              {/* 1 — What Is an MCA */}
              <h2>What Is a Merchant Cash Advance?</h2>
              <p>
                A merchant cash advance (MCA) is not a traditional loan. Instead, it is a financial transaction where a provider <strong>purchases a fixed percentage of your future credit and debit card sales</strong>. In exchange for this future revenue, the provider gives you a lump sum of cash upfront.
              </p>
              <p>
                Because an MCA is technically a purchase of future receivables rather than a loan, it is not subject to the same federal regulations or state usury laws that cap interest rates on traditional business loans.
              </p>

              {/* Key Distinction Callout */}
              <div className="my-8 rounded-2xl bg-amber-50 border border-amber-100 p-6">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Zap size={15} className="text-amber-600" />
                  </div>
                  <div>
                    <p className="text-[#111727] font-bold text-sm mb-1">MCA vs. Loan — The Key Distinction</p>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      An MCA is a <strong>purchase of future sales</strong>, not a loan. This means it falls outside traditional lending regulations, giving providers more flexibility in pricing — which is both its advantage and its greatest risk to borrowers.
                    </p>
                  </div>
                </div>
              </div>

              {/* 2 — How MCA Works */}
              <h2>How MCA Works</h2>
              <p>
                The process of a merchant cash advance is designed to be straightforward and fast. Understanding how MCA works involves three main components:
              </p>

              <div className="my-8 rounded-2xl bg-[#111727] overflow-hidden">
                <div className="p-7">
                  <p className="text-[10px] text-amber-400/70 font-bold uppercase tracking-widest mb-6">3 Core Components of an MCA</p>
                  <div className="space-y-5">
                    {[
                      {
                        icon: DollarSign,
                        label: "01 — The Lump Sum",
                        title: "Upfront Capital",
                        desc: "Upon approval, you receive the full funding amount deposited directly into your business bank account.",
                      },
                      {
                        icon: BarChart3,
                        label: "02 — The Holdback",
                        title: "Revenue-Based Deduction",
                        desc: "Rather than fixed monthly payments, the provider automatically deducts 5%–20% of your daily or weekly credit card sales until the advance is repaid.",
                      },
                      {
                        icon: CreditCard,
                        label: "03 — The Factor Rate",
                        title: "Cost Multiplier",
                        desc: "Instead of an APR, providers use a factor rate (e.g., 1.2–1.5). This rate is multiplied by the advance amount to calculate your total repayment obligation.",
                      },
                    ].map(({ icon: Icon, label, title, desc }) => (
                      <div key={label} className="flex gap-5">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Icon size={16} className="text-amber-400" strokeWidth={1.8} />
                        </div>
                        <div>
                          <p className="text-amber-400 text-[10px] font-bold uppercase tracking-widest mb-0.5">{label}</p>
                          <p className="text-white font-semibold text-sm mb-1">{title}</p>
                          <p className="text-white/45 text-sm leading-relaxed">{desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Factor Rate Example */}
                <div className="border-t border-white/10 px-7 py-5">
                  <p className="text-[10px] text-amber-400/60 font-bold uppercase tracking-widest mb-3">Factor Rate Example</p>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Advance Amount", value: "$50,000" },
                      { label: "Factor Rate",    value: "× 1.30" },
                      { label: "Total Repaid",   value: "$65,000" },
                    ].map(({ label, value }) => (
                      <div key={label} className="bg-white/5 rounded-xl p-4 text-center border border-white/10">
                        <p className="text-white font-bold text-lg mb-1">{value}</p>
                        <p className="text-white/30 text-[10px] uppercase tracking-widest font-medium">{label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3 — Key Features */}
              <h2>Key Features of MCA</h2>
              <p>
                Merchant cash advances offer several unique features that distinguish them from other types of financing:
              </p>

              <div className="my-6 space-y-3">
                {[
                  {
                    icon: Zap,
                    title: "Fast Approval",
                    desc: "Decisions can often be made within hours, with funds released in just a few days.",
                  },
                  {
                    icon: BarChart3,
                    title: "No Fixed Monthly EMI",
                    desc: "There are no set monthly payments; your repayment amounts fluctuate based on your daily sales volume.",
                  },
                  {
                    icon: CreditCard,
                    title: "Revenue-Based Repayment",
                    desc: "If your sales are slow one day, the amount taken by the provider is lower — providing a natural buffer for seasonal businesses.",
                  },
                  {
                    icon: CheckCircle2,
                    title: "Flexible Qualification",
                    desc: "Providers focus more on your daily sales and business health than on collateral or perfect credit.",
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

              {/* 4 — Benefits */}
              <h2>Benefits for Small Business Owners</h2>
              <p>
                For businesses that struggle to qualify for traditional bank products, an MCA offers several advantages:
              </p>

              <div className="my-8 rounded-2xl bg-amber-50 border border-amber-100 p-7">
                <p className="text-[10px] text-amber-600 font-bold uppercase tracking-widest mb-5">Key Benefits</p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    {
                      title: "Quick Access to Capital",
                      desc: "Often the fastest way to secure funding for urgent business needs — funds arrive in 24–48 hours.",
                    },
                    {
                      title: "Lower Credit Requirements",
                      desc: "Even business owners with less-than-perfect credit can often qualify if they have consistent sales.",
                    },
                    {
                      title: "No Collateral Required",
                      desc: "Typically unsecured — you do not have to pledge business assets or your home as security.",
                    },
                    {
                      title: "Ideal for High-Volume Businesses",
                      desc: "Retail stores, restaurants, and service providers with steady card transactions are perfect candidates.",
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

              {/* 5 — Drawbacks */}
              <h2>Drawbacks & Risks</h2>
              <p>
                While the speed of an MCA is appealing, it comes with significant trade-offs:
              </p>

              <div className="my-6 rounded-2xl bg-red-50 border border-red-100 p-7">
                <div className="flex items-start gap-3 mb-5">
                  <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle size={15} className="text-red-500" />
                  </div>
                  <p className="text-red-700 font-bold text-sm pt-1">Significant Risks to Understand</p>
                </div>
                <div className="space-y-4">
                  {[
                    {
                      title: "Higher Cost",
                      desc: "MCAs are generally the most expensive form of business financing, with effective interest rates often ranging from 60% to 200%.",
                    },
                    {
                      title: "Daily Cash Flow Impact",
                      desc: "Daily deductions from your sales can make it difficult to manage other operational expenses.",
                    },
                    {
                      title: "Risk of Over-Borrowing",
                      desc: "The ease of access can lead some owners to take on more debt than their margins can support, potentially creating a \"debt spiral.\"",
                    },
                    {
                      title: "Lack of Regulation",
                      desc: "Because they are not loans, MCAs do not offer the same consumer protections as traditional banking products.",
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

              {/* Cost comparison callout */}
              <div className="my-6 rounded-2xl border border-slate-100 overflow-hidden">
                <div className="bg-slate-50/80 px-6 py-4 border-b border-slate-100">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Cost Comparison at a Glance</p>
                </div>
                <div className="divide-y divide-slate-100">
                  {[
                    { product: "Traditional Bank Loan",   rate: "6% – 12% APR",    speed: "30–60 days" },
                    { product: "SBA Loan",                rate: "10% – 16% APR",   speed: "30–90 days" },
                    { product: "Business Line of Credit", rate: "15% – 45% APR",   speed: "1–2 weeks"  },
                    { product: "Merchant Cash Advance",   rate: "60% – 200% APR",  speed: "24–48 hours", highlight: true },
                  ].map(({ product, rate, speed, highlight }) => (
                    <div
                      key={product}
                      className={`grid grid-cols-3 gap-4 px-6 py-4 ${highlight ? "bg-amber-50/50" : "hover:bg-slate-50/50"} transition-colors duration-150`}
                    >
                      <p className={`font-semibold text-sm ${highlight ? "text-amber-700" : "text-[#111727]"}`}>{product}</p>
                      <p className={`text-sm ${highlight ? "text-amber-600 font-bold" : "text-slate-500"}`}>{rate}</p>
                      <p className={`text-sm ${highlight ? "text-amber-600" : "text-slate-500"}`}>{speed}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 6 — Eligibility */}
              <h2>MCA Requirements and Eligibility</h2>
              <p>
                Every provider has slightly different standards, but the general MCA requirements for U.S. small businesses typically include:
              </p>

              <div className="my-6 space-y-3">
                {[
                  { label: "Time in Business",  value: "Most providers require at least one year of operation." },
                  { label: "Monthly Revenue",   value: "At least $2,500 to $5,000 in monthly credit card transactions." },
                  { label: "Credit Score",      value: "While some accept lower scores, many look for a minimum between 500 and 600." },
                  { label: "Documentation",     value: "Recent credit card processing statements and 3 months of business bank statements." },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-start gap-4 p-5 rounded-2xl border border-slate-100 bg-white hover:border-amber-200 hover:shadow-sm transition-all duration-200">
                    <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-[#111727] text-sm mb-1">{label}</p>
                      <p className="text-slate-500 text-sm leading-relaxed">{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* 7 — Application Process */}
              <h2>Application Process (Step-by-Step)</h2>
              <p>
                The application process is designed for speed and can usually be completed online.
              </p>

              <div className="my-8 rounded-2xl bg-[#111727] overflow-hidden">
                <div className="p-7">
                  <p className="text-[10px] text-amber-400/70 font-bold uppercase tracking-widest mb-6">4-Step Application Process</p>
                  <div className="space-y-5">
                    {[
                      {
                        step: "01",
                        icon: FileText,
                        title: "Apply",
                        desc: "Fill out a simple online form with your business details and funding needs.",
                      },
                      {
                        step: "02",
                        icon: FileText,
                        title: "Submit Documents",
                        desc: "Upload your business ID, tax returns, and the last three months of credit card and bank statements.",
                      },
                      {
                        step: "03",
                        icon: BarChart3,
                        title: "Approval",
                        desc: "A funding officer reviews your capacity to repay based on your sales volume — not primarily your credit score.",
                      },
                      {
                        step: "04",
                        icon: DollarSign,
                        title: "Funding",
                        desc: "Once approved and the contract is signed, the funds are deposited into your business account, often within 48 hours.",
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

              {/* 8 — Common Mistakes */}
              <h2>Common Mistakes to Avoid</h2>

              <div className="my-6 space-y-4">
                {[
                  {
                    icon: AlertTriangle,
                    title: "Ignoring the Effective APR",
                    desc: "Always calculate the true cost of the capital to ensure your profit margins can handle the repayment burden.",
                    color: "red",
                  },
                  {
                    icon: XCircle,
                    title: "Using MCA for Long-Term Investments",
                    desc: "Using an MCA for a 5-year expansion is risky because of the high cost and short repayment terms. MCAs are best for short-term, high-ROI needs.",
                    color: "red",
                  },
                  {
                    icon: ShieldOff,
                    title: "Choosing the Wrong Provider",
                    desc: "Avoid providers that are not transparent about fees or that require you to switch your merchant processor unnecessarily.",
                    color: "red",
                  },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-4 p-5 rounded-2xl border border-red-100 bg-red-50/40 hover:border-red-200 transition-all duration-200">
                    <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon size={14} className="text-red-500" strokeWidth={1.8} />
                    </div>
                    <div>
                      <p className="font-bold text-red-800 text-sm mb-1">{title}</p>
                      <p className="text-red-700/70 text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* 9 — Tips to Choose Provider */}
              <h2>Tips to Choose the Right MCA Provider</h2>
              <p>
                When selecting a provider, look for transparency in pricing. A reputable provider will clearly state the factor rate, any origination fees, and the holdback percentage before you sign. Always read the contract carefully to check for hidden fees or restrictive terms.
              </p>

              <div className="my-6 rounded-2xl bg-[#111727] p-7 relative overflow-hidden">
                <div className="absolute inset-0 dot-pattern opacity-[0.04]" />
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
                <div className="relative z-10">
                  <p className="text-[10px] text-amber-400/70 font-bold uppercase tracking-widest mb-5">Provider Evaluation Checklist</p>
                  <div className="space-y-3">
                    {[
                      "Factor rate clearly disclosed before signing",
                      "Origination fees itemized and explained upfront",
                      "Holdback percentage stated in writing",
                      "No requirement to switch your merchant processor",
                      "No penalties for early repayment",
                      "No restrictions on business location or operating hours",
                      "Transparent total repayment amount",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <CheckCircle2 size={13} className="text-amber-400 flex-shrink-0" />
                        <span className="text-white/60 text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 10 — FAQs */}
              <h2>Frequently Asked Questions</h2>

              <div className="my-6 space-y-4">
                {[
                  {
                    q: "Is MCA a loan?",
                    a: "Technically, no. It is a purchase of future sales — not a loan. This distinction means it is not subject to traditional lending regulations or interest rate caps.",
                  },
                  {
                    q: "How fast can I get funding?",
                    a: "Most businesses can receive funds within 24 to 48 hours of approval — making it one of the fastest financing options available.",
                  },
                  {
                    q: "Does applying affect my credit score?",
                    a: "Applying usually involves a \"soft\" credit pull that doesn't hurt your score. However, defaulting on the agreement can damage your credit if the provider takes legal action.",
                  },
                  {
                    q: "Who should use MCA?",
                    a: "It is best for businesses with high credit card sales volume and an urgent, short-term need for cash who may not qualify for traditional bank loans.",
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
                    { label: "Category",  value: "Business Financing" },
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

              {/* MCA snapshot */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-4">MCA At a Glance</p>
                <div className="space-y-3">
                  {[
                    { label: "Funding Speed",    value: "24–48 hours" },
                    { label: "Holdback Rate",    value: "5% – 20% of sales" },
                    { label: "Factor Rate",      value: "1.1× – 1.5×" },
                    { label: "Effective APR",    value: "60% – 200%" },
                    { label: "Min. Revenue",     value: "$2,500–$5,000/mo" },
                    { label: "Min. Credit",      value: "500–600 score" },
                    { label: "Collateral",       value: "Not required" },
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
                    "MCA is a purchase of future sales — not a loan",
                    "Funding in as fast as 24–48 hours",
                    "Repayment tied to daily card sales volume",
                    "No fixed monthly payments or collateral needed",
                    "Effective APR can reach 60%–200%",
                    "Best for short-term, high-ROI needs only",
                    "Always verify factor rate and fees before signing",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2.5">
                      <CheckCircle2 size={13} className="text-amber-500 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-600 text-xs leading-relaxed">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Is MCA right for you */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-4">Is MCA Right for You?</p>
                <div className="space-y-2.5">
                  {[
                    { good: true,  label: "High daily card volume" },
                    { good: true,  label: "Short-term urgent need" },
                    { good: true,  label: "Can't qualify for bank loan" },
                    { good: false, label: "Long-term investment" },
                    { good: false, label: "Thin profit margins" },
                    { good: false, label: "Low credit card sales" },
                  ].map(({ good, label }) => (
                    <div key={label} className="flex items-center gap-2.5">
                      {good
                        ? <CheckCircle2 size={13} className="text-emerald-500 flex-shrink-0" />
                        : <XCircle size={13} className="text-red-400 flex-shrink-0" />
                      }
                      <span className="text-slate-600 text-xs">{label}</span>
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
                    Need Fast Business Funding?
                  </p>
                  <p className="text-white/40 text-xs leading-relaxed mb-5">
                    Our advisors will help you evaluate whether an MCA or an alternative financing option is the right fit for your business.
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
            Fast Business Funding
          </Badge>

          <h2 className="font-display text-4xl lg:text-5xl text-white leading-[1.1] mb-5">
            Need Capital Fast for
            <span className="block text-amber-400 mt-1">Your Small Business?</span>
          </h2>

          <p className="text-white/45 text-base leading-relaxed mb-10 max-w-lg mx-auto">
            Whether an MCA is the right fit or another product serves you better, our advisory team will evaluate your revenue profile and connect you with the best option — no obligation.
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
            <Link href="/solutions">
              <Button
                size="lg"
                variant="outline"
                className="border border-white/20 text-white/80 bg-transparent hover:bg-white/8 hover:border-white/40 hover:text-white rounded-xl text-base px-10 transition-all duration-300 h-14"
              >
                Explore All Financing Options
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
