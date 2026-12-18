// app/page.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  ArrowRight, Shield, Network, Layers, Zap, CheckCircle2,
  Building2, Landmark, TrendingUp, Briefcase, Home, Users,
  BarChart3, DollarSign, FileCheck, Clock,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

// ── useCountUp Hook ──
function useCountUp(target: number, duration = 2000, active = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    const tick = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setCount(Math.floor(p * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, duration, active]);
  return count;
}

// ── Stat Card ──
function StatCard({ value, suffix, label, active }: { value: number; suffix: string; label: string; active: boolean }) {
  const count = useCountUp(value, 1800, active);
  return (
    <div className="text-center group">
      <p className="text-5xl font-bold text-[#111727] tracking-tight">
        {count}<span className="text-amber-600">{suffix}</span>
      </p>
      <p className="text-xs text-slate-400 mt-2 font-semibold uppercase tracking-widest">{label}</p>
    </div>
  );
}

// ── Pillar Card ──
function PillarCard({ icon: Icon, title, desc }: { icon: React.ElementType; title: string; desc: string }) {
  return (
    <Card className="group border border-slate-100 shadow-none hover:shadow-lg hover:border-amber-200 transition-all duration-300 hover:-translate-y-1 bg-white rounded-2xl">
      <CardContent className="p-7">
        <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 mb-5 group-hover:bg-[#111727] group-hover:text-amber-400 transition-colors duration-300">
          <Icon size={22} strokeWidth={1.8} />
        </div>
        <h3 className="font-bold text-[#111727] text-base mb-3 leading-snug">{title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
      </CardContent>
    </Card>
  );
}

// ── Category Card ──
function CategoryCard({ icon: Icon, title, desc, href }: { icon: React.ElementType; title: string; desc: string; href: string }) {
  return (
    <Link href={href} className="block group h-full">
      <Card className="border border-slate-100 shadow-none hover:shadow-xl hover:border-amber-200 transition-all duration-300 hover:-translate-y-1 bg-white rounded-2xl h-full">
        <CardContent className="p-7 flex flex-col h-full">
          <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 mb-5 group-hover:bg-[#111727] group-hover:text-amber-400 transition-colors duration-300">
            <Icon size={22} strokeWidth={1.8} />
          </div>
          <h3 className="font-bold text-[#111727] text-lg mb-2 leading-snug">{title}</h3>
          <p className="text-slate-500 text-sm leading-relaxed flex-1">{desc}</p>
          <span className="inline-flex items-center gap-1 mt-5 text-amber-700 text-xs font-semibold group-hover:gap-2 transition-all duration-200">
            Explore <ArrowRight size={12} />
          </span>
        </CardContent>
      </Card>
    </Link>
  );
}

// ── Solution Card ──
function SolutionCard({ icon: Icon, title, slug, range, term, items }: {
  icon: React.ElementType; title: string; slug: string; range: string; term: string; items: string[];
}) {
  return (
    <Card className="group border border-slate-100 shadow-none hover:shadow-xl hover:border-amber-200 transition-all duration-300 hover:-translate-y-1 bg-white rounded-2xl overflow-hidden">
      <CardContent className="p-7">
        <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 mb-5 group-hover:bg-amber-600 group-hover:text-white transition-colors duration-300">
          <Icon size={22} strokeWidth={1.8} />
        </div>
        <h3 className="font-bold text-[#111727] text-lg mb-1">{title}</h3>
        <div className="flex gap-3 mb-4">
          <span className="inline-flex items-center gap-1 text-[10px] text-amber-700 bg-amber-50 border border-amber-100 rounded-full px-2 py-0.5 font-semibold">
            <DollarSign size={9} />{range}
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] text-slate-500 bg-slate-50 border border-slate-100 rounded-full px-2 py-0.5 font-semibold">
            <BarChart3 size={9} />{term}
          </span>
        </div>
        <ul className="space-y-2.5">
          {items.map(item => (
            <li key={item} className="flex items-center gap-2.5 text-sm text-slate-500">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />{item}
            </li>
          ))}
        </ul>
        <div className="mt-6 pt-5 border-t border-slate-100">
          <Link href={`/solutions/${slug}`}>
            <Button variant="ghost" size="sm" className="text-[#111727] hover:text-amber-600 p-0 h-auto font-semibold [&]:group-btn">
              Learn More <ArrowRight size={14} className="ml-2 group-[.group-btn]:translate-x-1 transition-transform duration-200" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

// ── Process Step ──
function ProcessStep({ step, title, desc, last = false }: { step: string; title: string; desc: string; last?: boolean }) {
  return (
    <div className="flex gap-6">
      <div className="flex flex-col items-center">
        <div className="w-14 h-14 rounded-2xl bg-[#111727] flex items-center justify-center flex-shrink-0">
          <span className="text-amber-400 text-lg font-bold">{step}</span>
        </div>
        {!last && <div className="w-px flex-1 bg-slate-200 mt-4 mb-0 min-h-[40px]" />}
      </div>
      <div className="pb-10">
        <h3 className="font-bold text-[#111727] text-lg mb-2">{title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed max-w-sm">{desc}</p>
      </div>
    </div>
  );
}

// ── Main Page Component ──
export default function VynraCapitalHomePage() {
  const [statsActive, setStatsActive] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const goToSubmit = () => router.push("/submit-a-deal");

  useEffect(() => {
    document.title = "Real Estate Financing & Capital Advisory | Vynra Capital";

    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "Vynra Capital structures real estate financing for investors, developers, and commercial property owners—from DSCR and renovation loans to multifamily, retail, industrial, and development transactions up to $20MM+.";

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = "https://vynracapital.com/";

    const obs = new IntersectionObserver(
      (e) => { if (e[0].isIntersecting) setStatsActive(true); },
      { threshold: 0.3 }
    );
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  const primaryCategories = [
    {
      icon: TrendingUp,
      title: "DSCR & Rental Property Loans",
      href: "/solutions/dscr-loans",
      desc: "Property cash-flow financing for rental investors.",
    },
    {
      icon: Landmark,
      title: "Acquisition & Renovation",
      href: "/solutions/fix-and-flip-loans",
      desc: "Fix-and-Flip, Fix-and-Hold, renovation and hard-money execution.",
    },
    {
      icon: Building2,
      title: "Commercial Real Estate",
      href: "/solutions/commercial-purchase-loans",
      desc: "Small-balance and larger multifamily, retail, industrial and mixed-use transactions.",
    },
    {
      icon: Zap,
      title: "Development & Construction",
      href: "/solutions/construction-loans",
      desc: "Ground-up, horizontal development, completion and transitional capital.",
    },
  ];

  const additionalSolutions = [
    {
      icon: Building2,
      title: "SBA Financing",
      slug: "sba-loans",
      range: "150K–5M",
      term: "Up to 25 yrs",
      items: ["Business acquisition financing", "Owner-occupied real estate", "Working capital & expansion", "Government-backed stability"],
    },
    {
      icon: Briefcase,
      title: "Working Capital & MCA Solutions",
      slug: "merchant-cash-advances",
      range: "25K–2M+",
      term: "3–18 months",
      items: ["Revenue-based approval", "Fund in 24–48 hours", "No fixed monthly payments", "Minimal documentation"],
    },
  ];

  const pillars = [
    { icon: Shield, title: "Experience That Reduces Risk", desc: "Two decades of hands-on transaction structuring for real estate investors — helping minimize deal friction at every stage." },
    { icon: Network, title: "Deep Capital Access", desc: "Relationships spanning banks, non-bank lenders, hedge funds, insurance funds, and institutional capital providers nationwide." },
    { icon: Layers, title: "Strategic Structuring", desc: "Every transaction is evaluated for approval and for how it impacts refinancing options, future leverage, and long-term positioning." },
    { icon: Zap, title: "Speed with Discipline", desc: "We move decisively when time matters, while maintaining institutional-level underwriting standards throughout." },
  ];

  const whoWeHelp = [
    "Real Estate Investors", "Business Owners", "Builders & Developers",
    "Commercial Brokers", "Real Estate Agents", "Loan Officers",
    "CPAs & Advisors", "Growing Enterprises",
  ];

  const recentTransactions = [
    { type: "Commercial", amount: "$15MM", property: "Shopping Center Financing", location: "New York", closed: "Shopping Center" },
    { type: "Development", amount: "$6.5MM", property: "72-Unit Residential Development", location: "Glen Cove, NY", closed: "Residential Development" },
    { type: "Development", amount: "$3.5MM", property: "PUD Development Financing", location: "Orlando, FL", closed: "PUD Development" },
    { type: "Acquisition", amount: "$3MM", property: "Six Light-Industrial Properties Acquisition", location: "Long Island, NY", closed: "Light Industrial" },
    { type: "Commercial", amount: "$2.3MM", property: "Multifamily Cash-Out Refinance", location: "Location as verified", closed: "Multifamily" },
    { type: "Commercial", amount: "$1.6MM", property: "Mixed-Use Financing", location: "Location as verified", closed: "Mixed-Use" },
    { type: "Fix & Flip", amount: "$700,000", property: "Fix-and-Flip Hold Financing", location: "Flushing, NY", closed: "2-Family Rehab" },
    { type: "DSCR Investor Loan", amount: "$700,000", property: "Seasonal Rental DSCR Loan", location: "Bergen County, NJ", closed: "30-yr Fixed" },
    { type: "DSCR Investor Loan", amount: "$150,000", property: "DSCR Equity Access Loan", location: "Atlanta, GA", closed: "Rental Property" },
    { type: "Blanket Hard Money", amount: "$300,000", property: "Blanket Hard Money Loan", location: "Boynton Beach, FL", closed: "Closed in 12 Days" },
    { type: "SBA Financing", amount: "$350,000", property: "SBA Business Acquisition Loan", location: "Virginia Beach, VA", closed: "Tire Shop Acquisition" },
    { type: "Working Capital", amount: "$45,000", property: "Restaurant Cash Advance", location: "Chesapeake, VA", closed: "Funded in 48hrs" },
  ];

  const faqs = [
    { q: "What is a DSCR loan and who qualifies?", a: "A DSCR loan qualifies based on the income generated by the rental property rather than personal income. Investors with DSCR-positive properties can often qualify for purchase, rate-and-term refinance, and cash-out financing without traditional income verification." },
    { q: "Can I do a cash-out refinance on an investment property?", a: "Yes. Bridge and DSCR cash-out products can unlock equity from qualifying investment properties to fund acquisitions, renovations, property stabilization, or new investment opportunities when timing matters more than a conventional lender timeline." },
    { q: "How much leverage is available for a fix-and-flip?", a: "Leverage depends on the deal, experience, liquidity, and the after-repair value of the property. Many programs support purchase plus renovation financing and can go up to 75% ARV subject to underwriting and borrower qualifications." },
    { q: "Are there financing programs for first-time investors?", a: "Yes. We work with first-time and experienced investors, including programs that support purchase-and-rehab strategies, lower down payment structures, and flexible underwriting for buyers who have clear project plans and sufficient liquidity." },
    { q: "How quickly can a deal close?", a: "Many short-term and bridge programs can move quickly, with preliminary options sometimes available within 24–48 hours and closings based largely on collateral, equity, and the project plan rather than a traditional bank timeline." },
    { q: "Do credit profile or personal income requirements matter?", a: "They matter differently by program. DSCR and many bridge strategies are more focused on property performance and equity, while other programs may consider credit and liquidity as part of underwriting. We structure options around your deal profile and goals." },
    { q: "Do you finance multifamily and blanket loan structures?", a: "Yes. We offer 1-4 unit and multifamily options, including portfolio and blanket lending structures for investors seeking efficient leverage across multiple properties or assets." },
    { q: "When does a credit pull happen?", a: "Credit is typically pulled during the formal underwriting stage once we know which lender or product fits your deal. Some preliminary reviews can occur before a full credit pull depending on the program and the information provided." },
  ];

  const trustSignals = [
    { label: "20 Years Experience" },
    { label: "500+ Career Transaction Experience" },
    { label: "$2B Capital Structured" },
    { label: "50+ Lending Partners" },
    { label: "No Credit Impact to Inquire" },
    { label: "Preliminary options may be available within 24–48 hours" },
  ];

  return (
    <div className="min-h-screen bg-white antialiased">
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

      {/* ── HERO ── */}
      <section className="hero-bg relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-amber-500/5 blur-[100px]" />
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 rounded-full bg-blue-600/5 blur-3xl" />
        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-amber-500/50 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-24 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="outline" className="border-white/20 bg-white/10 text-white/70 text-[10px] uppercase tracking-widest px-4 py-1.5 mb-8 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-2 animate-pulse inline-block" />
                REAL ESTATE FINANCING &amp; CAPITAL ADVISORY
              </Badge>

              <h1 className="font-display text-5xl lg:text-6xl xl:text-[4.5rem] text-white leading-[1.07] mb-6">
                Financing for Investment Properties, Commercial Real Estate
                <span className="block text-amber-400 mt-1">&amp; Development.</span>
              </h1>

              <p className="text-white/60 text-lg leading-relaxed mb-6 max-w-lg">
                Vynra Capital structures financing for real estate investors, developers and commercial property
                owners—from DSCR and renovation loans to multifamily, retail, industrial and development transactions.
              </p>

              <div className="flex items-center gap-2 mb-10">
                <Clock size={14} className="text-amber-500 flex-shrink-0" />
                <span className="text-amber-400/80 text-sm font-medium">
                  $100,000 to $20MM+ | Purchase, refinance and cash-out | Bank, private and institutional capital
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="gold-btn text-white font-semibold rounded-xl px-8 h-13 text-base hover:shadow-lg hover:shadow-amber-600/25 transition-all duration-300 group" onClick={goToSubmit}>
                  Discuss Your Deal <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </Button>
                <Button size="lg" variant="outline" className="border-white/25 text-white bg-transparent hover:bg-white/10 hover:border-white/50 hover:text-white rounded-xl px-8 h-13 text-base transition-all duration-300" onClick={goToSubmit}>
                  Submit Financing Request
                </Button>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3">
                {["20 Years Experience", "2B+ Capital Structured", "500+ Career Transaction Experience", "50+ Capital Partners"].map(t => (
                  <div key={t} className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-amber-500 flex-shrink-0" />
                    <span className="text-white/55 text-sm">{t}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden lg:block relative h-[520px]">
              <Card className="absolute top-6 left-4 right-4 bg-white/8 backdrop-blur-xl border border-white/15 rounded-2xl shadow-none">
                <CardContent className="p-8">
                  <p className="text-white/40 text-[10px] uppercase tracking-widest mb-3">Capital Structure Overview</p>
                  <p className="font-display text-white text-2xl mb-7">Multi-Source Financing<br />Approach</p>
                  <div className="space-y-4">
                    {[
                      { label: "Senior Debt — Bank / SBA", pct: 60, color: "#d97706" },
                      { label: "Bridge & Transitional", pct: 25, color: "#3b82f6" },
                      { label: "Private & Institutional", pct: 15, color: "#10b981" },
                    ].map(({ label, pct, color }) => (
                      <div key={label}>
                        <div className="flex justify-between text-xs text-white/50 mb-1.5">
                          <span>{label}</span>
                          <span className="font-semibold" style={{ color }}>{pct}%</span>
                        </div>
                        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${pct}%`, background: color }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="absolute bottom-0 left-0 right-16 bg-amber-600 border-0 rounded-2xl shadow-none">
                <CardContent className="p-5 flex gap-6">
                  {[{ v: "$100K–$20MM+", l: "Deal Range" }, { v: "500+", l: "Career Transactions" }, { v: "20+", l: "Years" }].map(({ v, l }) => (
                    <div key={l}>
                      <p className="text-white font-bold text-xl">{v}</p>
                      <p className="text-amber-100/70 text-xs mt-0.5">{l}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="absolute top-2 right-0 w-24 bg-[#111727] border border-white/15 rounded-xl shadow-none">
                <CardContent className="p-3 text-center">
                  <p className="text-amber-400 text-lg font-bold">$20MM+</p>
                  <p className="text-white/50 text-[10px] mt-1 leading-tight">Deal Capacity</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
          <svg viewBox="0 0 1440 64" fill="white" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full">
            <path d="M0,64 C360,0 1080,0 1440,64 L1440,64 L0,64 Z" />
          </svg>
        </div>
      </section>

      {/* ── FOUR PRIMARY FINANCING-CATEGORY CARDS ── */}
      <section className="py-20 bg-white" aria-label="Primary financing categories">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge variant="outline" className="border-amber-200 text-amber-700 bg-amber-50 text-[10px] uppercase tracking-widest mb-4">
              Financing Solutions
            </Badge>
            <h2 className="font-display text-4xl lg:text-5xl text-[#111727] leading-tight">
              Financing by Property Strategy.
            </h2>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto leading-relaxed">
              Start with the financing need and property strategy — DSCR, renovation, commercial, or development.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {primaryCategories.map((c) => <CategoryCard key={c.href} {...c} />)}
          </div>
        </div>
      </section>

      {/* ── TRUST SIGNALS BAR ── */}
      <section className="py-5 bg-[#111727] border-b border-white/8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {trustSignals.map(({ label }) => (
              <div key={label} className="flex items-center gap-2">
                <CheckCircle2 size={13} className="text-amber-500 flex-shrink-0" />
                <span className="text-white/60 text-xs font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REPRESENTATIVE TRANSACTIONS ── */}
      <section className="py-24 bg-[#111727] relative overflow-hidden" id="recent-closings">
        <div className="absolute inset-0 dot-pattern opacity-[0.04]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-14 gap-6">
            <div>
              <Badge variant="outline" className="border-amber-500/30 text-amber-400 bg-amber-500/10 text-[10px] uppercase tracking-widest mb-4">
                Representative Transactions
              </Badge>
              <h2 className="font-display text-4xl lg:text-5xl text-white leading-tight">
                Commercial, Development<br />&amp; Investor Financing — Closed.
              </h2>
            </div>
            <p className="text-white/35 text-sm max-w-sm leading-relaxed">
              Representative transactions include financing structured through Vynra Capital and the principal&rsquo;s
              previous banking, brokerage and private-capital relationships. Transaction details are illustrative and
              subject to confidentiality.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentTransactions.slice(0, 6).map(deal => (
              <div key={`${deal.amount}-${deal.type}`} className="border border-white/10 hover:border-amber-500/40 bg-white/5 hover:bg-white/8 rounded-2xl p-6 transition-all duration-300 group">
                <div className="flex items-center gap-2 mb-4">
                  <FileCheck size={14} className="text-amber-500 flex-shrink-0" />
                  <span className="text-amber-400 text-[10px] font-semibold uppercase tracking-widest">{deal.type}</span>
                </div>
                <p className="font-display text-white text-3xl font-bold mb-1">{deal.amount}</p>
                <p className="text-white/50 text-sm mb-3">{deal.property}</p>
                <div className="flex items-center justify-between text-[11px] text-white/30 border-t border-white/8 pt-3 mt-3">
                  <span>{deal.location}</span>
                  <span>{deal.closed}</span>
                </div>
              </div>
            ))}
          </div>
          <details className="mt-8 border-t border-white/10 pt-5">
            <summary className="cursor-pointer text-sm font-semibold text-white/60 hover:text-amber-400">Other recent financing examples</summary>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
              {recentTransactions.slice(6).map(deal => (
                <div key={`${deal.amount}-${deal.type}`} className="border border-white/10 bg-white/5 rounded-2xl p-6">
                  <p className="text-amber-400 text-[10px] font-semibold uppercase tracking-widest mb-3">{deal.type}</p>
                  <p className="font-display text-white text-2xl font-bold mb-1">{deal.amount}</p>
                  <p className="text-white/50 text-sm">{deal.property}</p>
                  <p className="text-white/30 text-[11px] mt-3">{deal.location} · {deal.closed}</p>
                </div>
              ))}
            </div>
          </details>
        </div>
      </section>

      {/* ── WHY VYNRA ── */}
      <section className="py-24 bg-slate-50/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[460px] rounded-3xl overflow-hidden bg-[#111727] flex items-center justify-center">
              <div className="absolute inset-0 dot-pattern opacity-[0.07]" />
              <div className="absolute inset-0 bg-gradient-to-br from-[#111727] via-[#1a2236] to-[#111727]" />
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
              <div className="relative z-10 text-center px-10">
                <div className="w-12 h-0.5 bg-amber-500 mx-auto mb-7 rounded-full" />
                <p className="font-display text-white text-2xl leading-relaxed italic">
                  &ldquo;We don&rsquo;t simply place loans. We structure financing designed to strengthen your position today while preparing you for what comes next.&rdquo;
                </p>
                <div className="w-12 h-0.5 bg-amber-500 mx-auto mt-7 rounded-full" />
                <p className="text-amber-500 text-xs font-semibold mt-6 uppercase tracking-[0.2em]">Vynra Capital</p>
              </div>
            </div>

            <div>
              <Badge variant="outline" className="border-amber-200 text-amber-700 bg-amber-50 text-[10px] uppercase tracking-widest mb-4">
                Why Vynra
              </Badge>
              <h2 className="font-display text-4xl lg:text-5xl text-[#111727] leading-tight mb-6">
                Capital-Source Reach.<br />Structuring Discipline.
              </h2>
              <div className="space-y-4 text-slate-500 text-base leading-relaxed">
                <p>Vynra Capital helps real estate investors, developers, and commercial property owners access financing structured for the deal in front of them and the portfolio they&rsquo;re building.</p>
                <p>We&rsquo;re not a direct lender. We work with 50+ banks, private lenders, hedge funds, and institutional capital sources to find and place the optimal loan — backed by 20 years of real deal experience.</p>
                <p>Whether you need DSCR financing for rentals, purchase-and-renovation capital for a flip, bridge capital for a commercial acquisition, or ground-up development financing — we handle the structure, placement, and closing.</p>
              </div>
              <Separator className="my-8" />
              <div className="flex gap-8">
                {[{ v: "Banks", l: "Traditional Lenders" }, { v: "Hedge Funds", l: "Alternative Capital" }, { v: "Private", l: "Institutional Sources" }].map(({ v, l }) => (
                  <div key={v}>
                    <p className="text-[#111727] font-bold text-sm">{v}</p>
                    <p className="text-slate-400 text-xs mt-0.5">{l}</p>
                  </div>
                ))}
              </div>
              <Link href="/about">
                <Button variant="link" className="mt-8 p-0 text-[#111727] font-semibold group hover:text-amber-600 hover:no-underline transition-colors">
                  Learn Our Story <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUE PILLARS ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="outline" className="border-amber-200 text-amber-700 bg-amber-50 text-[10px] uppercase tracking-widest mb-4">
              Why Vynra Capital
            </Badge>
            <h2 className="font-display text-4xl lg:text-5xl text-[#111727] leading-tight">
              Built for Complex<br />Real Estate Capital.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map(p => <PillarCard key={p.title} {...p} />)}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section ref={statsRef} className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
            <StatCard value={20} suffix="+" label="Years of Experience" active={statsActive} />
            <StatCard value={500} suffix="+" label="Career Transactions" active={statsActive} />
            <StatCard value={2} suffix="B+" label="Capital Structured" active={statsActive} />
            <StatCard value={50} suffix="+" label="Capital Partners" active={statsActive} />
          </div>
        </div>
      </section>

      {/* ── LOAN COMPARISON ── */}
      <section className="py-24 bg-white" id="solutions">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
            <div>
              <Badge variant="outline" className="border-amber-200 text-amber-700 bg-amber-50 text-[10px] uppercase tracking-widest mb-4">
                Compare Financing Paths
              </Badge>
              <h2 className="font-display text-4xl lg:text-5xl text-[#111727] leading-tight max-w-xl">
                Which Financing Path Fits Your Deal?
              </h2>
            </div>
            <p className="text-slate-500 text-sm max-w-md leading-relaxed">
              Start with the financing need and property strategy, then compare how each solution is structured.
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-[#111727] text-white">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">Solution</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Best suited for</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Financing focus</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Explore</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white text-slate-600">
                <tr>
                  <th scope="row" className="px-6 py-4 font-semibold text-[#111727]">DSCR &amp; Rental Property Loans</th>
                  <td className="px-6 py-4">Rental property purchases and refinances</td>
                  <td className="px-6 py-4">Property cash flow, not personal income</td>
                  <td className="px-6 py-4"><Link className="font-semibold text-amber-700 hover:text-amber-800" href="/solutions/dscr-loans">DSCR options <ArrowRight size={13} className="inline ml-1" /></Link></td>
                </tr>
                <tr>
                  <th scope="row" className="px-6 py-4 font-semibold text-[#111727]">Acquisition &amp; Renovation</th>
                  <td className="px-6 py-4">Fix-and-Flip, Fix-and-Hold, renovation projects</td>
                  <td className="px-6 py-4">Purchase, rehab draws, and exit strategy</td>
                  <td className="px-6 py-4"><Link className="font-semibold text-amber-700 hover:text-amber-800" href="/solutions/fix-and-flip-loans">Renovation financing <ArrowRight size={13} className="inline ml-1" /></Link></td>
                </tr>
                <tr>
                  <th scope="row" className="px-6 py-4 font-semibold text-[#111727]">Bridge &amp; Transitional</th>
                  <td className="px-6 py-4">Acquisitions, repositioning, maturing debt</td>
                  <td className="px-6 py-4">Property equity and defined exit strategy</td>
                  <td className="px-6 py-4"><Link className="font-semibold text-amber-700 hover:text-amber-800" href="/solutions/hard-money-loans">Bridge options <ArrowRight size={13} className="inline ml-1" /></Link></td>
                </tr>
                <tr>
                  <th scope="row" className="px-6 py-4 font-semibold text-[#111727]">Commercial Real Estate</th>
                  <td className="px-6 py-4">Small-balance and larger commercial transactions</td>
                  <td className="px-6 py-4">Multifamily, retail, industrial, mixed-use</td>
                  <td className="px-6 py-4"><Link className="font-semibold text-amber-700 hover:text-amber-800" href="/solutions/commercial-purchase-loans">Commercial options <ArrowRight size={13} className="inline ml-1" /></Link></td>
                </tr>
                <tr>
                  <th scope="row" className="px-6 py-4 font-semibold text-[#111727]">Development &amp; Construction</th>
                  <td className="px-6 py-4">Ground-up, PUDs, completion, transitional</td>
                  <td className="px-6 py-4">Land, draws, and build completion</td>
                  <td className="px-6 py-4"><Link className="font-semibold text-amber-700 hover:text-amber-800" href="/solutions/construction-loans">Development options <ArrowRight size={13} className="inline ml-1" /></Link></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── PROFESSIONAL PARTNER NETWORK ── */}
      <section className="py-24 bg-[#111727] relative overflow-hidden" id="partners">
        <div className="absolute inset-0 dot-pattern opacity-[0.04]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge variant="outline" className="border-amber-500/30 text-amber-400 bg-amber-500/10 text-[10px] uppercase tracking-widest mb-4">
              Professional Partner Network
            </Badge>
            <h2 className="font-display text-4xl lg:text-5xl text-white leading-tight mb-5">
              Financing Support for Your<br />Clients and Transactions.
            </h2>
            <p className="text-white/50 max-w-2xl mx-auto leading-relaxed">
              The Vynra Capital Partner Network connects real estate and financial professionals with financing
              resources for investment properties, commercial acquisitions, development projects and time-sensitive
              transactions.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {[
              { icon: Building2, title: "Commercial Real Estate Professionals", href: "/partners/commercial-real-estate-professionals" },
              { icon: Home, title: "Residential Real Estate Professionals", href: "/partners/residential-real-estate-professionals" },
              { icon: Briefcase, title: "Loan Officers & Mortgage Professionals", href: "/partners/loan-officers" },
              { icon: Users, title: "Professional Advisors", href: "/partners/professional-advisors" },
            ].map(({ icon: Icon, title, href }) => (
              <Link
                key={href}
                href={href}
                className="group block border border-white/10 hover:border-amber-500/40 bg-white/5 hover:bg-white/8 rounded-2xl p-6 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400 mb-4 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300">
                  <Icon size={18} strokeWidth={1.8} />
                </div>
                <h3 className="text-white font-semibold text-sm leading-snug mb-2">{title}</h3>
                <span className="text-amber-400/70 text-xs font-medium group-hover:text-amber-400 inline-flex items-center gap-1">
                  Learn More <ArrowRight size={11} />
                </span>
              </Link>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="gold-btn text-white font-semibold rounded-xl px-8 h-13 text-base group" onClick={goToSubmit}>
              Submit a Client Opportunity <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
            </Button>
            <Link href="/partners">
              <Button size="lg" variant="outline" className="border-white/25 text-white bg-transparent hover:bg-white/10 hover:border-white/50 hover:text-white rounded-xl px-8 h-13 text-base transition-all duration-300">
                Join the Partner Network
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-24 bg-slate-50/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="outline" className="border-amber-200 text-amber-700 bg-amber-50 text-[10px] uppercase tracking-widest mb-4">
                Our Process
              </Badge>
              <h2 className="font-display text-4xl lg:text-5xl text-[#111727] leading-tight mb-4">
                From Application<br />to Funded — Fast.
              </h2>
              <p className="text-slate-500 leading-relaxed mb-10">
                Getting funded shouldn&rsquo;t be complicated. We handle the structure, lender matching, and submission so you focus on your deal, not the paperwork.
              </p>
              <Button size="lg" className="gold-btn text-white rounded-xl font-semibold group hover:shadow-lg hover:shadow-amber-500/20 transition-all duration-300" onClick={goToSubmit}>
                Discuss Your Deal <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </Button>
            </div>
            <div className="lg:pl-8">
              <ProcessStep step="01" title="Intake & Discovery" desc="We begin with a direct conversation about your project, timeline, and financing objectives — no forms, no friction." />
              <ProcessStep step="02" title="Capital Assessment" desc="We evaluate your deal across our full network — banks, private lenders, bridge funds — to identify the optimal structure." />
              <ProcessStep step="03" title="Structuring & Placement" desc="We structure the transaction to maximize approval probability while protecting your long-term flexibility." />
              <ProcessStep step="04" title="Execution & Close" desc="We manage the process from term sheet to funding — coordinating lenders, legal, and all parties to close efficiently." last />
            </div>
          </div>
        </div>
      </section>

      {/* ── WHO WE HELP ── */}
      <section className="py-24 bg-slate-50/60 relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="outline" className="border-amber-200 text-amber-700 bg-amber-50 text-[10px] uppercase tracking-widest mb-4">
              Our Clients
            </Badge>
            <h2 className="font-display text-4xl lg:text-5xl text-[#111727] leading-tight">Who We Help Get Funded.</h2>
            <p className="text-slate-500 mt-5 max-w-lg mx-auto leading-relaxed">
              Whether you&rsquo;re buying your first investment property or managing a multi-asset portfolio, we find the right financing structure for your goals.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {whoWeHelp.map(role => (
              <div key={role} className="border border-slate-200 hover:border-amber-300 bg-white hover:bg-amber-50 rounded-xl px-5 py-5 text-center transition-all duration-300 cursor-default group shadow-none hover:shadow-sm">
                <p className="text-slate-500 group-hover:text-[#111727] text-sm font-medium transition-colors duration-200">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge variant="outline" className="border-amber-200 text-amber-700 bg-amber-50 text-[10px] uppercase tracking-widest mb-4">
              Common Questions
            </Badge>
            <h2 className="font-display text-4xl lg:text-5xl text-[#111727] leading-tight">
              Real Estate Financing<br />Questions Answered.
            </h2>
            <p className="text-slate-500 mt-5 max-w-lg mx-auto leading-relaxed">
              Clear answers to the most common questions about DSCR, cash-out, fix-and-flip leverage, investor experience, and closing timelines.
            </p>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border border-slate-100 bg-white rounded-2xl px-6 shadow-none data-[state=open]:border-amber-200 transition-colors duration-200">
                <AccordionTrigger className="text-[#111727] font-semibold text-base py-5 hover:no-underline hover:text-amber-700 text-left transition-colors duration-200">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-slate-500 text-sm leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ── ADDITIONAL BUSINESS FINANCING ── */}
      <section className="py-16 bg-slate-50/80 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mb-10 text-center">
            <Badge variant="outline" className="border-amber-200 text-amber-700 bg-amber-50 text-[10px] uppercase tracking-widest mb-4">
              Additional Business Financing
            </Badge>
            <h2 className="font-display text-4xl lg:text-5xl text-[#111727] leading-tight">
              Business-focused capital, separate from core real-estate financing.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {additionalSolutions.map((s) => <SolutionCard key={s.slug} {...s} />)}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-24 bg-amber-50/40" id="cta">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <Badge variant="outline" className="border-amber-200 text-amber-700 bg-white text-[10px] uppercase tracking-widest mb-5">
            Get Started
          </Badge>
          <h2 className="font-display text-4xl lg:text-6xl text-[#111727] leading-tight mb-6">
            Discuss Your Deal with<br />Vynra Capital.
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed mb-4 max-w-2xl mx-auto">
            Tell us about the property, project or transaction. We&rsquo;ll help identify the financing path, likely
            documentation, and execution risks — from DSCR and renovation to commercial, bridge, and development.
          </p>
          <p className="text-amber-600 text-sm font-medium mb-10">
            $100,000 to $20MM+ | No credit pull required to inquire | Preliminary options may be available within 24–48 hours
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="gold-btn text-white font-semibold px-10 rounded-xl text-base hover:shadow-xl hover:shadow-amber-500/25 transition-all duration-300 group h-14" onClick={goToSubmit}>
              Discuss Your Deal <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-[#111727] text-[#111727] hover:bg-[#111727] hover:text-white rounded-xl text-base px-10 transition-all duration-300 h-14" onClick={goToSubmit}>
              Submit a Deal
            </Button>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}