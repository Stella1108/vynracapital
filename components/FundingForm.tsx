 "use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Phone,
  Mail,
  DollarSign,
  Shield,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  User,
} from "lucide-react";

interface FundingFormData {
  fullName: string;
  phone: string;
  email: string;
  businessName: string;
  loanAmount: string;
  loanPurpose: string;
  timeInBusiness: string;
  annualRevenue: string;
  creditScore?: string;
  smsConsent: boolean;
  propertyValue?: string;
  rent?: string;
  occupancy?: string;
  purchaseOrRefi?: string;
  requestedLoanAmount?: string;
  purchasePrice?: string;
  rehabBudget?: string;
  estimatedArv?: string;
  investorExperience?: string;
  currentLiens?: string;
  requestedCashOut?: string;
  useOfFunds?: string;
  exitStrategy?: string;
}

const STEPS = ["Contact", "Loan Type", "Property and Deal"] as const;

const loanRanges = [
  "$25K – $50K",
  "$50K – $100K",
  "$100K – $500K",
  "$500K – $1M",
  "$1M – $5M",
  "$5M+",
];

const loanPurposes = [
  { value: "dscr", label: "DSCR" },
  { value: "fix-flip", label: "Fix-and-Flip" },
  { value: "hard-money", label: "Hard Money" },
  { value: "bridge", label: "Bridge" },
  { value: "other", label: "Other / Not Sure" },
];

const EMPTY_FORM: FundingFormData = {
  fullName: "",
  phone: "",
  email: "",
  businessName: "",
  loanAmount: "",
  loanPurpose: "",
  timeInBusiness: "",
  annualRevenue: "",
  creditScore: "",
  smsConsent: false,
  propertyValue: "",
  rent: "",
  occupancy: "",
  purchaseOrRefi: "",
  requestedLoanAmount: "",
  purchasePrice: "",
  rehabBudget: "",
  estimatedArv: "",
  investorExperience: "",
  currentLiens: "",
  requestedCashOut: "",
  useOfFunds: "",
  exitStrategy: "",
};

const digitsOnly = (v: string) => v.replace(/\D/g, "");

