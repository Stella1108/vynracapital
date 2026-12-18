// app/submit-a-deal/page.tsx
"use client";

import { useEffect, useMemo, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const DEAL_TYPES = [
  { value: "dscr", label: "DSCR & Rental Property Loans", cta: "Submit a Deal" },
  { value: "fix-flip", label: "Acquisition & Renovation", cta: "Submit a Deal" },
  { value: "bridge", label: "Bridge Financing", cta: "Discuss a Bridge Transaction" },
  { value: "commercial-small", label: "Commercial — Small-Balance ($250K–$3MM)", cta: "Submit a Deal" },
  { value: "commercial-large", label: "Commercial — Larger ($3MM–$20MM+)", cta: "Submit a Deal" },
  { value: "construction", label: "Development & Construction", cta: "Submit a Deal" },
  { value: "sba", label: "SBA Financing", cta: "Explore SBA Financing" },
  { value: "mca", label: "Working Capital & MCA Solutions", cta: "Review My Business Funding Needs" },
];

function bandFromAmount(raw: string): string {
  const n = Number(raw.replace(/[^0-9.]/g, ""));
  if (!n || Number.isNaN(n)) return "Not provided";
  if (n < 250_000) return "Under $250K";
  if (n < 1_000_000) return "$250K – $1MM";
  if (n < 3_000_000) return "$1MM – $3MM";
  if (n < 10_000_000) return "$3MM – $10MM";
  if (n < 20_000_000) return "$10MM – $20MM";
  return "$20MM+";
}

// ── Inner form component (uses useSearchParams) ──
function SubmitADealFormContent() {
  const searchParams = useSearchParams();
  const initialType = searchParams.get("loanType") ?? "";

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [dealType, setDealType] = useState(initialType);
  const [loanAmount, setLoanAmount] = useState("");

  const [form, setForm] = useState({
    name: "",
    company: "",
    role: "",
    email: "",
    phone: "",
    propertyState: "",
    summary: "",
    clientPermission: false,
    // SBA-only fields (Page 4)
    useOfProceeds: "",
    ownership: "",
    operatingHistory: "",
    propertyOccupancy: "",
  });

  // Keep prefilled loanType in sync with query param changes
  useEffect(() => {
    if (initialType) setDealType(initialType);
  }, [initialType]);

  const selectedType = useMemo(
    () => DEAL_TYPES.find((d) => d.value === dealType),
    [dealType]
  );
  const ctaLabel = selectedType?.cta ?? "Submit a Deal";
  const isSba = dealType === "sba";

  const update = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const loanSizeBand = bandFromAmount(loanAmount);
    const sourcePage =
      typeof window !== "undefined"
        ? document.referrer || window.location.pathname
        : "";

    const payload = {
      ...form,
      dealType,
      dealTypeLabel: selectedType?.label ?? "",
      loanAmount,
      loanSizeBand,
      sourcePage,
      ...(isSba
        ? {
            useOfProceeds: form.useOfProceeds,
            ownership: form.ownership,
            operatingHistory: form.operatingHistory,
            propertyOccupancy: form.propertyOccupancy,
          }
        : {}),
    };

    try {
      const res = await fetch("/api/submit-deal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || "Submission failed");
      }

      // Conversion event (Page 9): one per form
      if (typeof window !== "undefined" && (window as any).dataLayer) {
        (window as any).dataLayer.push({
          event: "deal_form_submitted",
          form: "deal_submission",
          source_page: sourcePage,
          deal_type: dealType,
          loan_size_band: loanSizeBand,
        });
      }

      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong submitting the form. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-10 shadow-sm">
      {submitted ? (
        <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-8 text-center">
          <div className="w-12 h-12 rounded-full bg-white border border-amber-200 flex items-center justify-center text-amber-600 mx-auto mb-4">
            <CheckCircle2 size={24} />
          </div>
          <p className="text-[#111727] font-medium text-base leading-relaxed">
            Thank you for submitting your deal. A member of our team will review your information and
            contact you to discuss the financing path, documentation and next steps.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Financing solution */}
          <div>
            <label className="block text-xs font-semibold text-[#111727] mb-1.5">
              Financing solution *
            </label>
            <select
              required
              value={dealType}
              onChange={(e) => setDealType(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500 bg-white"
            >
              <option value="" disabled>Select a financing solution</option>
              {DEAL_TYPES.map((d) => (
                <option key={d.value} value={d.value}>{d.label}</option>
              ))}
            </select>
          </div>

          {/* Name / Company */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#111727] mb-1.5">Name *</label>
              <input
                required
                type="text"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#111727] mb-1.5">Company *</label>
              <input
                required
                type="text"
                value={form.company}
                onChange={(e) => update("company", e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Role / Email */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#111727] mb-1.5">Role *</label>
              <input
                required
                type="text"
                value={form.role}
                onChange={(e) => update("role", e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#111727] mb-1.5">Email *</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Phone / Property state */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#111727] mb-1.5">Phone *</label>
              <input
                required
                type="tel"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#111727] mb-1.5">Property state *</label>
              <input
                required
                type="text"
                value={form.propertyState}
                onChange={(e) => update("propertyState", e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Loan amount */}
          <div>
            <label className="block text-xs font-semibold text-[#111727] mb-1.5">
              Estimated loan amount *
            </label>
            <input
              required
              type="text"
              value={loanAmount}
              onChange={(e) => setLoanAmount(e.target.value)}
              placeholder="e.g. $1,500,000"
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Opportunity summary */}
          <div>
            <label className="block text-xs font-semibold text-[#111727] mb-1.5">
              Concise opportunity summary *
            </label>
            <textarea
              required
              rows={4}
              value={form.summary}
              onChange={(e) => update("summary", e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* SBA dedicated intake (Page 4) */}
          {isSba && (
            <div className="bg-amber-50/50 border border-amber-100 rounded-2xl p-5 space-y-4">
              <p className="text-[#111727] text-xs font-semibold uppercase tracking-widest">
                SBA Dedicated Intake
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#111727] mb-1.5">Use of proceeds</label>
                  <input
                    type="text"
                    value={form.useOfProceeds}
                    onChange={(e) => update("useOfProceeds", e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111727] mb-1.5">Ownership</label>
                  <input
                    type="text"
                    value={form.ownership}
                    onChange={(e) => update("ownership", e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111727] mb-1.5">Operating history</label>
                  <input
                    type="text"
                    value={form.operatingHistory}
                    onChange={(e) => update("operatingHistory", e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#111727] mb-1.5">Property occupancy</label>
                  <input
                    type="text"
                    value={form.propertyOccupancy}
                    onChange={(e) => update("propertyOccupancy", e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-[#111727] focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Client permission */}
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form.clientPermission}
              onChange={(e) => update("clientPermission", e.target.checked)}
              className="mt-1 accent-amber-600"
            />
            <span className="text-xs text-slate-600 leading-relaxed">
              Client permission to be contacted
            </span>
          </label>

          {error && (
            <p className="text-red-600 text-xs">{error}</p>
          )}

          <div className="pt-2">
            <Button
              type="submit"
              size="lg"
              disabled={submitting}
              className="gold-btn text-white font-semibold rounded-xl px-8 h-13 text-base w-full sm:w-auto"
            >
              {submitting ? "Submitting…" : ctaLabel}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}

// ── Main Page (wrapped in Suspense for useSearchParams) ──
export default function SubmitADealPage() {
  useEffect(() => {
    document.title = "Submit a Deal | Vynra Capital";
    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content =
      "Submit a financing request to Vynra Capital — DSCR, acquisition & renovation, bridge, commercial, development & construction, SBA, or working capital.";
  }, []);

  return (
    <div className="min-h-screen bg-white antialiased flex flex-col">
      <style>{`
        .font-display { font-family: var(--font-dm-serif), Georgia, serif; }
        .hero-bg { background: linear-gradient(135deg, #111727 0%, #111727 45%, #111727 100%); }
        .gold-btn { background: linear-gradient(135deg, #d97706 0%, #b45309 100%); }
        .gold-btn:hover { background: linear-gradient(135deg, #b45309 0%, #92400e 100%); }
        .grid-pattern {
          background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 56px 56px;
        }
      `}</style>

      <SiteHeader />

      {/* ── HERO ── */}
      <section className="hero-bg relative pt-36 pb-20 overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-amber-500/50 to-transparent" />
        <div className="relative max-w-5xl mx-auto px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-white/40 text-xs mb-8">
            <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
            <ChevronRight size={12} />
            <span className="text-white/70">Submit a Deal</span>
          </nav>

          <Badge
            variant="outline"
            className="border-white/20 bg-white/10 text-white/70 text-[10px] uppercase tracking-widest px-4 py-1.5 mb-6 rounded-full"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-2 animate-pulse inline-block" />
            Submit a Deal
          </Badge>

          <h1 className="font-display text-4xl lg:text-6xl text-white leading-tight mb-4 max-w-3xl">
            Submit Financing Request
          </h1>

          <p className="text-white/60 text-lg leading-relaxed max-w-2xl">
            Tell us about the property, project or transaction. We will help identify the financing path, likely
            documentation and execution risks — from DSCR and renovation to commercial, bridge, development, SBA
            or working capital.
          </p>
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

      {/* ── FORM ── */}
      <section className="py-20 bg-slate-50/70 flex-1">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Suspense fallback={<div className="text-center py-12 text-slate-400">Loading form…</div>}>
            <SubmitADealFormContent />
          </Suspense>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}