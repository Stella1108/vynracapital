// app/partners/commercial-real-estate-professionals/page.tsx
"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight, CheckCircle2, ChevronRight, Building2
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function CommercialRealEstateProfessionalsPage() {
  const router = useRouter();
  const goToPartnerForm = () => router.push("/partners#interest-form");

  useEffect(() => {
    document.title = "Commercial Real Estate Professionals | Vynra Capital Partner Network";
  }, []);

  const propertyTypes = [
    "Multifamily",
    "Mixed-use",
    "Retail",
    "Industrial",
    "Office",
    "Portfolios",
    "Development",
    "Bridge and equity recap/cash-out",
  ];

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
      <section className="hero-bg relative pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-amber-500/5 blur-[100px]" />
        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-amber-500/50 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-white/40 text-xs mb-8">
            <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link href="/partners" className="hover:text-white/70 transition-colors">Professional Partners</Link>
            <ChevronRight size={12} />
            <span className="text-white/70">Commercial Real Estate Professionals</span>
          </nav>

          <Badge variant="outline" className="border-white/20 bg-white/10 text-white/70 text-[10px] uppercase tracking-widest px-4 py-1.5 mb-6 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-2 animate-pulse inline-block" />
            Commercial Real Estate Professionals
          </Badge>

          <h1 className="font-display text-4xl lg:text-6xl text-white leading-tight mb-6 max-w-4xl">
            Help Your Commercial Clients Secure the Right Capital
          </h1>

          <p className="text-white/60 text-lg leading-relaxed mb-10 max-w-3xl">
            Vynra helps evaluate financing for acquisitions, refinances, development projects and transitional situations—from small-balance commercial loans to transactions exceeding $20 million.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="gold-btn text-white font-semibold rounded-xl px-8 h-13 text-base group"
              onClick={goToPartnerForm}
            >
              Submit a Client Opportunity
              <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/25 text-white bg-transparent hover:bg-white/10 hover:border-white/50 hover:text-white rounded-xl px-8 h-13 text-base transition-all duration-300"
              onClick={goToPartnerForm}
            >
              Join the Partner Network
            </Button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
          <svg viewBox="0 0 1440 64" fill="white" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full">
            <path d="M0,64 C360,0 1080,0 1440,64 L1440,64 L0,64 Z" />
          </svg>
        </div>
      </section>

      {/* ── FEATURED PROPERTY TYPES ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <Badge variant="outline" className="border-amber-200 text-amber-700 bg-amber-50 text-[10px] uppercase tracking-widest mb-4">
              Property Types
            </Badge>
            <h2 className="font-display text-4xl text-[#111727] leading-tight">
              Multifamily, Mixed-Use, Retail, Industrial, Office, Portfolios, Development, Bridge and Equity Recap/Cash-Out
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {propertyTypes.map((item) => (
              <Card key={item} className="border border-slate-100 shadow-none hover:shadow-md hover:border-amber-200 transition-all duration-300 bg-white rounded-2xl">
                <CardContent className="p-5 flex items-center gap-3">
                  <Building2 size={16} className="text-amber-600 flex-shrink-0" />
                  <span className="text-[#111727] text-sm font-semibold">{item}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRANSACTIONAL GUIDANCE ── */}
      <section className="py-20 bg-slate-50/70 border-t border-slate-100">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden bg-[#111727] p-8 md:p-12">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
            <div className="relative z-10">
              <div className="w-10 h-0.5 bg-amber-500 mb-6 rounded-full" />
              <p className="font-display text-white text-2xl md:text-3xl leading-relaxed italic mb-6">
                &ldquo;Bring us the transaction early. We will help identify the financing path, likely documentation and execution risks.&rdquo;
              </p>
              <p className="text-amber-500 text-xs font-semibold uppercase tracking-[0.2em]">
                Vynra Capital Partner Network
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="gold-btn text-white font-semibold rounded-xl px-8 h-13 text-base group"
              onClick={goToPartnerForm}
            >
              Submit a Client Opportunity
              <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
            </Button>
            <Link href="/partners">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-[#111727] text-[#111727] hover:bg-[#111727] hover:text-white rounded-xl px-8 h-13 text-base transition-all duration-300"
              >
                Join the Partner Network
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}