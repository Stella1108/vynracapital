// app/solutions/[slug]/page.tsx
"use client";

import { useParams, notFound } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight, CheckCircle2, ChevronRight,
  DollarSign, Clock, BarChart3,
  FileCheck, FileText, AlertCircle, MapPin,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getLoanBySlug, loanProducts } from "@/lib/loan-data";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

// ── Sub-components ──────────────────────────────────────────────────────────
function TermItem({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-start gap-4 p-5 rounded-2xl border border-black bg-white hover:border-amber-200 hover:shadow-md transition-all duration-300">
      <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 flex-shrink-0">
        <Icon size={18} strokeWidth={1.8} />
      </div>
      <div>
        <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-1">{label}</p>
        <p className="text-[#111727] font-semibold text-sm leading-snug">{value}</p>
      </div>
    </div>
  );
}

function UseCaseCard({ title, desc }: { title: string; desc: string }) {
  return (
    <Card className="group border border-slate-100 shadow-none hover:shadow-lg hover:border-amber-200 transition-all duration-300 hover:-translate-y-1 bg-white rounded-2xl">
      <CardContent className="p-7">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 inline-block mb-4" />
        <h3 className="font-bold text-[#111727] text-base mb-2 leading-snug">{title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
      </CardContent>
    </Card>
  );
}

function RelatedCard({ slug, headline, subheadline, icon: Icon }: {
  slug: string; headline: string; subheadline: string; icon: React.ElementType;
}) {
  return (
    <Link href={`/solutions/${slug}`}>
      <div className="group flex items-center gap-4 p-5 rounded-2xl border border-slate-100 hover:border-amber-200 hover:shadow-md bg-white transition-all duration-300 cursor-pointer">
        <div className="w-11 h-11 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 group-hover:bg-[#111727] group-hover:text-amber-400 transition-colors duration-300 flex-shrink-0">
          <Icon size={20} strokeWidth={1.8} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-[#111727] text-sm leading-snug">{headline}</p>
          <p className="text-slate-400 text-xs mt-0.5 truncate">{subheadline}</p>
        </div>
        <ChevronRight size={16} className="text-slate-300 group-hover:text-amber-500 transition-colors duration-200 flex-shrink-0" />
      </div>
    </Link>
  );
}

function RequiredDocumentItem({ index, label, note }: { index: number; label: string; note?: string }) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-100 hover:border-amber-200 hover:shadow-sm transition-all duration-200 group">
      <div className="w-7 h-7 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center flex-shrink-0 group-hover:bg-amber-500 group-hover:border-amber-500 transition-colors duration-200">
        <span className="text-amber-600 group-hover:text-white text-[11px] font-bold transition-colors duration-200">{index}</span>
      </div>
      <div className="flex-1 min-w-0 pt-0.5">
        <p className="text-[#111727] text-sm font-semibold leading-snug">{label}</p>
        {note && <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">{note}</p>}
      </div>
      <FileText size={15} className="text-slate-200 group-hover:text-amber-400 transition-colors duration-200 flex-shrink-0 mt-0.5" />
    </div>
  );
}

// ── Main Page ────────────────────────────────────────────────────────────────
export default function LoanProductPage() {
  const { slug } = useParams() as { slug: string };
  const loan = getLoanBySlug(slug);
  if (!loan) notFound();

  const router = useRouter();
  const Icon = loan.icon;

  const SLUG_OVERRIDES: Record<string, {
    displayHeadline?: string;
    eyebrow?: string;
    ctaLabel?: string;
    loanType?: string;
    heroNote?: string;
  }> = {
    "dscr-loans": {
      displayHeadline: "Rental Property Financing Based on Property Cash Flow",
      ctaLabel: "Submit a Deal",
      loanType: "dscr",
    },
    "fix-and-flip-loans": {
      displayHeadline: "Capital for Acquisitions, Renovations and Repositioning",
      ctaLabel: "Submit a Deal",
      loanType: "fix-flip",
    },
    "hard-money-loans": {
      displayHeadline: "Bridge Financing for Acquisitions, Repositioning & Time-Sensitive Transactions",
      ctaLabel: "Discuss a Bridge Transaction",
      loanType: "hard-money",
      heroNote: "Approximately $250,000 to $15MM+; subject to transaction and capital source",
    },
    "bridge-loans": {
      displayHeadline: "Bridge Financing for Acquisitions, Repositioning & Time-Sensitive Transactions",
      ctaLabel: "Discuss a Bridge Transaction",
      loanType: "bridge",
      heroNote: "Approximately $250,000 to $15MM+; subject to transaction and capital source",
    },
    "commercial-purchase-loans": {
      ctaLabel: "Submit a Deal",
      loanType: "commercial",
    },
    "construction-loans": {
      displayHeadline: "Capital for Development, Construction and Completion",
      ctaLabel: "Submit a Deal",
      loanType: "construction",
    },
    "sba-loans": {
      displayHeadline: "SBA Financing for Business Acquisitions, Real Estate & Expansion",
      ctaLabel: "Explore SBA Financing",
      loanType: "sba",
    },
    "merchant-cash-advances": {
      displayHeadline: "Short-Term Business Working Capital Solutions",
      eyebrow: "Working Capital & MCA Solutions",
      ctaLabel: "Review My Business Funding Needs",
      loanType: "mca",
    },
  };

  const override = SLUG_OVERRIDES[loan.slug] ?? {};
  const displayHeadline = override.displayHeadline ?? loan.headline;
  const displayBadge = override.eyebrow ?? loan.badge;
  const primaryCta = override.ctaLabel ?? "Submit a Deal";
  const secondaryCta = "Discuss Your Deal";
  const heroNote = override.heroNote;

  const loanType =
    override.loanType ??
    (loan.slug === "fix-and-flip-loans"
      ? "fix-flip"
      : loan.slug === "dscr-loans"
      ? "dscr"
      : loan.slug === "hard-money-loans"
      ? "hard-money"
      : loan.slug === "bridge-loans"
      ? "bridge"
      : null);
      
  // UPDATED: Route to /submit-a-deal with loanType
  const goToFunding = () => router.push(loanType ? `/submit-a-deal?loanType=${loanType}` : "/submit-a-deal");

  useEffect(() => {
    document.title = `${displayHeadline} | Vynra Capital`;

    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }

    meta.content = loan.overview;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `https://vynracapital.com/solutions/${loan.slug}`;
  }, [loan, displayHeadline]);

  const related = loanProducts.filter((p) => p.slug !== loan.slug).slice(0, 4);

  return (
    <div className="min-h-screen bg-white antialiased">
      <style>{`
        .font-display { font-family: var(--font-dm-serif, Georgia, serif); }
        .hero-bg { background: linear-gradient(135deg, #0d1421 0%, #111727 60%, #152035 100%); }
        .gold-btn { background: linear-gradient(135deg, #d97706 0%, #b45309 100%); }
        .gold-btn:hover { background: linear-gradient(135deg, #b45309 0%, #92400e 100%); }
        .dot-pattern {
          background-image: radial-gradient(#b45309 1px, transparent 1px);
          background-size: 28px 28px;
        }
        .grid-pattern {
          background-image:
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 56px 56px;
        }
      `}</style>

      <SiteHeader />

      {/* ── HERO ── */}
      <section className="hero-bg relative min-h-[60vh] flex items-center overflow-hidden pt-20">
        <div className="absolute inset-0 grid-pattern" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-amber-500/5 blur-[100px]" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full bg-blue-600/4 blur-3xl" />
        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-amber-500/50 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-20 w-full">
          <nav className="flex items-center gap-2 text-white/40 text-xs mb-8">
            <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link href="/solutions" className="hover:text-white/70 transition-colors">Solutions</Link>
            <ChevronRight size={12} />
            <span className="text-white/70">{displayHeadline}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="outline" className="border-white/20 bg-white/10 text-white/70 text-[10px] uppercase tracking-widest px-4 py-1.5 mb-6 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-2 animate-pulse inline-block" />
                {displayBadge}
              </Badge>
              <h1 className="font-display text-5xl lg:text-6xl text-white leading-[1.07] mb-4">{displayHeadline}</h1>
              <p className="text-amber-400 text-lg font-medium mb-6">{loan.subheadline}</p>
              <p className="text-white/60 text-base leading-relaxed mb-6 max-w-lg">{loan.overview}</p>

              {heroNote && (
                <div className="flex items-center gap-2 mb-8">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                  <span className="text-amber-400/80 text-sm font-medium">{heroNote}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg"
                  className="gold-btn text-white font-semibold rounded-xl px-8 h-13 text-base hover:shadow-lg hover:shadow-amber-600/25 transition-all duration-300 group"
                  onClick={goToFunding}
                >
                  {primaryCta} <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </Button>
                <Button size="lg" variant="outline"
                  className="border-white/25 text-white bg-transparent hover:bg-white/10 hover:border-white/50 hover:text-white rounded-xl px-8 h-13 text-base transition-all duration-300"
                  onClick={goToFunding}
                >
                  {secondaryCta}
                </Button>
              </div>
            </div>

            <div className="hidden lg:block">
              <Card className="bg-white/8 backdrop-blur-xl border border-white/15 rounded-2xl shadow-none">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
                      <Icon size={22} strokeWidth={1.8} />
                    </div>
                    <div>
                      <p className="text-white font-bold text-base">{displayHeadline}</p>
                      <p className="text-white/40 text-xs">{displayBadge}</p>
                    </div>
                  </div>
                  <div className="space-y-1">
                    {[
                      { label: "Loan Range",   value: `${loan.loanRange.min} – ${loan.loanRange.max}` },
                      { label: "Term",         value: loan.terms.term         },
                      { label: "Amortization", value: loan.terms.amortization },
                      { label: "Rate",         value: loan.terms.rateStructure },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex justify-between items-center py-3 border-b border-white/10 last:border-0">
                        <span className="text-white/40 text-sm">{label}</span>
                        <span className="text-white font-semibold text-sm text-right max-w-[180px]">{value}</span>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full mt-6 gold-btn text-white rounded-xl font-semibold group" onClick={goToFunding}>
                    {primaryCta} <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                  </Button>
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

      {/* ── LOAN TERMS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <Badge variant="outline" className="border-amber-200 text-amber-700 bg-amber-50 text-[10px] uppercase tracking-widest mb-4">Loan Structure</Badge>
              <h2 className="font-display text-4xl text-[#111727] leading-tight mb-6">Typical Terms<br />& Loan Parameters</h2>
              <p className="text-slate-500 text-base leading-relaxed mb-10">
                Every transaction is structured individually. The parameters below represent typical ranges — actual terms depend on the asset, borrower profile, and market conditions.
              </p>
              <div className="grid gap-4">
                <TermItem icon={Clock}     label="Loan Term"      value={loan.terms.term}          />
                <TermItem icon={BarChart3} label="Amortization"   value={loan.terms.amortization}  />
                <TermItem icon={BarChart3} label="Rate Structure"  value={loan.terms.rateStructure} />
                <TermItem icon={DollarSign} label="Loan Range"    value={`${loan.loanRange.min} – ${loan.loanRange.max}`} />
              </div>
            </div>
            <div>
              <div className="bg-slate-50/60 rounded-3xl p-8 border border-slate-100 mb-6">
                <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-5">Key Highlights</p>
                <ul className="space-y-3">
                  {loan.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-3">
                      <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0" />
                      <span className="text-slate-700 text-sm">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative rounded-2xl overflow-hidden bg-[#111727] p-7">
                <div className="absolute inset-0 dot-pattern opacity-[0.05]" />
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
                <div className="relative z-10">
                  <div className="w-8 h-0.5 bg-amber-500 mb-5 rounded-full" />
                  <p className="text-white/80 text-sm leading-relaxed italic">&ldquo;{loan.positioning}&rdquo;</p>
                  <p className="text-amber-500 text-xs font-semibold mt-4 uppercase tracking-[0.15em]">Vynra Capital</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── USE CASES ── */}
      <section className="py-20 bg-slate-50/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <Badge variant="outline" className="border-amber-200 text-amber-700 bg-amber-50 text-[10px] uppercase tracking-widest mb-4">Common Applications</Badge>
            <h2 className="font-display text-4xl text-[#111727] leading-tight">When to Use {displayHeadline}</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            {loan.useCases.map((uc) => <UseCaseCard key={uc.title} {...uc} />)}
          </div>
        </div>
      </section>

      {/* ── BRIDGE / HARD MONEY ── */}
      {(loan.slug === "hard-money-loans" || loan.slug === "bridge-loans") && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <Badge variant="outline" className="border-amber-200 text-amber-700 bg-amber-50 text-[10px] uppercase tracking-widest mb-4">
                Bridge Financing Parameters
              </Badge>
              <h2 className="font-display text-3xl lg:text-4xl text-[#111727] leading-tight">
                Bridge Financing for Acquisitions, Repositioning &amp; Time-Sensitive Transactions
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                "Acquisition, refinance, maturing debt and stabilization",
                "Quick cash-out to pursue a new acquisition, complete improvements or stabilize an existing property",
                "Approximately $250,000 to $15MM+; subject to transaction and capital source",
              ].map((item) => (
                <Card key={item} className="border border-slate-100 shadow-none hover:shadow-md hover:border-amber-200 transition-all duration-300 bg-white rounded-2xl">
                  <CardContent className="p-6 flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0 mt-0.5" />
                    <p className="text-slate-600 text-sm leading-relaxed">{item}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── COMMERCIAL REAL ESTATE ── */}
      {loan.slug === "commercial-purchase-loans" && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <Badge variant="outline" className="border-amber-200 text-amber-700 bg-amber-50 text-[10px] uppercase tracking-widest mb-4">
                Two Paths
              </Badge>
              <h2 className="font-display text-4xl text-[#111727] leading-tight">
                Commercial Real Estate Financing
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <Card className="border border-slate-100 shadow-none hover:shadow-lg hover:border-amber-200 transition-all duration-300 bg-white rounded-2xl">
                <CardContent className="p-8">
                  <p className="text-xs uppercase tracking-widest text-amber-700 font-semibold mb-2">Path 1</p>
                  <h3 className="font-display text-2xl text-[#111727] mb-2">Small-Balance Commercial</h3>
                  <p className="text-slate-500 text-sm">Approximately $250K–$3MM</p>
                </CardContent>
              </Card>
              <Card className="border border-slate-100 shadow-none hover:shadow-lg hover:border-amber-200 transition-all duration-300 bg-white rounded-2xl">
                <CardContent className="p-8">
                  <p className="text-xs uppercase tracking-widest text-amber-700 font-semibold mb-2">Path 2</p>
                  <h3 className="font-display text-2xl text-[#111727] mb-2">Larger Commercial Transactions</h3>
                  <p className="text-slate-500 text-sm">Approximately $3MM–$20MM+</p>
                </CardContent>
              </Card>
            </div>
            <p className="text-center text-slate-600 text-sm leading-relaxed">
              Property types: multifamily, mixed-use, retail, industrial, office, owner-occupied and portfolios.
            </p>
          </div>
        </section>
      )}

      {/* ── SBA ── */}
      {loan.slug === "sba-loans" && (
        <section className="py-20 bg-slate-50/60">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-10">
              <Badge variant="outline" className="border-amber-200 text-amber-700 bg-amber-50 text-[10px] uppercase tracking-widest mb-4">
                SBA Dedicated Intake
              </Badge>
              <h2 className="font-display text-4xl text-[#111727] leading-tight">
                SBA Dedicated Intake
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {["Use of proceeds", "Ownership", "Operating history", "Property occupancy"].map((item) => (
                <div key={item} className="flex items-center gap-3 p-5 bg-white border border-slate-100 rounded-2xl">
                  <CheckCircle2 size={16} className="text-amber-500 flex-shrink-0" />
                  <span className="text-[#111727] text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── WORKING CAPITAL & MCA ── */}
      {loan.slug === "merchant-cash-advances" && (
        <section className="py-20 bg-slate-50/60">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-8">
              <Badge variant="outline" className="border-amber-200 text-amber-700 bg-amber-50 text-[10px] uppercase tracking-widest mb-4">
                Business Working Capital
              </Badge>
              <h2 className="font-display text-4xl text-[#111727] leading-tight">
                Working Capital &amp; MCA Solutions
              </h2>
              <p className="text-slate-500 mt-3 leading-relaxed">
                Short-term business working capital solutions — separate from real-estate financing.
              </p>
            </div>
          </div>
        </section>
      )}

      {loan.slug === "hard-money-loans" && (
        <section className="py-20 bg-amber-50/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <Badge variant="outline" className="border-amber-200 text-amber-700 bg-white text-[10px] uppercase tracking-widest mb-4">Investor Liquidity</Badge>
              <h2 className="font-display text-4xl lg:text-5xl text-[#111727] leading-tight mb-5">Quick Cash-Out Refinancing</h2>
              <p className="text-slate-600 leading-relaxed">
                Access equity from an investment property without waiting for a traditional bank refinance. Vynra Capital structures quick cash-out refinances for investors with substantial property equity who need capital faster than a conventional lender can deliver. Financing is based primarily on the property, available equity, and a clearly defined exit strategy.
              </p>
            </div>
            <div className="grid lg:grid-cols-2 gap-10 items-start">
              <div className="rounded-2xl bg-white border border-amber-100 p-7">
                <h3 className="font-bold text-[#111727] text-lg mb-5">Use property equity to:</h3>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {[
                    "Purchase another investment property",
                    "Complete renovations or construction",
                    "Stabilize a property before permanent financing",
                    "Pay contractors, taxes, or property expenses",
                    "Resolve an approaching loan maturity",
                    "Consolidate property-related debt",
                    "Move quickly on a new opportunity",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 size={15} className="text-amber-600 flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button className="mt-7 gold-btn text-white rounded-xl font-semibold group" onClick={goToFunding}>
                  Discuss a Cash-Out Refinance <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </Button>
              </div>
              <div className="rounded-2xl bg-[#111727] p-7">
                <h3 className="font-bold text-white text-lg mb-5">Hard Money vs. Bridge Financing</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-amber-400 font-semibold pb-2 border-b border-white/10">Hard Money</div>
                  <div className="text-amber-400 font-semibold pb-2 border-b border-white/10">Bridge Financing</div>
                  <p className="text-white/65">More collateral-driven; common for flips, distressed assets, and quick cash-outs.</p>
                  <p className="text-white/65">Focused on a transitional business plan; common for acquisitions, repositioning, and refinance gaps.</p>
                  <p className="text-white/65">Speed and property equity are central.</p>
                  <p className="text-white/65">Exit strategy and stabilization plan are central.</p>
                </div>
                <p className="text-white/40 text-xs leading-relaxed mt-6 border-t border-white/10 pt-5">
                  Prepayment terms and minimum-interest requirements vary by lender. Some programs require three to six months of minimum interest.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── REQUIRED DOCUMENTS ── */}
      {loan.requiredDocuments?.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div className="lg:sticky lg:top-28">
                <Badge variant="outline" className="border-amber-200 text-amber-700 bg-amber-50 text-[10px] uppercase tracking-widest mb-4">Documentation Checklist</Badge>
                <h2 className="font-display text-4xl text-[#111727] leading-tight mb-5">Required<br />Documents</h2>
                <p className="text-slate-500 text-base leading-relaxed mb-8">
                  The following documents are typically required for {displayHeadline} applications.
                  Requirements may vary by lender — this checklist serves as a baseline to help you
                  prepare and streamline approvals.
                </p>
                <div className="inline-flex items-center gap-2.5 bg-amber-50 border border-amber-100 rounded-full px-4 py-2 mb-8">
                  <FileText size={13} className="text-amber-600" />
                  <span className="text-amber-700 text-xs font-semibold">
                    {loan.requiredDocuments.length} Document{loan.requiredDocuments.length !== 1 ? "s" : ""} Required
                  </span>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <AlertCircle size={15} className="text-amber-600" />
                    </div>
                    <div>
                      <p className="text-[#111727] text-sm font-semibold mb-1">Lender Requirements May Vary</p>
                      <p className="text-slate-400 text-xs leading-relaxed">
                        This checklist represents baseline documentation. Some lenders may require additional
                        items or waive certain documents based on deal specifics, borrower profile, or loan size.
                      </p>
                    </div>
                  </div>
                </div>
                <Button
                  className="mt-8 gold-btn text-white rounded-xl font-semibold group text-sm"
                  onClick={goToFunding}
                >
                  {primaryCta} <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </Button>
              </div>
              <div>
                <div className="space-y-3">
                  {loan.requiredDocuments.map((doc, i) => (
                    <RequiredDocumentItem key={i} index={i + 1} label={doc.label} note={doc.note} />
                  ))}
                </div>
                <div className="mt-8 rounded-2xl bg-[#111727] p-6 relative overflow-hidden">
                  <div className="absolute inset-0 dot-pattern opacity-[0.04]" />
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <p className="text-white font-semibold text-sm mb-1">Ready to move forward?</p>
                      <p className="text-white/40 text-xs leading-relaxed">
                        Our advisors will guide you through document collection and lender submission.
                      </p>
                    </div>
                    <Button className="gold-btn text-white rounded-xl font-semibold group text-sm flex-shrink-0" onClick={goToFunding}>
                      {secondaryCta} <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── REPRESENTATIVE TRANSACTIONS ── */}
      {loan.representativeTransactions?.length > 0 && (
        <section className="py-20 bg-[#111727] relative overflow-hidden">
          <div className="absolute inset-0 dot-pattern opacity-[0.04]" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <div className="mb-14">
              <Badge variant="outline" className="border-amber-500/30 text-amber-400 bg-amber-500/10 text-[10px] uppercase tracking-widest mb-4">Transaction History</Badge>
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
                <h2 className="font-display text-4xl lg:text-5xl text-white leading-tight">Representative<br />Transactions.</h2>
                <p className="text-white/35 text-xs max-w-sm leading-relaxed lg:text-right">
                  Representative transactions include financing structured through Vynra Capital and the principal&rsquo;s previous banking, brokerage and private-capital relationships. Transaction details are illustrative and subject to confidentiality.
                </p>
              </div>
            </div>
            <div className={cn(
              "grid gap-5",
              loan.representativeTransactions.length === 1 ? "grid-cols-1 lg:grid-cols-3" :
              loan.representativeTransactions.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"
            )}>
              {loan.representativeTransactions.map((tx, i) => (
                <div key={i} className="border border-white/10 hover:border-amber-500/40 bg-white/5 hover:bg-white/8 rounded-2xl p-7 transition-all duration-300 group">
                  <div className="flex items-center gap-2 mb-5">
                    <FileCheck size={13} className="text-amber-500 flex-shrink-0" />
                    <span className="text-amber-400 text-[10px] font-semibold uppercase tracking-widest">{displayHeadline}</span>
                  </div>
                  <p className="font-display text-white text-3xl font-bold mb-2">{tx.amount}</p>
                  <p className="text-white/80 font-semibold text-sm mb-1">{tx.title}</p>
                  <p className="text-white/35 text-xs mb-5 flex items-center gap-1.5">
                    <MapPin size={10} className="flex-shrink-0 text-amber-500/60" /> {tx.location}
                  </p>
                  <div className="h-px bg-white/10 mb-5" />
                  <p className="text-white/50 text-sm leading-relaxed">{tx.detail}</p>
                </div>
              ))}
              {loan.representativeTransactions.length === 1 && (
                <div className="lg:col-span-2 border border-white/5 bg-white/3 rounded-2xl p-7 flex flex-col justify-between">
                  <div>
                    <div className="w-8 h-0.5 bg-amber-500 mb-6 rounded-full" />
                    <p className="font-display text-white/60 text-xl leading-relaxed mb-4">
                      Every transaction is structured to support both immediate execution and long-term positioning.
                    </p>
                    <p className="text-white/30 text-sm leading-relaxed">
                      Vynra Capital has structured financing across DSCR, Fix &amp; Flip, Bridge, Commercial Real Estate,
                      SBA, and Revenue-Based products — backed by 20+ years of relationships.
                    </p>
                  </div>
                  <Button className="gold-btn text-white rounded-xl font-semibold group text-sm mt-8 self-start" onClick={goToFunding}>
                    {secondaryCta} <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ── RELATED SOLUTIONS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <Badge variant="outline" className="border-amber-200 text-amber-700 bg-amber-50 text-[10px] uppercase tracking-widest mb-4">Explore More</Badge>
              <h2 className="font-display text-4xl text-[#111727] leading-tight mb-4">Other Capital<br />Solutions</h2>
              <p className="text-slate-500 text-base leading-relaxed mb-8">
                Vynra Capital offers a comprehensive suite of financing options.
                Many transactions involve multiple structures working together.
              </p>
              <Link href="/solutions">
                <Button size="lg" className="gold-btn text-white font-semibold rounded-xl group hover:shadow-lg hover:shadow-amber-500/20 transition-all duration-300">
                  View All Solutions <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </Button>
              </Link>
            </div>
            <div className="grid gap-3">
              {related.map((r) => (
                <RelatedCard key={r.slug} slug={r.slug} headline={r.headline} subheadline={r.subheadline} icon={r.icon} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-amber-50/40" id="cta">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <Badge variant="outline" className="border-amber-200 text-amber-700 bg-white text-[10px] uppercase tracking-widest mb-5">Get Started</Badge>
          <h2 className="font-display text-4xl lg:text-6xl text-[#111727] leading-tight mb-6">
            Ready to Structure the<br />Right {displayHeadline}?
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            Tell us about your project and goals. We&rsquo;ll evaluate your situation and align it
            with the best capital source available.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg"
              className="gold-btn text-white font-semibold px-10 rounded-xl text-base hover:shadow-xl hover:shadow-amber-500/25 transition-all duration-300 group h-14"
              onClick={goToFunding}
            >
              {primaryCta} <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
            </Button>
            <Button size="lg" variant="outline"
              className="border-2 border-[#111727] text-[#111727] hover:bg-[#111727] hover:text-white rounded-xl text-base px-10 transition-all duration-300 h-14"
              onClick={goToFunding}
            >
              {secondaryCta}
            </Button>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}