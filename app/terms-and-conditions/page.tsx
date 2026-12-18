const heroRows = [
  { label: "Below", value: "REAL ESTATE INVESTOR FINANCING" },
  { label: "Headline", value: "DSCR, Fix-and-Flip & Hard Money Loans - Structured to Close." },
  { label: "Subtending Copy", value: "Vynra Capital helps real estate investors finance rental properties, acquisitions, renovations, and time-sensitive opportunities through relationships with 50+ lenders." },
  { label: "Supporting Line", value: "Purchase and refinance solutions | Cash-out available | Business-purpose loans for LLCs and corporations" },
  {
    label: "Buttons",
    value: (
      <div className="space-y-1 pt-1">
        <div className="flex items-center gap-2 text-[15px] font-medium text-[#1e2d38]">
          <span className="text-[#1e2d38]">•</span>
          <span>Primary: Discuss Your Deal</span>
        </div>
        <div className="flex items-center gap-2 text-[15px] font-medium text-[#1e2d38]">
          <span className="text-[#1e2d38]">•</span>
          <span>Secondary: Get Pre-Qualified</span>
        </div>
      </div>
    ),
  },
];

const programCards = [
  {
    title: "DSCR Loans",
    text: "Finance rental properties using property cash flow - not personal income.",
  },
  {
    title: "Fix-and-Flip Loans",
    text: "Purchase and renovation financing for experienced and first-time investors.",
  },
  {
    title: "Hard Money & Bridge",
    text: "Fast, asset-based financing for acquisitions, renovations, cash-outs, and urgent opportunities.",
  },
];

const homepageOrder = [
  "Hero with investor-financing message",
  "Three priority program cards",
  "Which Loan Fits Your Deal? comparison",
  "Priority recent closings",
  "Why Investors Choose Vynra",
  "Four-step process",
  "Investor-focused FAQs",
];

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-[#f6f7f9] px-4 py-8 text-[#1a2d3d] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1160px]">
        <h1 className="mb-4 text-[38px] font-extrabold tracking-[-0.04em] text-[#1d3d4c] sm:text-[42px]">
          1. Homepage Hero and Product Priority
        </h1>

        <div className="overflow-hidden border border-[#dfe8ee] bg-[#eef3f6]">
          {heroRows.map((row, index) => (
            <div
              key={row.label}
              className={`grid border-b border-[#dfe8ee] ${
                index === heroRows.length - 1 ? "border-b-0" : ""
              }`}
              style={{ gridTemplateColumns: "minmax(140px, 210px) minmax(0, 1fr)" }}
            >
              <div className="bg-[#edf3f5] px-5 py-4 text-[13px] font-bold uppercase tracking-[0.02em] text-[#1d3d4c] sm:text-[15px]">
                {row.label}
              </div>
              <div className="bg-[#e7eff3] px-5 py-4 text-[15px] leading-[1.5] text-[#1d3d4c] sm:text-[17px]">
                {typeof row.value === "string" ? row.value : row.value}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <h2 className="mb-4 text-[38px] font-extrabold tracking-[-0.05em] text-[#1d3d4c] sm:text-[44px]">
            Three Primary Program Cards
          </h2>

          <div className="grid grid-cols-1 gap-0 overflow-hidden border border-[#dfe8ee] bg-[#edf3f5] md:grid-cols-3">
            {programCards.map((card) => (
              <div
                key={card.title}
                className="border-b border-[#dfe8ee] bg-[#eaf1f4] px-5 py-4 md:border-b-0 md:border-r last:md:border-r-0"
              >
                <h3 className="mb-4 text-[20px] font-bold tracking-[-0.03em] text-[#1d3d4c] sm:text-[25px]">
                  {card.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-[#2a3744] sm:text-[16px]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 pb-4">
          <h2 className="mb-4 text-[38px] font-extrabold tracking-[-0.04em] text-[#1d3d4c] sm:text-[42px]">
            Homepage Section Order
          </h2>

          <ul className="space-y-2 text-[15px] font-medium text-[#1d3d4c] sm:text-[16px]">
            {homepageOrder.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-[0.55em] h-2.5 w-2.5 shrink-0 rounded-full bg-[#1d3d4c]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
