import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function DisclosuresPage() {
  return (
    <>
      <SiteHeader />

      <main className="bg-slate-50 pt-24 pb-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <div className="bg-[#111727] px-6 py-8 sm:px-10 sm:py-10">
              <p className="text-amber-400 text-[10px] font-semibold uppercase tracking-[0.35em] mb-3">
                Legal
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Disclosures
              </h1>
              <p className="mt-3 text-white/60 text-sm sm:text-base">
                Effective Date: June 4, 2026
              </p>
            </div>

            <div className="px-6 py-8 sm:px-10 sm:py-10 space-y-8">
              <section className="space-y-3">
                <h2 className="text-xl font-semibold text-[#111727]">Broker Relationship</h2>
                <p className="text-sm leading-7 text-slate-700">
                  Vynra Capital is a commercial finance brokerage and capital advisory firm. We are not a direct lender.
                  Financing is provided by third-party lending partners.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-xl font-semibold text-[#111727]">No Guarantee of Approval</h2>
                <p className="text-sm leading-7 text-slate-700">
                  Loan approval, terms, rates, and funding timelines are subject to lender underwriting criteria, borrower
                  qualifications, and market conditions.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-xl font-semibold text-[#111727]">Informational Use Only</h2>
                <p className="text-sm leading-7 text-slate-700">
                  The content on this website is for informational purposes only and does not constitute legal, tax, or
                  financial advice, and is not an offer or commitment to lend.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