function formatUSPhone(raw: string): string {
  const digits = digitsOnly(raw).slice(0, 10);
  if (digits.length === 0) return "";
  if (digits.length <= 3) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function validateUSPhone(phone: string): string | null {
  const digits = digitsOnly(phone);

  if (digits.length < 10) return "Please enter a complete 10-digit US phone number.";
  if (digits.length > 10) return "Phone number must be exactly 10 digits.";

  const areaCode = digits.slice(0, 3);
  const exchange = digits.slice(3, 6);
  const subscriber = digits.slice(6);

  if (areaCode[0] === "0" || areaCode[0] === "1")
    return "Invalid area code. Area codes cannot start with 0 or 1.";

  if (areaCode[1] === "1" && areaCode[2] === "1")
    return "Invalid area code. Please enter a real US area code.";

  if (areaCode[0] === areaCode[1] && areaCode[1] === areaCode[2])
    return "Invalid area code. Please enter a real US area code.";

  if (exchange[0] === "0" || exchange[0] === "1")
    return "Invalid phone number format. Please enter a valid US number.";

  if (exchange[1] === "1" && exchange[2] === "1")
    return "Invalid phone number format. Please enter a valid US number.";

  if (subscriber === "0000")
    return "Invalid phone number. Please enter a real number.";

  const fakePatterns = [
    /^(\d)\1{9}$/,
    /^1234567890$/,
    /^0123456789$/,
    /^9876543210$/,
    /^1231231234$/,
    /^5555555555$/,
  ];

  if (fakePatterns.some((re) => re.test(digits)))
    return "This appears to be a fake or test number. Please enter your real phone number.";

  return null;
}

export default function FundingForm() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<FundingFormData>(EMPTY_FORM);
  const [phoneTouched, setPhoneTouched] = useState(false);

  useEffect(() => {
    const requestedLoanType = new URLSearchParams(window.location.search).get("loanType");
    const selectedLoanType = loanPurposes.find(({ value }) => value === requestedLoanType);
    if (selectedLoanType) {
      setFormData((prev) => ({ ...prev, loanPurpose: selectedLoanType.value }));
    }
  }, []);

  const update = <K extends keyof FundingFormData>(field: K, value: FundingFormData[K]) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatUSPhone(e.target.value);
    update("phone", formatted);
  };

  const handlePhoneBlur = () => setPhoneTouched(true);

  const resetForm = () => {
    setStep(0);
    setSubmitted(false);
    setPhoneTouched(false);
    setFormData(EMPTY_FORM);
  };

  const phoneError = validateUSPhone(formData.phone);
  const isPhoneValid = phoneError === null && digitsOnly(formData.phone).length === 10;

  const canProceedStep0 =
    formData.fullName.trim() &&
    isPhoneValid &&
    formData.email.trim() &&
    formData.smsConsent;

  const canProceedStep1 =
    formData.loanAmount &&
    formData.loanPurpose;

  const selectedLoanPurpose = loanPurposes.find((p) => p.value === formData.loanPurpose);

  const canSubmit = (() => {
    switch (formData.loanPurpose) {
      case "dscr":
        return (
          !!formData.propertyValue &&
          !!formData.rent &&
          !!formData.occupancy &&
          !!formData.purchaseOrRefi &&
          !!formData.requestedLoanAmount
        );
      case "fix-flip":
        return (
          !!formData.purchasePrice &&
          !!formData.rehabBudget &&
          !!formData.estimatedArv &&
          !!formData.investorExperience
        );
      case "hard-money":
        return (
          !!formData.propertyValue &&
          !!formData.currentLiens &&
          !!formData.requestedCashOut &&
          !!formData.useOfFunds &&
          !!formData.exitStrategy
        );
      case "bridge":
        return (
          !!formData.propertyValue &&
          !!formData.currentLiens &&
          !!formData.requestedLoanAmount &&
          !!formData.exitStrategy
        );
      default:
        return !!formData.loanAmount;
    }
  })();

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/submit-funding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed");

      type GtagWindow = Window & {
        gtag?: (
          command: string,
          eventName: string,
          params?: Record<string, string | number | boolean>,
        ) => void;
      };

      if (typeof window !== "undefined") {
        const gtagWindow = window as GtagWindow;
        if (typeof gtagWindow.gtag === "function") {
          gtagWindow.gtag("event", "conversion", {
            send_to: "AW-18101292614/lFcxCM-L-qEcEMacr7dD",
            value: 1.0,
            currency: "USD",
          });
        }
      }

      router.push("/thank-you");
    } catch (err) {
      console.error("Submit error:", err);
      alert("Something went wrong. Please try again or call us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
      <div className="relative bg-[#111727] px-8 pt-8 pb-7 flex-shrink-0">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center flex-shrink-0">
            <DollarSign size={20} className="text-white" />
          </div>
          <div>
            <p className="text-white font-bold text-lg leading-tight">Check Funding Options</p>
            <p className="text-white/45 text-xs mt-0.5">Preliminary options may be available within 24–48 hours</p>
          </div>
        </div>

        {!submitted && (
          <div className="flex items-center gap-2">
            {STEPS.map((label, i) => (
              <div key={label} className="flex items-center gap-2 flex-1 last:flex-none">
                <div className="flex items-center gap-1.5">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold transition-all duration-300 ${
                      i < step
                        ? "bg-amber-500 text-white"
                        : i === step
                        ? "bg-white text-[#111727]"
                        : "bg-white/15 text-white/35"
                    }`}
                  >
                    {i < step ? <CheckCircle2 size={13} /> : i + 1}
                  </div>
                  <span
                    className={`text-[11px] font-semibold transition-colors duration-200 ${
                      i === step
                        ? "text-white"
                        : i < step
                        ? "text-amber-400"
                        : "text-white/30"
                    }`}
                  >
                    {label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="flex-1 h-px bg-white/15 mx-1">
                    <div
                      className="h-full bg-amber-500 transition-all duration-500"
                      style={{ width: i < step ? "100%" : "0%" }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="px-8 py-7 overflow-y-auto flex-1">
        {submitted ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-green-50 border-2 border-green-200 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={30} className="text-green-500" />
            </div>
            <h3 className="text-[#111727] font-bold text-xl mb-2">Request Received!</h3>
            <p className="text-slate-700 text-sm leading-relaxed max-w-xs mx-auto mb-6">
              A Vynra Capital advisor will review your request and reach out with preliminary options that may be available within 24–48 hours.
            </p>

            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 text-left mb-6">
              <p className="text-[10px] text-amber-700 uppercase tracking-widest font-semibold mb-2">
                What happens next
              </p>
              {[
                "We review your financing profile",
                "Match you with optimal capital sources",
                "Present available options and next steps",
              ].map((t) => (
                <div key={t} className="flex items-center gap-2 mt-2">
                  <ChevronRight size={13} className="text-amber-500 flex-shrink-0" />
                  <p className="text-slate-800 text-xs">{t}</p>
                </div>
              ))}
            </div>

            <Button
              onClick={resetForm}
              className="w-full h-11 rounded-xl bg-[#111727] hover:bg-amber-600 text-white font-semibold transition-colors duration-300"
            >
              Submit Another Request
            </Button>
          </div>
        ) : (
          <>
            {step === 0 && (
              <div className="space-y-4">
                <div>
                  <p className="text-[#111727] font-bold text-base">Your Contact Details</p>
                  <p className="text-slate-600 text-xs mt-0.5">
                    We&apos;ll use this to reach you with matched options.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold text-slate-900 flex items-center gap-1.5">
                    <User size={12} /> Full Name <span className="text-amber-600">*</span>
                  </Label>
                  <Input
                    value={formData.fullName}
                    onChange={(e) => update("fullName", e.target.value)}
                    className="h-11 rounded-xl border-slate-200 focus:border-amber-400 focus-visible:ring-amber-400/30 text-sm text-slate-900 placeholder:text-slate-400"
                    placeholder="John Doe"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold text-slate-900 flex items-center gap-1.5">
                      <Phone size={12} /> Phone <span className="text-amber-600">*</span>
                    </Label>
                    <Input
                      type="tel"
                      inputMode="numeric"
                      value={formData.phone}
                      onChange={handlePhoneChange}
                      onBlur={handlePhoneBlur}
                      maxLength={14}
                      className={`h-11 rounded-xl border text-sm text-slate-900 placeholder:text-slate-400 focus-visible:ring-amber-400/30 transition-colors ${
                        phoneTouched && phoneError
                          ? "border-red-400 focus:border-red-400 bg-red-50"
                          : phoneTouched && isPhoneValid
                          ? "border-green-400 focus:border-green-400 bg-green-50/40"
                          : "border-slate-200 focus:border-amber-400"
                      }`}
                      placeholder="(555) 123-4567"
                    />
                    {phoneTouched && phoneError && (
                      <p className="text-red-500 text-[11px] flex items-center gap-1 mt-0.5">
                        <span className="inline-block w-3.5 h-3.5 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center flex-shrink-0">
                          !
                        </span>
                        {phoneError}
                      </p>
                    )}
                    {phoneTouched && isPhoneValid && (
                      <p className="text-green-600 text-[11px] flex items-center gap-1 mt-0.5">
                        <CheckCircle2 size={11} className="flex-shrink-0" />
                        Looks good!
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold text-slate-900 flex items-center gap-1.5">
                      <Mail size={12} /> Email <span className="text-amber-600">*</span>
                    </Label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => update("email", e.target.value)}
                      className="h-11 rounded-xl border-slate-200 focus:border-amber-400 focus-visible:ring-amber-400/30 text-sm text-slate-900 placeholder:text-slate-400"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.smsConsent}
                      onChange={(e) => update("smsConsent", e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-amber-600 focus:ring-amber-500"
                    />
                    <span className="text-[12px] leading-5 text-slate-700">
                      By checking this box, I agree to receive SMS text messages from Vynra Capital regarding financing inquiries, appointment scheduling, account updates, and related services. Message frequency may vary. Message and data rates may apply. Reply STOP to opt out at any time. Reply HELP for assistance. Consent is not a condition of purchase.{" "}
                      <Link href="/privacy-policy" className="text-amber-700 underline underline-offset-2">
                        Privacy Policy
                      </Link>{" "}
                      and{" "}
                      <Link href="/terms-and-conditions" className="text-amber-700 underline underline-offset-2">
                        Terms & Conditions
                      </Link>
                      .
                    </span>
                  </label>
                </div>

                <div className="flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-xl p-3 mt-2">
                  <Shield size={13} className="text-slate-500 flex-shrink-0" />
                  <p className="text-slate-700 text-[11px]">
                    Your information is secure and never shared without your consent.
                  </p>
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <p className="text-[#111727] font-bold text-base">Loan Type</p>
                  <p className="text-slate-600 text-xs mt-0.5">Choose the financing option that fits your deal.</p>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold text-slate-900">
                    Loan Type <span className="text-amber-600">*</span>
                  </Label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {loanPurposes.map(({ value, label }) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => update("loanPurpose", value)}
                        className={`h-10 rounded-xl border text-xs font-semibold text-left px-3 transition-all duration-200 ${
                          formData.loanPurpose === value
                            ? "border-amber-500 bg-amber-50 text-amber-700"
                            : "border-slate-200 text-slate-800 hover:border-amber-300 hover:text-amber-600 hover:bg-amber-50/50"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold text-slate-900 flex items-center gap-1.5">
                    <DollarSign size={12} /> Requested Loan Amount <span className="text-amber-600">*</span>
                  </Label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {loanRanges.map((range) => (
                      <button
                        key={range}
                        type="button"
                        onClick={() => update("loanAmount", range)}
                        className={`h-10 rounded-xl border text-xs font-semibold transition-all duration-200 ${
                          formData.loanAmount === range
                            ? "border-amber-500 bg-amber-50 text-amber-700"
                            : "border-slate-200 text-slate-800 hover:border-amber-300 hover:text-amber-600 hover:bg-amber-50/50"
                        }`}
                      >
                        {range}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <p className="text-[#111727] font-bold text-base">Property &amp; Deal</p>
                  <p className="text-slate-600 text-xs mt-0.5">
                    {selectedLoanPurpose ? `Tell us about your ${selectedLoanPurpose.label.toLowerCase()} request.` : "Tell us about your deal."}
                  </p>
                </div>

                {formData.loanPurpose === "dscr" && (
                  <>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold text-slate-900">Property Value <span className="text-amber-600">*</span></Label>
                      <Input value={formData.propertyValue ?? ""} onChange={(e) => update("propertyValue", e.target.value)} className="h-11 rounded-xl border-slate-200 ..." placeholder="e.g. $450,000" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold text-slate-900">Estimated Rent <span className="text-amber-600">*</span></Label>
                      <Input value={formData.rent ?? ""} onChange={(e) => update("rent", e.target.value)} className="h-11 rounded-xl border-slate-200 ..." placeholder="e.g. $3,200/month" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold text-slate-900">Occupancy <span className="text-amber-600">*</span></Label>
                      <Input value={formData.occupancy ?? ""} onChange={(e) => update("occupancy", e.target.value)} className="h-11 rounded-xl border-slate-200 ..." placeholder="e.g. 95% / vacant but rent-ready" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold text-slate-900">Purchase or Refinance <span className="text-amber-600">*</span></Label>
                      <div className="grid grid-cols-2 gap-2">
                        {["Purchase", "Refinance", "Cash-Out"].map((opt) => (
                          <button key={opt} type="button" onClick={() => update("purchaseOrRefi", opt)} className={`h-11 rounded-xl border text-xs font-semibold transition-all duration-200 ${formData.purchaseOrRefi === opt ? "border-amber-500 bg-amber-50 text-amber-700" : "border-slate-200 text-slate-800 hover:border-amber-300 hover:text-amber-600"}`}>
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold text-slate-900">Requested Loan Amount <span className="text-amber-600">*</span></Label>
                      <Input value={formData.requestedLoanAmount ?? ""} onChange={(e) => update("requestedLoanAmount", e.target.value)} className="h-11 rounded-xl border-slate-200 ..." placeholder="e.g. $350,000" />
                    </div>
                  </>
                )}

                {formData.loanPurpose === "fix-flip" && (
                  <>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold text-slate-900">Purchase Price <span className="text-amber-600">*</span></Label>
                      <Input value={formData.purchasePrice ?? ""} onChange={(e) => update("purchasePrice", e.target.value)} className="h-11 rounded-xl border-slate-200 ..." placeholder="e.g. $280,000" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold text-slate-900">Rehab Budget <span className="text-amber-600">*</span></Label>
                      <Input value={formData.rehabBudget ?? ""} onChange={(e) => update("rehabBudget", e.target.value)} className="h-11 rounded-xl border-slate-200 ..." placeholder="e.g. $90,000" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold text-slate-900">Estimated ARV <span className="text-amber-600">*</span></Label>
                      <Input value={formData.estimatedArv ?? ""} onChange={(e) => update("estimatedArv", e.target.value)} className="h-11 rounded-xl border-slate-200 ..." placeholder="e.g. $520,000" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold text-slate-900">Experience <span className="text-amber-600">*</span></Label>
                      <Input value={formData.investorExperience ?? ""} onChange={(e) => update("investorExperience", e.target.value)} className="h-11 rounded-xl border-slate-200 ..." placeholder="e.g. 2 flips completed" />
                    </div>
                  </>
                )}

                {(formData.loanPurpose === "hard-money" || formData.loanPurpose === "bridge") && (
                  <>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold text-slate-900">Property Value <span className="text-amber-600">*</span></Label>
                      <Input value={formData.propertyValue ?? ""} onChange={(e) => update("propertyValue", e.target.value)} className="h-11 rounded-xl border-slate-200 ..." placeholder="e.g. $550,000" />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold text-slate-900">Current Liens <span className="text-amber-600">*</span></Label>
                      <Input value={formData.currentLiens ?? ""} onChange={(e) => update("currentLiens", e.target.value)} className="h-11 rounded-xl border-slate-200 ..." placeholder="e.g. $180,000" />
                    </div>
                    {formData.loanPurpose === "hard-money" && (
                      <>
                        <div className="space-y-1.5">
                          <Label className="text-xs font-semibold text-slate-900">Requested Cash-Out <span className="text-amber-600">*</span></Label>
                          <Input value={formData.requestedCashOut ?? ""} onChange={(e) => update("requestedCashOut", e.target.value)} className="h-11 rounded-xl border-slate-200 ..." placeholder="e.g. $120,000" />
                        </div>
                        <div className="space-y-1.5">
                          <Label className="text-xs font-semibold text-slate-900">Use of Funds <span className="text-amber-600">*</span></Label>
                          <Input value={formData.useOfFunds ?? ""} onChange={(e) => update("useOfFunds", e.target.value)} className="h-11 rounded-xl border-slate-200 ..." placeholder="e.g. Renovations, new acquisition, debt payoff" />
                        </div>
                      </>
                    )}
                    {(formData.loanPurpose === "bridge" || formData.loanPurpose === "hard-money") && (
                      <div className="space-y-1.5">
                        <Label className="text-xs font-semibold text-slate-900">Requested Loan Amount <span className="text-amber-600">*</span></Label>
                        <Input value={formData.requestedLoanAmount ?? ""} onChange={(e) => update("requestedLoanAmount", e.target.value)} className="h-11 rounded-xl border-slate-200 ..." placeholder="e.g. $250,000" />
                      </div>
                    )}
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold text-slate-900">Exit Strategy <span className="text-amber-600">*</span></Label>
                      <Input value={formData.exitStrategy ?? ""} onChange={(e) => update("exitStrategy", e.target.value)} className="h-11 rounded-xl border-slate-200 ..." placeholder="e.g. sell, refinance, or stabilize" />
                    </div>
                  </>
                )}

                {formData.loanPurpose && formData.loanPurpose !== "dscr" && formData.loanPurpose !== "fix-flip" && formData.loanPurpose !== "hard-money" && formData.loanPurpose !== "bridge" && (
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold text-slate-900">Project Details <span className="text-amber-600">*</span></Label>
                    <Input value={formData.requestedLoanAmount ?? ""} onChange={(e) => update("requestedLoanAmount", e.target.value)} className="h-11 rounded-xl border-slate-200 ..." placeholder="Tell us about your deal" />
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center gap-3 mt-6">
              {step > 0 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep((s) => s - 1)}
                  className="flex-1 h-11 rounded-xl border-slate-200 text-slate-800 font-semibold text-sm hover:bg-slate-50"
                >
                  Back
                </Button>
              )}

              {step < 2 ? (
                <Button
                  type="button"
                  disabled={step === 0 ? !canProceedStep0 : !canProceedStep1}
                  onClick={() => {
                    if (step === 0) setPhoneTouched(true);
                    if (step === 0 && !canProceedStep0) return;
                    if (step === 1 && !canProceedStep1) return;
                    setStep((s) => s + 1);
                  }}
                  className="flex-1 h-11 rounded-xl bg-[#111727] hover:bg-amber-600 text-white font-semibold text-sm transition-colors duration-300 disabled:opacity-40 group"
                >
                  Continue
                  <ArrowRight size={14} className="ml-1.5 group-hover:translate-x-0.5 transition-transform" />
                </Button>
              ) : (
                <Button
                  type="button"
                  disabled={!canSubmit || loading}
                  onClick={handleSubmit}
                  className="flex-1 h-11 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold text-sm transition-all duration-300 disabled:opacity-40 shadow-lg shadow-amber-500/20"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Processing…
                    </span>
                  ) : (
                    <>
                      Submit Request
                      <ArrowRight size={14} className="ml-1.5" />
                    </>
                  )}
                </Button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
