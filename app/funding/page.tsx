// app/funding/page.tsx
"use client";

import FundingForm from "@/components/FundingForm";

export default function FundingPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-[#111727]">Check Funding Options</h1>
          <p className="mt-2 text-slate-600">
            Preliminary options may be available within 24–48 hours.
          </p>
        </div>

        <div className="rounded-3xl bg-white shadow-xl overflow-hidden">
          <FundingForm />
        </div>
      </div>
    </main>
  );
}
