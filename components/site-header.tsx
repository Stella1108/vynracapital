"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Menu, ArrowRight, ChevronRight, TrendingUp, Landmark, Building2, Briefcase, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const navSolutionsPrimary = [
  { title: "DSCR & Rental Property Loans", slug: "dscr-loans", desc: "Property cash-flow financing for rental investors", icon: TrendingUp },
  { title: "Acquisition & Renovation", slug: "fix-and-flip-loans", desc: "Fix-and-Flip, Fix-and-Hold, renovation and hard-money execution", icon: Landmark },
  { title: "Bridge & Hard Money", slug: "hard-money-loans", desc: "Acquisitions, repositioning, maturing debt and time-sensitive transactions", icon: Zap },
];

const navSolutionsBusiness = [
  { title: "SBA Financing", slug: "sba-loans", desc: "Business acquisition, owner-occupied real estate and expansion", icon: Building2 },
  { title: "Working Capital & MCA Solutions", slug: "merchant-cash-advances", desc: "Short-term business working capital through independent funding partners", icon: Briefcase },
];

const topNav = [
  { label: "Commercial Real Estate", href: "/solutions/commercial-purchase-loans" },
  { label: "Development & Construction", href: "/solutions/construction-loans" },
  { label: "Representative Transactions", href: "/representative-transactions" },
  { label: "Professional Partners", href: "/partners" },
  { label: "About", href: "/about" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const router = useRouter();
  const goToSubmit = () => router.push("/submit-a-deal");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        .gold-btn { background: linear-gradient(135deg, #d97706 0%, #b45309 100%); }
        .gold-btn:hover { background: linear-gradient(135deg, #b45309 0%, #92400e 100%); }
      `}</style>

      {/* Mobile Sheet */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="right" className="w-80 p-0">
          <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
          <div className="flex flex-col h-full overflow-y-auto">
            <div className="p-6 border-b border-slate-100">
              <div className="relative w-36 h-10 bg-[#111727] rounded-lg px-2 py-1">
                <Image src="/Vynra_Capital_Logo.png" alt="Vynra Capital" fill className="object-contain" />
              </div>
            </div>
            <nav className="flex-1 p-6">
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mb-3">Financing Solutions</p>
              <div className="space-y-1 mb-6">
                {navSolutionsPrimary.map(({ title, slug, icon: Icon }) => (
                  <Link key={slug} href={`/solutions/${slug}`} onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 py-2.5 px-3 rounded-xl text-sm font-medium text-slate-600 hover:text-[#111727] hover:bg-amber-50 transition-all group">
                    <div className="w-7 h-7 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600 flex-shrink-0">
                      <Icon size={13} strokeWidth={1.8} />
                    </div>
                    {title}
                    <ChevronRight size={13} className="ml-auto text-slate-300 group-hover:text-slate-500" />
                  </Link>
                ))}
              </div>

              <div className="space-y-1 mb-6">
                {topNav.map(({ label, href }) => (
                  <Link key={href} href={href} onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-2.5 px-3 rounded-xl text-sm font-medium text-slate-600 hover:text-[#111727] hover:bg-slate-50 transition-all group">
                    {label} <ChevronRight size={13} className="text-slate-300 group-hover:text-slate-500" />
                  </Link>
                ))}
              </div>

              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mb-3">Additional Business Financing</p>
              <div className="space-y-1 mb-6">
                {navSolutionsBusiness.map(({ title, slug, icon: Icon }) => (
                  <Link key={slug} href={`/solutions/${slug}`} onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 py-2.5 px-3 rounded-xl text-sm font-medium text-slate-600 hover:text-[#111727] hover:bg-amber-50 transition-all group">
                    <div className="w-7 h-7 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600 flex-shrink-0">
                      <Icon size={13} strokeWidth={1.8} />
                    </div>
                    {title}
                    <ChevronRight size={13} className="ml-auto text-slate-300 group-hover:text-slate-500" />
                  </Link>
                ))}
              </div>

              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mb-3">Company</p>
              <div className="space-y-1">
                <Link href="/about" onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-2.5 px-3 rounded-xl text-sm font-medium text-slate-600 hover:text-[#111727] hover:bg-slate-50 transition-all group">
                  About <ChevronRight size={13} className="text-slate-300 group-hover:text-slate-500" />
                </Link>
                <Link href="/blogs" onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-2.5 px-3 rounded-xl text-sm font-medium text-slate-600 hover:text-[#111727] hover:bg-slate-50 transition-all group">
                  Insights <ChevronRight size={13} className="text-slate-300 group-hover:text-slate-500" />
                </Link>
              </div>
            </nav>
            <div className="p-6 space-y-3 border-t border-slate-100">
              <Button variant="outline" className="w-full rounded-xl text-sm" onClick={() => { setMobileMenuOpen(false); goToSubmit(); }}>
                Discuss Your Deal
              </Button>
              <Button className="w-full gold-btn text-white rounded-xl text-sm" onClick={() => { setMobileMenuOpen(false); goToSubmit(); }}>
                Submit a Deal
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Navbar */}
      <header className={cn("fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm" : "bg-transparent")}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">

            <Link href="/" className={cn("relative flex-shrink-0 transition-all duration-300 rounded-xl overflow-hidden",
              scrolled ? "w-36 h-10 bg-[#111727] px-2 py-1" : "w-36 h-10")}>
              <Image src="/Vynra_Capital_Logo.png" alt="Vynra Capital" fill className="object-contain" priority />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              <div className="relative">
                <button onClick={() => setDropdownOpen(v => !v)}
                  className={cn("flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200",
                    scrolled ? "text-slate-600 hover:text-[#111727] hover:bg-slate-50" : "text-white/80 hover:text-white hover:bg-white/10")}>
                  Financing Solutions
                  <ChevronRight size={14} className={cn("transition-transform duration-200", dropdownOpen ? "rotate-90" : "rotate-0")} />
                </button>
                {dropdownOpen && (
                  <div className="absolute top-full left-0 mt-3 z-50 w-[620px] p-4 bg-white rounded-2xl shadow-2xl border border-slate-100">
                    <div className="px-3 pb-3 mb-1 border-b border-slate-100">
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Financing Solutions</p>
                    </div>
                    <div className="grid grid-cols-2 gap-1 mt-2">
                      {navSolutionsPrimary.map(({ title, slug, desc, icon: Icon }) => (
                        <Link key={slug} href={`/solutions/${slug}`} onClick={() => setDropdownOpen(false)}
                          className="flex items-start gap-3 rounded-xl p-3.5 hover:bg-amber-50 transition-colors group">
                          <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600 group-hover:bg-amber-100 transition-colors flex-shrink-0 mt-0.5">
                            <Icon size={15} strokeWidth={1.8} />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-[#111727] group-hover:text-amber-700 leading-tight">{title}</p>
                            <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{desc}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="px-3 pt-3 pb-2 mt-2 border-t border-slate-100">
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mb-2">Additional Business Financing</p>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      {navSolutionsBusiness.map(({ title, slug, desc, icon: Icon }) => (
                        <Link key={slug} href={`/solutions/${slug}`} onClick={() => setDropdownOpen(false)}
                          className="flex items-start gap-3 rounded-xl p-3.5 hover:bg-amber-50 transition-colors group">
                          <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600 group-hover:bg-amber-100 transition-colors flex-shrink-0 mt-0.5">
                            <Icon size={15} strokeWidth={1.8} />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-[#111727] group-hover:text-amber-700 leading-tight">{title}</p>
                            <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{desc}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-3 pt-3 border-t border-slate-100 px-3 flex items-center justify-between">
                      <p className="text-xs text-slate-400">Not sure which financing path fits?</p>
                      <Button size="sm" className="gold-btn text-white text-xs rounded-lg h-7 px-3 font-semibold"
                        onClick={() => { setDropdownOpen(false); goToSubmit(); }}>
                        Discuss Your Deal <ArrowRight size={11} className="ml-1.5" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {topNav.map(({ label, href }) => (
                <Link key={href} href={href} className={cn("px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200",
                  scrolled ? "text-slate-600 hover:text-[#111727] hover:bg-slate-50" : "text-white/80 hover:text-white hover:bg-white/10")}>
                  {label}
                </Link>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <Button variant="ghost" className={cn("text-sm font-medium",
                scrolled ? "text-slate-600 hover:text-[#111727] hover:bg-slate-50" : "text-white/80 hover:text-white hover:bg-white/10")}
                onClick={goToSubmit}>
                Discuss Your Deal
              </Button>
              <Button className="gold-btn text-white text-sm font-semibold px-5 rounded-xl shadow-none hover:shadow-md hover:shadow-amber-200 transition-all duration-300"
                onClick={goToSubmit}>
                Submit a Deal <ArrowRight size={14} className="ml-1.5" />
              </Button>
            </div>

            <Button variant="ghost" size="icon" className={cn("lg:hidden", scrolled ? "text-[#111727]" : "text-white")}
              onClick={() => setMobileMenuOpen(true)}>
              <Menu size={22} />
            </Button>
          </div>
        </div>
      </header>
    </>
  );
}