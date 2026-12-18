"use client";

import { useEffect } from "react";

export default function ThankYouPage() {
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      typeof (window as any).gtag === "function"
    ) {
      (window as any).gtag("event", "conversion", {
        send_to: "AW-18101292614/lFcxCM-L-qEcEMacr7dD",
        value: 1.0,
        currency: "USD",
      });
    }
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center space-y-4 px-6">
        <div className="text-5xl mb-4">✅</div>
        <h1 className="text-3xl font-semibold text-slate-900">
          Thank You!
        </h1>
        <p className="text-slate-600 max-w-md mx-auto">
          We've received your request and a member of our team will be
          in touch with you shortly.
        </p>
        <a
          href="/"
          className="inline-block mt-6 px-6 py-3 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors"
        >
          Back to Home
        </a>
      </div>
    </main>
  );
}
