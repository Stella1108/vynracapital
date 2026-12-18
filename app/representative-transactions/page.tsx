// app/representative-transactions/page.tsx
"use client";

import { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, FileCheck, ShieldAlert } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function RepresentativeTransactionsPage() {
  useEffect(() => {
    document.title = "Representative Transactions | Vynra Capital";
  }, []);

  /**
   * DEVELOPER NOTE (From Guide Page 5):
   * "Use larger transactions first to establish credibility with commercial brokers. 
   * Add property type, financing purpose, geography and a one-sentence challenge/solution when verified."
   * 
   * Implementation: The array below is sorted from largest ($15MM) to smallest ($1.6MM).
   * Each object includes the property type, financing purpose, and geography.
   */
  const transactions = [
    { amount: "$15MM", purpose: "Shopping center financing", location: "New York" },
    { amount: "$6.5MM", purpose: "72-unit residential development", location: "Glen Cove, NY" },
    { amount: "$3.5MM", purpose: "PUD development financing", location: "Orlando, FL" },
    { amount: "$3MM", purpose: "Acquisition of six light-industrial properties", location: "Long Island, NY" },
    { amount: "$2.3MM", purpose: "Multifamily cash-out refinance", location: "Location as verified" },
    { amount: "$1.6MM", purpose: "Mixed-use financing", location: "Location as verified" },
  ];

  return (
    <div className="min-h-screen bg-white antialiased flex flex-col">
      <style>{`
        .font-display { font-family: var(--font-dm-serif), Georgia, serif; }
        .hero-bg { background: linear-gradient(135deg, #111727 0%, #111727 45%, #111727 100%); }
        .grid-pattern {
          background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 56px 56px;
        }
      `}</style>

      <SiteHeader />

      {/* ── HERO (Clean UI for the user) ── */}
      <section className="hero-bg relative pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-amber-500/5 blur-[100px]" />
        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-amber-500/50 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <Badge variant="outline" className="border-white/20 bg-white/10 text-white/70 text-[10px] uppercase tracking-widest px-4 py-1.5 mb-8 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-2 animate-pulse inline-block" />
            Deal Experience
          </Badge>
          <h1 className="font-display text-4xl lg:text-6xl text-white leading-tight mb-6 max-w-4xl mx-auto">
            Representative Transactions
          </h1>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
          <svg viewBox="0 0 1440 64" fill="white" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full">
            <path d="M0,64 C360,0 1080,0 1440,64 L1440,64 L0,64 Z" />
          </svg>
        </div>
      </section>

      {/* ── TRANSACTIONS GRID ── */}
      <section className="py-20 bg-white flex-1">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {transactions.map((deal, idx) => (
              <Card key={idx} className="border border-slate-100 shadow-sm hover:shadow-xl hover:border-amber-200 transition-all duration-300 bg-white rounded-2xl overflow-hidden group">
                <CardContent className="p-0 flex flex-col h-full">
                  {/* Top Bar */}
                  <div className="bg-[#111727] px-6 py-4 flex justify-between items-center">
                    <span className="text-amber-400 text-[10px] font-semibold uppercase tracking-widest flex items-center gap-2">
                      <FileCheck size={14} /> Transaction
                    </span>
                    <span className="font-display text-white text-2xl font-bold">{deal.amount}</span>
                  </div>
                  
                  {/* Body */}
                  <div className="p-6 flex-1 flex flex-col justify-center">
                    <h3 className="font-bold text-[#111727] text-lg mb-3 leading-snug">
                      {deal.purpose}
                    </h3>
                    <div className="flex items-center gap-1.5 text-slate-500 text-sm font-medium">
                      <MapPin size={15} className="text-slate-400" />
                      {deal.location}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── REQUIRED DISCLOSURE (Customer Facing) ── */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="bg-white border-l-4 border-amber-500 p-6 md:p-8 rounded-r-2xl shadow-sm flex flex-col md:flex-row gap-6 items-start">
            <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 flex-shrink-0 mt-1">
              <ShieldAlert size={20} />
            </div>
            <div>
              <h3 className="text-[#111727] font-bold text-lg mb-2">Required disclosure</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Representative transactions include financing structured through Vynra Capital and the principal's previous banking, brokerage and private-capital relationships. Transaction details are illustrative and subject to confidentiality.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}