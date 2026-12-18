// app/blogs/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight, Clock, TrendingUp, Landmark,
  Building2, Briefcase, Zap, ChevronRight,
  Calendar, BookOpen, Tag,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categoryIcon: React.ElementType;
  readTime: string;
  date: string;
  featured?: boolean;
};

const BLOGS: BlogPost[] = [
  // Add blog posts here
];

const featuredPosts = BLOGS.filter((b) => b.featured);
const remainingPosts = BLOGS.filter((b) => !b.featured);

function BlogCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  const Icon = post.categoryIcon;
  return (
    <Link href={`/blogs/${post.slug}`} className="group block h-full">
      <Card
        className={cn(
          "h-full border border-slate-100 shadow-none bg-white rounded-2xl overflow-hidden",
          "hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:border-amber-200",
          "transition-all duration-300 hover:-translate-y-1.5"
        )}
      >
        {/* Thumbnail */}
        <div
          className={cn(
            "relative w-full overflow-hidden",
            featured ? "h-52" : "h-44"
          )}
          style={{ background: "linear-gradient(135deg, #111727 0%, #1a2236 100%)" }}
        >
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{ backgroundImage: "radial-gradient(#b45309 1px, transparent 1px)", backgroundSize: "28px 28px" }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#111727] via-[#1a2236] to-[#111727]" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/70 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center backdrop-blur-sm">
              <Icon size={featured ? 28 : 22} className="text-amber-400" strokeWidth={1.5} />
            </div>
          </div>
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] text-amber-400 bg-amber-500/15 border border-amber-500/20 rounded-full px-3 py-1 font-semibold uppercase tracking-widest backdrop-blur-sm">
              <Tag size={8} />
              {post.category}
            </span>
            {featured && (
              <span className="inline-flex items-center gap-1 text-[10px] text-white/50 bg-white/8 border border-white/12 rounded-full px-3 py-1 font-medium uppercase tracking-widest backdrop-blur-sm">
                Featured
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <CardContent className={cn("flex flex-col", featured ? "p-7" : "p-6")}>
          <h3
            className={cn(
              "font-bold text-[#111727] leading-snug mb-3",
              "group-hover:text-amber-700 transition-colors duration-200",
              "[display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical] overflow-hidden",
              featured ? "text-[1.05rem]" : "text-[0.95rem]"
            )}
          >
            {post.title}
          </h3>
          <p className="text-slate-500 text-sm leading-relaxed flex-1 mb-5 [display:-webkit-box] [-webkit-line-clamp:3] [-webkit-box-orient:vertical] overflow-hidden">
            {post.excerpt}
          </p>

          {/* Footer row */}
          <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-auto">
            <div className="flex items-center gap-3.5 text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <Calendar size={10} className="text-slate-300" />
                {post.date}
              </span>
              <span className="w-px h-3 bg-slate-200" />
              <span className="flex items-center gap-1.5">
                <Clock size={10} className="text-slate-300" />
                {post.readTime}
              </span>
            </div>
            <div className="w-7 h-7 rounded-full bg-slate-50 group-hover:bg-amber-50 border border-slate-100 group-hover:border-amber-200 flex items-center justify-center transition-all duration-200">
              <ArrowRight
                size={13}
                className="text-slate-400 group-hover:text-amber-600 group-hover:translate-x-0.5 transition-all duration-200"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

function SectionHeading({
  badge,
  title,
  count,
}: {
  badge: string;
  title: string;
  count?: number;
}) {
  return (
    <div className="flex items-end justify-between mb-10">
      <div>
        <Badge
          variant="outline"
          className="border-amber-200 text-amber-700 bg-amber-50 text-[10px] uppercase tracking-widest mb-3 flex items-center gap-1.5 w-fit"
        >
          <BookOpen size={9} />
          {badge}
        </Badge>
        <h2 className="font-display text-3xl lg:text-4xl text-[#111727] leading-tight">{title}</h2>
      </div>
      {count !== undefined && (
        <span className="text-xs text-slate-400 font-medium mb-1 hidden sm:block">
          {count} article{count !== 1 ? "s" : ""}
        </span>
      )}
    </div>
  );
}

export default function BlogsPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(BLOGS.map((b) => b.category)));

  const filteredRemaining = activeCategory
    ? BLOGS.filter((p) => !p.featured && p.category === activeCategory)
    : remainingPosts;

  const filteredFeatured = activeCategory
    ? featuredPosts.filter((p) => p.category === activeCategory)
    : featuredPosts;

  const showFeaturedSection = filteredFeatured.length > 0;

  return (
    <>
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
      `}</style>

      <SiteHeader />

      <main className="min-h-screen bg-white antialiased">

        {/* ══ HERO ══ */}
        <section className="bg-[#111727] relative pt-32 pb-24 overflow-hidden">
          <div className="absolute inset-0 grid-pattern" />
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-amber-500/4 blur-[120px]" />
          <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] rounded-full bg-blue-600/4 blur-[80px]" />
          <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-amber-500/40 to-transparent" />

          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <nav className="flex items-center gap-2 mb-10 text-[11px] text-white/25">
              <Link href="/" className="hover:text-white/55 transition-colors duration-200">Home</Link>
              <ChevronRight size={11} className="text-white/20" />
              <span className="text-white/50">Insights & Resources</span>
            </nav>

            <div className="max-w-3xl">
              <Badge
                variant="outline"
                className="border-white/15 bg-white/8 text-white/60 text-[10px] uppercase tracking-widest px-4 py-1.5 mb-7 rounded-full flex items-center gap-2 w-fit"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                Insights & Resources
              </Badge>

              <h1 className="font-display text-5xl lg:text-[3.75rem] text-white leading-[1.06] mb-6">
                Capital Insights for
                <span className="block text-amber-400 mt-1.5">Investors & Business Owners.</span>
              </h1>

              <p className="text-white/50 text-lg leading-relaxed max-w-lg">
                Expert guidance on SBA loans, DSCR financing, bridge capital, commercial real estate,
                and more — written by our advisory team.
              </p>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-x-10 gap-y-5 mt-12">
              {[
                { v: BLOGS.length > 0 ? `${BLOGS.length}` : "—", l: "Articles Published" },
                { v: categories.length > 0 ? `${categories.length}` : "—", l: "Loan Categories" },
                { v: "Free", l: "Always" },
              ].map(({ v, l }) => (
                <div key={l} className="flex items-center gap-3.5">
                  <div className="w-px h-9 bg-amber-500/35" />
                  <div>
                    <p className="text-amber-400 font-bold text-xl leading-none">{v}</p>
                    <p className="text-white/30 text-[11px] mt-1 font-medium">{l}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Wave divider */}
          <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
            <svg viewBox="0 0 1440 56" fill="white" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full">
              <path d="M0,56 C480,0 960,0 1440,56 L1440,56 L0,56 Z" />
            </svg>
          </div>
        </section>

        {/* ══ CATEGORY PILLS — only show when there are blogs ══ */}
        {BLOGS.length > 0 && (
          <section className="pt-12 pb-0 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-[11px] text-slate-400 font-semibold uppercase tracking-widest mr-1">Browse:</span>
                <button
                  onClick={() => setActiveCategory(null)}
                  className={cn(
                    "px-4 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200",
                    activeCategory === null
                      ? "bg-[#111727] text-amber-400 border-[#111727]"
                      : "text-slate-500 bg-white border-slate-200 hover:border-amber-300 hover:text-amber-700 hover:bg-amber-50"
                  )}
                >
                  All Topics
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat === activeCategory ? null : cat)}
                    className={cn(
                      "px-4 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200",
                      activeCategory === cat
                        ? "bg-[#111727] text-amber-400 border-[#111727]"
                        : "text-slate-500 bg-white border-slate-200 hover:border-amber-300 hover:text-amber-700 hover:bg-amber-50"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ══ FEATURED POSTS ══ */}
        {showFeaturedSection && (
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <SectionHeading
                badge="Featured Guides"
                title="Most-Read Articles"
                count={filteredFeatured.length}
              />
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredFeatured.map((post) => (
                  <BlogCard key={post.slug} post={post} featured />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ══ ALL POSTS ══ */}
        {filteredRemaining.length > 0 && (
          <section className={cn("pb-24 bg-white", showFeaturedSection ? "pt-4" : "pt-16")}>
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              {showFeaturedSection && (
                <div className="h-px bg-slate-100 mb-14" />
              )}
              <SectionHeading
                badge={activeCategory ? `${activeCategory} Articles` : "All Articles"}
                title={activeCategory ? `${activeCategory} Guides` : "All Articles"}
                count={filteredRemaining.length}
              />
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRemaining.map((post) => (
                  <BlogCard key={post.slug} post={post} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ══ EMPTY STATE ══ */}
        {BLOGS.length === 0 || (filteredFeatured.length === 0 && filteredRemaining.length === 0) ? (
          <section className="py-32 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-500 mb-6 border border-amber-100">
                <BookOpen size={26} strokeWidth={1.5} />
              </div>
              <h3 className="text-[#111727] font-bold text-xl mb-2">
                {BLOGS.length === 0 ? "Articles Coming Soon" : "No articles in this category yet"}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-7 max-w-xs">
                {BLOGS.length === 0
                  ? "We\u2019re working on expert guides across SBA loans, DSCR, bridge capital, and more. Check back soon."
                  : "We\u2019re working on more content for this topic. Browse all articles in the meantime."}
              </p>
              {BLOGS.length > 0 && (
                <Button
                  variant="outline"
                  className="rounded-xl text-sm border-slate-200 hover:border-amber-300 hover:text-amber-700 hover:bg-amber-50 transition-all duration-200 h-10"
                  onClick={() => setActiveCategory(null)}
                >
                  View All Articles
                </Button>
              )}
            </div>
          </section>
        ) : null}

        {/* ══ CTA STRIP ══ */}
        <section className="py-20 bg-[#111727] relative overflow-hidden">
          <div className="absolute inset-0 dot-pattern opacity-[0.04]" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/15 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-amber-500/4 blur-[80px]" />

          <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <Badge
              variant="outline"
              className="border-amber-500/25 text-amber-400 bg-amber-500/8 text-[10px] uppercase tracking-widest mb-6 rounded-full px-4 py-1.5 flex items-center gap-2 w-fit mx-auto"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              Ready to Move Forward?
            </Badge>

            <h2 className="font-display text-4xl lg:text-5xl text-white leading-[1.1] mb-5">
              Have Questions About Your
              <span className="block text-amber-400 mt-1">Financing Options?</span>
            </h2>

            <p className="text-white/45 text-base leading-relaxed mb-10 max-w-lg mx-auto">
              Our advisory team is here to help you choose the right loan structure — no credit pull,
              no obligation. Most decisions within 24–48 hours.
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
              <Link href="/#solutions">
                <Button
                  size="lg"
                  variant="outline"
                  className="border border-white/20 text-white/80 bg-transparent hover:bg-white/8 hover:border-white/40 hover:text-white rounded-xl text-base px-10 transition-all duration-300 h-14"
                >
                  Browse Loan Products
                </Button>
              </Link>
            </div>
          </div>
        </section>

      </main>

      <SiteFooter />
    </>
  );
}
