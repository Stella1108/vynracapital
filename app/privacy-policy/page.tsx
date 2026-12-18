import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function PrivacyPolicyPage() {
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
                Privacy Policy
              </h1>
              <p className="mt-3 text-white/60 text-sm sm:text-base">
                Effective Date: June 4, 2026
              </p>
            </div>

            <div className="px-6 py-8 sm:px-10 sm:py-10 space-y-8">
              <section className="space-y-3">
                <h2 className="text-xl font-semibold text-[#111727]">Information We Collect</h2>
                <p className="text-sm leading-7 text-slate-700">
                  We collect information you provide directly to us, including your name, email address, phone number,
                  business details, and any other information submitted through our forms.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-xl font-semibold text-[#111727]">How We Use Information</h2>
                <p className="text-sm leading-7 text-slate-700">
                  We use the information we collect to respond to financing inquiries, schedule appointments, provide
                  account updates, deliver customer support, and send promotional information where permitted.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-xl font-semibold text-[#111727]">SMS/Text Messaging</h2>
                <p className="text-sm leading-7 text-slate-700">
                  When you provide your mobile phone number and consent to receive text messages from Vynra Capital, we may
                  send messages regarding financing inquiries, appointment scheduling, account updates, customer service
                  communications, and promotional information. Message frequency may vary. Message and data rates may apply.
                  You may opt out at any time by replying STOP. For assistance, reply HELP or contact us directly.
                </p>
                <p className="text-sm leading-7 text-slate-700">
                  Vynra Capital does not sell, rent, or share mobile phone numbers, SMS consent records, or SMS opt-in data
                  with third parties for marketing or promotional purposes. Information may be shared only with service
                  providers necessary to deliver messaging services, CRM services, scheduling services, and related business
                  operations under confidentiality obligations.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-xl font-semibold text-[#111727]">Information Sharing</h2>
                <p className="text-sm leading-7 text-slate-700">
                  We may share information with service providers that help us operate our website, CRM, communications,
                  and scheduling systems. We do not share SMS consent data for marketing purposes.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-xl font-semibold text-[#111727]">Contact Us</h2>
                <p className="text-sm leading-7 text-slate-700">
                  If you have questions about this Privacy Policy, contact Vynra Capital through the contact information
                  listed on our website.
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
