// app/blogs/how-to-choose-the-right-sba-lender-for-your-business/page.tsx
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowRight, Clock, Calendar, ChevronRight,
  Zap, CheckCircle2, ArrowLeft, XCircle,
  AlertTriangle, HelpCircle, Building2, Users,
  Star, Shield, FileText, BarChart3, Search,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata = {
  title: "How to Choose the Right SBA Lender for Your Business | Vynra Capital",
  description:
    "Not all SBA lenders are created equal. Learn how to evaluate SBA lenders by experience, preferred lender status, industry expertise, communication, and loan terms to maximize your approval chances.",
};

export default function HowToChooseRightSBALenderPage() {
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
            <span className="text-white/50">SBA Loans</span>
          </nav>

          {/* Category + meta */}
          <div className="flex flex-wrap items-center gap-3 mb-7">
            <Badge
              variant="outline"
              className="border-amber-500/30 bg-amber-500/10 text-amber-400 text-[10px] uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1.5"
            >
              <Building2 size={9} />
              SBA Loans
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
            How to Choose the Right
            <span className="block text-amber-400 mt-1">SBA Lender for Your Business</span>
          </h1>

          <p className="text-white/55 text-lg leading-relaxed max-w-2xl">
            The SBA does not lend money directly — the lender makes the final credit decision. Your choice of SBA lender can mean the difference between a smooth approval and months of stalled paperwork.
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
                For many U.S. small business owners, there comes a point where growth requires a significant capital infusion. Whether you are a startup looking to launch, a service business expanding into a second location, or a retail shop seeking to refinance high-interest debt, Small Business Administration (SBA) loans are often the gold standard of financing. These government-backed loans offer lower down payments, longer repayment terms, and competitive interest rates compared to conventional commercial loans.
              </p>
              <p>
                However, a common misconception among entrepreneurs is that all SBA lenders are the same because they follow the same government guidelines. In reality, <strong>the SBA does not lend money directly</strong> — it provides a guarantee to the lender, who then manages the application and makes the final credit decision. Because of this, the SBA loan approval process and the ultimate success of your application depend heavily on the partner you choose.
              </p>

              {/* Key insight callout */}
              <div className="my-8 rounded-2xl bg-amber-50 border border-amber-100 p-6">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Star size={15} className="text-amber-600" />
                  </div>
                  <div>
                    <p className="text-[#111727] font-bold text-sm mb-1">Key Insight</p>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      The SBA does not lend money directly. It provides a government guarantee to the lender, who manages the application and makes the final credit decision. Your choice of lender is the single biggest variable in your approval outcome.
                    </p>
                  </div>
                </div>
              </div>

              {/* 1 — Why Lender Choice Matters */}
              <h2>Why the Choice of SBA Lender Matters More Than You Think</h2>
              <p>
                Choosing a lender is not just about finding the lowest interest rate; it is about finding a long-term financial partner who understands your business goals. Not all SBA lenders operate the same way, and their internal risk tolerances vary significantly. One bank might eagerly fund a restaurant acquisition, while another may view the hospitality industry as too risky.
              </p>
              <p>
                The right lender can directly impact your approval chances by structuring the deal to align with SBA requirements and your specific financial profile. Conversely, an inexperienced lender can lead you into "approval limbo," where excessive paperwork and slow communication stall your business momentum for months.
              </p>

              <div className="my-8 grid sm:grid-cols-2 gap-5">
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-6">
                  <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                    <CheckCircle2 size={11} /> Right Lender
                  </p>
                  <ul className="space-y-2.5">
                    {[
                      "Structures the deal to align with SBA guidelines",
                      "Advocates for your application in underwriting",
                      "Provides clear timelines and regular updates",
                      "Closes your loan on time without stalling momentum",
                    ].map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <CheckCircle2 size={12} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-red-100 bg-red-50/60 p-6">
                  <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                    <XCircle size={11} /> Wrong Lender
                  </p>
                  <ul className="space-y-2.5">
                    {[
                      "Leads to \"approval limbo\" with excessive paperwork",
                      "Slow communication stalls business momentum",
                      "Mishandles industry-specific underwriting nuances",
                      "Buried fees and unclear term disclosures",
                    ].map((c) => (
                      <li key={c} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <XCircle size={12} className="text-red-400 mt-0.5 flex-shrink-0" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 2 — Types of SBA Lenders */}
              <h2>Understanding Different Types of SBA Lenders</h2>
              <p>
                When researching the best SBA lenders in the USA, you will encounter several distinct categories of financial institutions, each with its own approach to risk and speed:
              </p>

              <div className="my-6 space-y-4">
                {[
                  {
                    icon: Building2,
                    title: "Traditional National and Regional Banks",
                    pros: "Most competitive interest rates and structured processes.",
                    cons: "Strictest SBA loan requirements — favor established businesses with strong cash flow and high credit scores.",
                    color: "amber",
                  },
                  {
                    icon: Users,
                    title: "Credit Unions",
                    pros: "More relationship-driven and personalized experience, especially if you are already a member.",
                    cons: "May have lower maximum loan amounts.",
                    color: "blue",
                  },
                  {
                    icon: Shield,
                    title: "Community Development Financial Institutions (CDFIs)",
                    pros: "Mission-driven lenders focused on underserved communities and newer businesses. More flexible with credit scores.",
                    cons: "May have slightly higher rates or longer processing times.",
                    color: "green",
                  },
                  {
                    icon: Zap,
                    title: "Online and Non-Bank Lenders",
                    pros: "Specialize in speed and accessibility — excellent for owners who need funding quickly.",
                    cons: "May charge higher fees than traditional institutions.",
                    color: "purple",
                  },
                ].map(({ icon: Icon, title, pros, cons }) => (
                  <div key={title} className="rounded-2xl border border-slate-100 bg-white overflow-hidden hover:border-amber-200 hover:shadow-sm transition-all duration-200">
                    <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100 bg-slate-50/60">
                      <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center flex-shrink-0">
                        <Icon size={15} className="text-amber-600" strokeWidth={1.8} />
                      </div>
                      <p className="font-bold text-[#111727] text-sm">{title}</p>
                    </div>
                    <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
                      <div className="px-6 py-4">
                        <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest mb-2">Strengths</p>
                        <p className="text-slate-500 text-sm leading-relaxed">{pros}</p>
                      </div>
                      <div className="px-6 py-4">
                        <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest mb-2">Limitations</p>
                        <p className="text-slate-500 text-sm leading-relaxed">{cons}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* 3 — SBA Experience & Industry */}
              <h2>The Importance of SBA Experience and Industry Understanding</h2>
              <p>
                Experience is a critical metric when evaluating a lender. You should prioritize lenders with a high volume of SBA loans, as this indicates they have dedicated SBA loan officers who understand the nuances of underwriting and guidelines.
              </p>
              <p>
                A lender who has successfully financed businesses in your sector — whether it is healthcare, manufacturing, or a franchise — will be more comfortable assessing your specific risks and may offer better loan structuring options. If a lender understands your business model, they can more effectively advocate for your application during the internal underwriting process.
              </p>

              <div className="my-6 rounded-2xl bg-[#111727] p-7 relative overflow-hidden">
                <div className="absolute inset-0 dot-pattern opacity-[0.04]" />
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
                <div className="relative z-10">
                  <div className="w-8 h-0.5 bg-amber-500 mb-5 rounded-full" />
                  <p className="text-white/75 text-sm leading-relaxed italic mb-4">
                    &ldquo;A lender experienced in your industry doesn't just process your loan — they advocate for it. They know which metrics underwriters will scrutinize and how to frame your application for the best outcome.&rdquo;
                  </p>
                  <p className="text-amber-500 text-xs font-semibold uppercase tracking-[0.15em]">Vynra Capital Advisory</p>
                </div>
              </div>

              {/* 4 — Preferred Lender */}
              <h2>Loan Processing Speed and the "Preferred Lender" Advantage</h2>
              <p>
                Timing is often critical in business decisions, such as securing a prime piece of real estate or closing a business acquisition. SBA loan approval timelines can range from 30 to 90 days, but you can significantly shorten this window by working with an <strong>SBA Preferred Lender (PLP)</strong>.
              </p>
              <p>
                The SBA grants Preferred Lender status to institutions with a proven track record of success. These lenders have the delegated authority to make final credit decisions without waiting for direct SBA approval for every file.
              </p>

              <div className="my-8 rounded-2xl bg-amber-50 border border-amber-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-amber-100">
                  <div className="flex items-center gap-2.5">
                    <Star size={14} className="text-amber-600" />
                    <p className="text-[10px] font-bold text-amber-600 uppercase tracking-widest">SBA Preferred Lender Program (PLP) Benefits</p>
                  </div>
                </div>
                <div className="p-6 grid sm:grid-cols-3 gap-4">
                  {[
                    { title: "Faster Approval",     desc: "Final credit decisions without waiting for direct SBA review on every file." },
                    { title: "Streamlined Process",  desc: "Fewer bureaucratic steps and reduced documentation requirements." },
                    { title: "Greater Certainty",    desc: "Clearer timelines and more predictable outcomes throughout." },
                  ].map(({ title, desc }) => (
                    <div key={title} className="bg-white rounded-xl p-5 border border-amber-100">
                      <CheckCircle2 size={14} className="text-amber-500 mb-3" />
                      <p className="font-bold text-[#111727] text-sm mb-1">{title}</p>
                      <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 5 — Transparency */}
              <h2>Transparency in Terms, Fees, and Communication</h2>
              <p>
                A trustworthy lender will provide a clear breakdown of all interest rates, packaging fees, and closing costs upfront. While SBA guidelines set maximum interest rates, lenders still have some discretion over the final terms.
              </p>
              <p>
                Effective communication is equally vital. The SBA process is documentation-intensive, requiring tax returns, financial statements, and projections. You need a responsive partner who provides regular updates and has a dedicated relationship manager to walk you through each step.
              </p>

              <div className="my-6 rounded-2xl border border-slate-100 overflow-hidden">
                <div className="bg-slate-50/80 px-6 py-4 border-b border-slate-100">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">What Transparency Looks Like</p>
                </div>
                <div className="divide-y divide-slate-100">
                  {[
                    { label: "Interest Rates",    value: "Clearly disclosed upfront, within SBA maximum limits." },
                    { label: "Packaging Fees",    value: "Itemized and explained before you commit." },
                    { label: "Closing Costs",     value: "Full breakdown provided at the Agreement in Principle stage." },
                    { label: "Communication",     value: "Dedicated relationship manager; regular status updates." },
                    { label: "Timeline",          value: "Realistic milestones communicated from day one." },
                  ].map(({ label, value }) => (
                    <div key={label} className="grid sm:grid-cols-[200px_1fr] gap-4 px-6 py-5 hover:bg-slate-50/50 transition-colors duration-150">
                      <p className="font-semibold text-[#111727] text-sm">{label}</p>
                      <p className="text-slate-500 text-sm leading-relaxed">{value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 6 — Flexibility */}
              <h2>Flexibility with Your Financial Profile</h2>
              <p>
                While SBA loan requirements generally call for a solid credit history (often a FICO score of 670 or higher), some lenders are more flexible than others. Some will weigh strong business cash flow or growth potential more heavily than a slightly lower personal credit score.
              </p>
              <p>Before applying, ensure you are "lender-ready" by preparing:</p>

              <div className="my-6 space-y-3">
                {[
                  { label: "Comprehensive Business Plan",       desc: "A detailed overview of your business model, market, and growth strategy." },
                  { label: "Financial Projections (3+ Years)", desc: "Detailed revenue, expense, and cash flow forecasts for at least three years." },
                  { label: "Industry Experience Documentation", desc: "Evidence of your background and expertise in the relevant sector." },
                  { label: "Collateral List",                   desc: "A list of available assets, though some SBA programs do not require collateral for every loan." },
                ].map(({ label, desc }) => (
                  <div key={label} className="flex items-start gap-4 p-5 rounded-2xl border border-slate-100 bg-white hover:border-amber-200 hover:shadow-sm transition-all duration-200">
                    <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center flex-shrink-0">
                      <FileText size={14} className="text-amber-600" strokeWidth={1.8} />
                    </div>
                    <div>
                      <p className="font-bold text-[#111727] text-sm mb-1">{label}</p>
                      <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* 7 — Reputation */}
              <h2>Evaluating Reputation and Track Record</h2>

              <div className="my-6 space-y-4">
                {[
                  {
                    title: "Ask for References or Case Studies",
                    desc: "Do not hesitate to request references or look for case studies on the lender's website that are relevant to your industry and deal type.",
                  },
                  {
                    title: "Check Online Reviews",
                    desc: "Platforms like the Better Business Bureau can reveal red flags such as hidden fees or a history of poor communication.",
                  },
                  {
                    title: "Ask About Your Deal Type",
                    desc: "Ask potential lenders about their specific success rate with your type of deal — especially if it involves a complex business acquisition.",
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

              {/* 8 — Common Mistakes */}
              <h2>Common Mistakes When Choosing an SBA Lender</h2>

              <div className="my-6 rounded-2xl bg-red-50 border border-red-100 p-7">
                <div className="flex items-start gap-3 mb-5">
                  <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle size={15} className="text-red-500" />
                  </div>
                  <p className="text-red-700 font-bold text-sm pt-1">Mistakes to Avoid</p>
                </div>
                <div className="space-y-4">
                  {[
                    {
                      title: "Focusing Only on the Interest Rate",
                      desc: "A slightly lower rate is worthless if the lender lacks the expertise to get the loan closed on time. Speed and competence matter more than basis points.",
                    },
                    {
                      title: "Submitting a Single Application",
                      desc: "Comparing 2–3 well-matched lenders allows you to evaluate which partner offers the best balance of speed, transparency, and personal fit.",
                    },
                    {
                      title: "Ignoring Industry Experience",
                      desc: "A lender unfamiliar with your sector may misjudge risk factors that are normal in your industry, leading to unnecessary rejections or delays.",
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

              {/* 9 — Decision Framework */}
              <h2>Making the Final Decision: A Practical Framework</h2>
              <p>
                To determine how to choose an SBA lender effectively, use the following four-point framework to evaluate your top candidates:
              </p>

              <div className="my-8 rounded-2xl bg-[#111727] overflow-hidden">
                <div className="p-7">
                  <p className="text-[10px] text-amber-400/70 font-bold uppercase tracking-widest mb-6">4-Point Lender Evaluation Framework</p>
                  <div className="space-y-5">
                    {[
                      {
                        step: "01",
                        icon: Star,
                        title: "Check PLP Status",
                        desc: "Is the lender part of the SBA Preferred Lender Program? PLP lenders can make final credit decisions without waiting for direct SBA approval.",
                      },
                      {
                        step: "02",
                        icon: BarChart3,
                        title: "Verify Volume and Niche",
                        desc: "Do they close a high volume of SBA loans, specifically in your industry? Volume indicates a dedicated team with deep underwriting experience.",
                      },
                      {
                        step: "03",
                        icon: Users,
                        title: "Assess Communication",
                        desc: "Are they responsive and transparent about timelines and fees? A dedicated relationship manager is a strong signal of a quality partner.",
                      },
                      {
                        step: "04",
                        icon: FileText,
                        title: "Compare Terms",
                        desc: "Do the interest rate, monthly payment, and lack of prepayment penalties align with your budget and exit timeline?",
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
                <div className="border-t border-white/10 px-7 py-5">
                  <div className="flex items-start gap-3">
                    <Search size={14} className="text-amber-400 mt-0.5 flex-shrink-0" />
                    <p className="text-white/40 text-sm leading-relaxed">
                      You can use the <strong className="text-white/60">SBA's Lender Match tool</strong> to find a list of potential partners who are interested in your specific business profile.
                    </p>
                  </div>
                </div>
              </div>

              {/* 10 — Conclusion */}
              <h2>Conclusion</h2>
              <p>
                An SBA loan is a powerful tool for achieving long-term financial stability and growth, but the experience is defined by the lender you choose. By prioritizing experience, Preferred Lender status, and industry expertise over just the lowest interest rate, you can navigate the complexities of the SBA process with confidence.
              </p>
              <p>
                Taking the time to select a supportive and knowledgeable banking partner ensures that you are not just getting a loan — you are building a foundation for your company's future success.
              </p>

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
                    { label: "Category",  value: "SBA Loans" },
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

              {/* Lender Types Quick Ref */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-4">Lender Types at a Glance</p>
                <div className="space-y-3">
                  {[
                    { label: "National Banks",  value: "Lowest rates, strictest criteria" },
                    { label: "Credit Unions",   value: "Relationship-driven, personalized" },
                    { label: "CDFIs",           value: "Flexible, underserved focus" },
                    { label: "Online Lenders",  value: "Fast, accessible, higher fees" },
                    { label: "PLP Status",      value: "Fastest approval pathway" },
                    { label: "Min. Credit",     value: "670+ FICO (varies by lender)" },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
                      <span className="text-slate-400 text-xs">{label}</span>
                      <span className="text-[#111727] font-semibold text-xs text-right max-w-[130px]">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key takeaways */}
              <div className="rounded-2xl border border-amber-100 bg-amber-50 p-6">
                <p className="text-[10px] text-amber-600 font-bold uppercase tracking-widest mb-4">Key Takeaways</p>
                <ul className="space-y-3">
                  {[
                    "SBA guarantees the loan — the lender makes final approval",
                    "Choose a Preferred Lender (PLP) for fastest processing",
                    "Industry experience matters as much as rate",
                    "Compare 2–3 lenders, not just one",
                    "Prepare business plan + 3-year projections upfront",
                    "Don't choose a lender based on rate alone",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2.5">
                      <CheckCircle2 size={13} className="text-amber-500 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-600 text-xs leading-relaxed">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Framework quick ref */}
              <div className="rounded-2xl border border-slate-100 bg-white p-6">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-4">4-Point Evaluation</p>
                <div className="space-y-3">
                  {[
                    { num: "01", label: "Check PLP Status" },
                    { num: "02", label: "Verify Volume & Niche" },
                    { num: "03", label: "Assess Communication" },
                    { num: "04", label: "Compare Terms" },
                  ].map(({ num, label }) => (
                    <div key={num} className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-amber-600 text-[10px] font-bold">{num}</span>
                      </div>
                      <span className="text-[#111727] text-xs font-semibold">{label}</span>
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
                    Need an SBA Loan?
                  </p>
                  <p className="text-white/40 text-xs leading-relaxed mb-5">
                    Our advisors will match you with the right SBA lender for your business type, industry, and timeline — no obligation.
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
            Find Your SBA Lender
          </Badge>

          <h2 className="font-display text-4xl lg:text-5xl text-white leading-[1.1] mb-5">
            Let Us Match You with the
            <span className="block text-amber-400 mt-1">Right SBA Lender</span>
          </h2>

          <p className="text-white/45 text-base leading-relaxed mb-10 max-w-lg mx-auto">
            Our advisory team will evaluate your business profile, industry, and timeline to connect you with the most appropriate SBA lender — no credit pull, no obligation.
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
            <Link href="/solutions/sba-loans">
              <Button
                size="lg"
                variant="outline"
                className="border border-white/20 text-white/80 bg-transparent hover:bg-white/8 hover:border-white/40 hover:text-white rounded-xl text-base px-10 transition-all duration-300 h-14"
              >
                View SBA Loan Details
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
