import {
  Building2,
  Landmark,
  TrendingUp,
  Briefcase,
  Zap,
  BarChart3,
  DollarSign,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────

export type Transaction = {
  amount: string;
  title: string;
  location: string;
  detail: string;
};

export type RequiredDocument = {
  label: string;
  note?: string; // optional clarification e.g. "if applicable"
};

export type LoanProduct = {
  slug: string;
  icon: React.ElementType;
  badge: string;
  headline: string;
  subheadline: string;
  overview: string;
  seoKeywords: string[];
  terms: {
    term: string;
    amortization: string;
    rateStructure: string;
  };
  loanRange: {
    min: string;
    max: string;
  };
  positioning: string;
  highlights: string[];
  useCases: { title: string; desc: string }[];
  ctaLabel: string;
  requiredDocuments: RequiredDocument[]; // ✅ NEW
  representativeTransactions: Transaction[];
};

// ─── Loan Products ────────────────────────────────────────────

export const loanProducts: LoanProduct[] = [
  // ─────────────────────────────────────────────
  // 1. SBA LOANS
  // ─────────────────────────────────────────────
  {
    slug: "sba-loans",
    icon: Building2,
    badge: "Government-Backed Financing",
    headline: "SBA Loans",
    subheadline: "Long-Term Financing for Business Growth",
    overview:
      "SBA loans provide government-backed financing designed to support business acquisitions, owner-occupied commercial real estate, expansion, and working capital. These loans offer stability through extended repayment structures.",
    seoKeywords: [
      "SBA loans",
      "SBA 7(a) loans",
      "SBA business acquisition financing",
      "SBA commercial real estate loans",
    ],
    terms: {
      term: "10 years (business acquisition) or up to 25 years (real estate)",
      amortization: "Fully amortizing",
      rateStructure: "Typically variable, some fixed components",
    },
    loanRange: { min: "$150,000", max: "$5,000,000" },
    positioning:
      "Vynra Capital structures SBA loans to strengthen long-term business stability, improve balance sheet positioning, and prepare borrowers for future growth, refinancing, or expansion.",
    highlights: [
      "Business acquisition financing",
      "Owner-occupied commercial real estate",
      "Working capital & expansion",
      "Longer repayment periods",
      "Government-backed security",
      "Competitive interest rates",
    ],
    useCases: [
      {
        title: "Business Acquisition",
        desc: "Finance the purchase of an existing business with SBA 7(a) up to $5M with favorable long-term terms.",
      },
      {
        title: "Owner-Occupied Real Estate",
        desc: "Acquire commercial property you operate from with up to 25-year amortization.",
      },
      {
        title: "Expansion Capital",
        desc: "Fund equipment, renovations, or new locations with structured SBA working capital lines.",
      },
    ],
    ctaLabel: "Apply for SBA Financing",
    // ✅ NEW
    requiredDocuments: [
      { label: "Personal tax returns", note: "2–3 years" },
      { label: "Business tax returns", note: "2–3 years" },
      { label: "Personal financial statement", note: "SBA Form 413" },
      {
        label: "Business financial statements",
        note: "P&L and Balance Sheet",
      },
      { label: "Debt schedule" },
      {
        label: "Business plan",
        note: "Required for acquisitions or startups",
      },
      { label: "Purchase agreement", note: "If applicable" },
      { label: "Resume of business owner(s)" },
      { label: "Bank statements", note: "3–6 months" },
    ],
    representativeTransactions: [
      {
        amount: "$350,000",
        title: "SBA Business Acquisition Loan",
        location: "Virginia Beach, VA",
        detail:
          "Financing for purchase of a successful tire shop by the long-time manager of the business.",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 2. CONSTRUCTION LOANS
  // ─────────────────────────────────────────────
  {
    slug: "construction-loans",
    icon: Zap,
    badge: "Development & Ground-Up Financing",
    headline: "Construction Loans",
    subheadline: "Development and Ground-Up Financing",
    overview:
      "Construction loans provide phased funding for ground-up and redevelopment projects. Funds are typically disbursed in draws based on construction milestones, enabling disciplined project execution.",
    seoKeywords: [
      "construction loans",
      "commercial construction financing",
      "multifamily construction loans",
    ],
    terms: {
      term: "12–36 months",
      amortization: "Interest-only during construction",
      rateStructure: "Generally adjustable or floating",
    },
    loanRange: { min: "$250,000", max: "$25,000,000+" },
    positioning:
      "Each construction loan is structured with a defined takeout strategy to ensure a smooth transition into permanent financing after project completion.",
    highlights: [
      "Ground-up construction funding",
      "Milestone-based draw schedules",
      "Interest-only during build phase",
      "Multifamily & commercial eligible",
      "Defined takeout strategy included",
      "Fast approval for qualified projects",
    ],
    useCases: [
      {
        title: "Ground-Up Development",
        desc: "Fund new residential or commercial construction with phased draws tied to milestones.",
      },
      {
        title: "Multifamily Projects",
        desc: "Finance 5+ unit multifamily builds with interest-only construction period up to 36 months.",
      },
      {
        title: "Redevelopment",
        desc: "Reposition or gut-renovate existing structures with flexible construction draw schedules.",
      },
    ],
    ctaLabel: "Finance Your Build",
    // ✅ NEW
    requiredDocuments: [
      { label: "Construction plans & budget" },
      { label: "General contractor agreement" },
      { label: "Project timeline" },
      { label: "Permits", note: "If available" },
      { label: "Borrower financials" },
      { label: "Entity documents" },
      { label: "Experience resume" },
    ],
    representativeTransactions: [
      {
        amount: "$6,500,000",
        title: "Bridge Loan – 72 Unit 55+ Residential Development",
        location: "Glen Cove, NY",
        detail:
          "Bridge financing structured to retire mezzanine capital and complete a 55+ residential development.",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 3. COMMERCIAL PURCHASE LOANS
  // ─────────────────────────────────────────────
  {
    slug: "commercial-purchase-loans",
    icon: Building2,
    badge: "Acquisition Financing",
    headline: "Commercial Purchase Loans",
    subheadline: "Acquisition Financing for Income-Producing Properties",
    overview:
      "Commercial purchase loans fund the acquisition of income-producing or owner-occupied commercial properties. These loans are structured to support both stabilized assets and value-add acquisitions.",
    seoKeywords: [
      "commercial purchase loans",
      "commercial real estate acquisition financing",
    ],
    terms: {
      term: "5–10 years typical",
      amortization: "20–25 years",
      rateStructure: "Fixed or adjustable depending on lender",
    },
    loanRange: { min: "$250,000", max: "$20MM+" },
    positioning:
      "Vynra Capital evaluates acquisition financing with an eye toward long-term asset performance and refinancing flexibility to ensure each purchase positions you optimally.",
    highlights: [
      "Income-producing property acquisition",
      "Owner-occupied commercial properties",
      "20–25 year amortization available",
      "Fixed & adjustable rate options",
      "Up to $20M+ deal sizes",
      "Refinancing-ready structuring",
    ],
    useCases: [
      {
        title: "Office & Retail Acquisition",
        desc: "Purchase office, retail, or mixed-use properties with conventional commercial mortgages.",
      },
      {
        title: "Industrial & Warehouse",
        desc: "Acquire light industrial, flex space, or logistics assets with long amortization schedules.",
      },
      {
        title: "Value-Add Plays",
        desc: "Finance commercial acquisitions with near-term value-add potential and bridge-to-perm options.",
      },
    ],
    ctaLabel: "Get Acquisition Financing",
    // ✅ NEW — mapped to "Commercial Real Estate Loans" docs
    requiredDocuments: [
      { label: "Purchase agreement or refinance details" },
      { label: "Rent roll" },
      { label: "Operating statements", note: "12–24 months" },
      { label: "Personal financial statement" },
      { label: "Business tax returns" },
      { label: "Entity documents" },
      {
        label: "Property appraisal",
        note: "Sometimes ordered directly by lender",
      },
    ],
    representativeTransactions: [
      {
        amount: "$2.3MM",
        title: "Multifamily Cash Out Refinance",
        location: "New Hyde Park, NY",
        detail:
          "Non-recourse loan structured with a national bank following construction completion.",
      },
      {
        amount: "$1.6MM",
        title: "Owner-Occupied Mixed-Use Acquisition",
        location: "New Hyde Park, NY",
        detail:
          "30-year fixed financing for acquisition of a mixed-use property with retail and residential units.",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 4. BRIDGE LOANS
  // ─────────────────────────────────────────────
  {
    slug: "bridge-loans",
    icon: Zap,
    badge: "Short-Term Transitional Financing",
    headline: "Bridge Loans",
    subheadline: "Fast Capital for Acquisitions, Repositioning & Gaps",
    overview:
      "Bridge loans provide short-term capital for acquisitions, repositioning, or refinance gaps where speed and certainty of execution are critical. Ideal when conventional financing timelines don't align with deal requirements.",
    seoKeywords: [
      "bridge loans",
      "short-term commercial loans",
      "real estate bridge financing",
    ],
    terms: {
      term: "6–24 months",
      amortization: "Interest-only",
      rateStructure: "Adjustable or floating",
    },
    loanRange: { min: "$100,000", max: "$15MM+" },
    positioning:
      "We structure bridge loans with clearly defined exit strategies — whether permanent financing, refinance, or sale — to protect borrower flexibility and long-term positioning.",
    highlights: [
      "Close in days, not months",
      "Interest-only payments",
      "Acquisition & repositioning use cases",
      "Defined exit strategy built-in",
      "No prepayment penalties (typical)",
      "Flexible term extensions available",
    ],
    useCases: [
      {
        title: "Time-Sensitive Acquisitions",
        desc: "Close competitive deals quickly when conventional timelines are too slow.",
      },
      {
        title: "Repositioning Assets",
        desc: "Fund light-to-heavy renovations before transitioning to permanent financing.",
      },
      {
        title: "Refinance Gaps",
        desc: "Bridge maturity gaps between outgoing and incoming permanent loans without disruption.",
      },
    ],
    ctaLabel: "Get Bridge Financing",
    // ✅ NEW
    requiredDocuments: [
      { label: "Purchase contract or refinance details" },
      { label: "Property financials", note: "If income-producing" },
      { label: "Rent roll" },
      { label: "Exit strategy explanation" },
      { label: "Borrower financial summary" },
      { label: "Entity documents" },
    ],
    representativeTransactions: [
      {
        amount: "$6.5MM",
        title: "Bridge Loan – 72 Unit Community",
        location: "Glen Cove, NY",
        detail:
          "Bridge financing structured to retire mezzanine capital and complete a 55+ residential development.",
      },
      {
        amount: "$300,000",
        title: "Blanket Bridge Loan",
        location: "Boynton Beach, FL",
        detail:
          "Bridge loan secured by two single-family homes, closing in approximately 12 days.",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 5. FIX-AND-FLIP LOANS
  // ─────────────────────────────────────────────
  {
    slug: "fix-and-flip-loans",
    icon: Landmark,
    badge: "Short-Term Residential Renovation Financing",
    headline: "Fix-and-Flip Loans",
    subheadline: "Purchase Plus Renovation Financing for Experienced and First-Time Investors",
    overview:
      "Fix-and-flip financing provides short-term capital for acquiring, renovating, and reselling residential and qualifying multifamily projects. We structure solutions for both experienced flippers and first-time investors with clear draw and exit requirements.",
    seoKeywords: [
      "fix and flip loans",
      "rehab financing",
      "residential renovation loans",
    ],
    terms: {
      term: "6–18 months",
      amortization: "Interest-only during hold",
      rateStructure: "Typically adjustable",
    },
    loanRange: { min: "$100,000", max: "$10,000,000+" },
    positioning:
      "Vynra Capital structures fix-and-flip loans to support speed, renovation execution, and sell or hold strategy with clear draw and exit plans.",
    highlights: [
      "Purchase plus renovation financing",
      "Up to 100% of purchase and rehab for qualified experienced investors",
      "Programs for first-time flippers",
      "Financing up to 75% ARV, subject to underwriting",
      "1-4 unit and qualifying multifamily projects",
      "Fix-and-sell and fix-and-hold strategies",
      "Draw process, liquidity, credit, and experience requirements",
      "Short Tell Us About Your Flip lead form",
    ],
    useCases: [
      {
        title: "Purchase + Rehab",
        desc: "Finance acquisitions and renovation costs with short-term, asset-based capital.",
      },
      {
        title: "First-Time Flippers",
        desc: "Programs designed for newer operators with a clear plan, liquidity, and experience or sponsor support.",
      },
      {
        title: "Fix-and-Hold",
        desc: "Keep properties in the portfolio while completing renovation and stabilization before sale or refinance.",
      },
    ],
    ctaLabel: "Tell Us About Your Flip",
    requiredDocuments: [
      { label: "Purchase contract" },
      { label: "Scope of work / rehab budget" },
      { label: "Project timeline" },
      { label: "ARV and comps" },
      { label: "Borrower liquidity and experience" },
      { label: "Property photos" },
      { label: "Bank statements" },
      { label: "Entity documents" },
    ],
    representativeTransactions: [
      {
        amount: "$700,000",
        title: "Fix & Flip / Hold Financing",
        location: "Flushing, NY",
        detail:
          "Financing used to buy out a family partner and complete rehabilitation of a two-family property.",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 6. HARD MONEY BRIDGE FINANCING
  // ─────────────────────────────────────────────
  {
    slug: "hard-money-loans",
    icon: Landmark,
    badge: "Collateral-Driven Capital",
    headline: "Hard Money Bridge Financing",
    subheadline:
      "More collateral-driven capital for flips, distressed assets, and quick cash-outs",
    overview:
      "Hard money is more collateral-driven and is best suited for flips, distressed assets, and quick cash-outs where speed and property equity matter most. Bridge financing is focused on a transitional business plan and is more common for acquisitions, repositioning, and refinance gaps.",
    seoKeywords: [
      "hard money loans",
      "bridge financing",
      "quick cash-out refinance",
    ],
    terms: {
      term: "6–24 months",
      amortization: "Interest-only",
      rateStructure: "Typically adjustable",
    },
    loanRange: { min: "$100,000", max: "$10,000,000" },
    positioning:
      "Hard money focuses on collateral, available equity, and speed; bridge financing centers on a transitional business plan, stabilization, and a clearly defined exit.",
    highlights: [
      "More collateral-driven",
      "Focused on a transitional business plan",
      "Common for flips, distressed assets, and quick cash-outs",
      "Common for acquisitions, repositioning, and refinance gaps",
      "Speed and property equity are central",
      "Exit strategy and stabilization plan are central",
      "Prepayment terms and minimum-interest requirements vary by lender",
      "Some programs require three to six months of minimum interest",
    ],
    useCases: [
      {
        title: "Fix-and-Flip Projects",
        desc: "Finance acquisitions and renovations with short-term, asset-based capital.",
      },
      {
        title: "Quick Cash-Out Refinancing",
        desc: "Unlock equity from an investment property to purchase another property, complete renovations or construction, stabilize a project, pay contractors or property expenses, resolve loan maturities, consolidate property-related debt, or move quickly on a new opportunity.",
      },
      {
        title: "Bridge-to-Permanent and Transitional Deals",
        desc: "Use capital for acquisitions, repositioning, or refinance gaps where the business plan depends on a defined exit strategy and stabilization plan.",
      },
    ],
    ctaLabel: "Explore Hard Money Options",
    requiredDocuments: [
      { label: "Purchase contract" },
      { label: "Scope of work / rehab budget" },
      { label: "Project timeline" },
      { label: "Borrower experience", note: "Deal history" },
      { label: "Property photos" },
      { label: "Bank statements", note: "Proof of funds" },
      { label: "Entity documents" },
    ],
    representativeTransactions: [
      {
        amount: "$700,000",
        title: "Fix & Flip / Hold Financing",
        location: "Flushing, NY",
        detail:
          "Financing used to buy out a family partner and complete rehabilitation of a two-family property.",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 7. DSCR LOANS
  // ─────────────────────────────────────────────
  {
    slug: "dscr-loans",
    icon: TrendingUp,
    badge: "Cash Flow Based Investment Financing",
    headline: "DSCR Loans",
    subheadline: "Purchase, Rate-and-Term Refinance, and Cash-Out",
    overview:
      "DSCR loans provide financing based on property cash flow rather than personal income, enabling investors to acquire, refinance, or access equity from rental properties without traditional income verification.",
    seoKeywords: [
      "DSCR loans",
      "rental property loans",
      "real estate investor financing",
    ],
    terms: {
      term: "30 years or 5–10 year fixed with balloon",
      amortization: "30 years typical",
      rateStructure: "Fixed or adjustable",
    },
    loanRange: { min: "$100,000", max: "$5,000,000+" },
    positioning:
      "We structure DSCR loans to align with portfolio growth, liquidity, and long-term leverage strategy — helping investors expand without the friction of traditional personal income documentation.",
    highlights: [
      "Purchase, rate-and-term refinance, and cash-out",
      "1-4 unit and 5+ multifamily options",
      "LTVs up to 85% on qualifying transactions",
      "Programs for lower credit profiles with reduced leverage",
      "No personal income verification",
      "Vacant but rent-ready properties considered",
      "Short-term rental, portfolio, and blanket-loan options",
      "Prepayment-penalty buy-down options",
      "Loans to LLCs and corporations",
    ],
    useCases: [
      {
        title: "Purchase Financing",
        desc: "Acquire 1-4 unit or multifamily rental properties based on property cash flow rather than personal income.",
      },
      {
        title: "Rate-and-Term Refinance",
        desc: "Lower monthly obligations or improve loan structure on existing rental property debt.",
      },
      {
        title: "Cash-Out Refinance",
        desc: "Access equity from a qualifying rental property to fund portfolio growth, property improvements, or new acquisitions.",
      },
    ],
    ctaLabel: "Request DSCR Options",
    requiredDocuments: [
      { label: "Property address and details" },
      { label: "Lease agreement or projected rent" },
      { label: "Rent roll", note: "If applicable" },
      { label: "Credit report" },
      { label: "Purchase contract", note: "If acquisition" },
      { label: "Entity documents", note: "LLC/Corp" },
      { label: "Bank statements", note: "Optional depending on lender" },
    ],
    representativeTransactions: [
      {
        amount: "$700,000",
        title: "Seasonal Rental DSCR Loan",
        location: "Bergen County, NJ",
        detail:
          "30-year fixed DSCR loan structured for a property converted into a high-demand seasonal rental.",
      },
      {
        amount: "$150,000",
        title: "DSCR Equity Access Loan",
        location: "Atlanta, GA",
        detail:
          "DSCR financing secured by an investor's rental property to fund development of a six-lot residential subdivision.",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // 7. MERCHANT CASH ADVANCES
  // ─────────────────────────────────────────────
  {
    slug: "merchant-cash-advances",
    icon: Briefcase,
    badge: "Revenue-Based Working Capital",
    headline: "Merchant Cash Advances",
    subheadline: "Fast Working Capital Based on Future Receivables",
    overview:
      "Merchant cash advances provide fast access to working capital based on future receivables rather than traditional loan underwriting. Built for businesses that need speed over structure.",
    seoKeywords: [
      "merchant cash advance",
      "MCA funding",
      "fast business capital",
    ],
    terms: {
      term: "3–18 months",
      amortization: "Daily or weekly revenue-based remittance",
      rateStructure: "Factor-based pricing",
    },
    loanRange: { min: "$25,000", max: "$2MM+" },
    positioning:
      "Vynra Capital evaluates MCA use carefully to ensure it strengthens liquidity without compromising future financing opportunities or business cash flow stability.",
    highlights: [
      "Approval based on revenue",
      "No fixed monthly payments",
      "Fund in 24–48 hours",
      "Minimal documentation",
      "Flexible remittance structure",
      "Short-term liquidity solution",
    ],
    useCases: [
      {
        title: "Inventory & Payroll",
        desc: "Bridge cash flow gaps for payroll, inventory purchases, or seasonal demand spikes.",
      },
      {
        title: "Emergency Capital",
        desc: "Access working capital within 48 hours when time-sensitive needs arise.",
      },
      {
        title: "Growth Acceleration",
        desc: "Fuel short-term growth initiatives — marketing, hiring, or new locations — without waiting for bank approvals.",
      },
    ],
    ctaLabel: "Get Working Capital",
    // ✅ NEW
    requiredDocuments: [
      { label: "Bank statements", note: "Last 3–6 months" },
      { label: "Business revenue statements" },
      { label: "Driver's license" },
      { label: "Voided check" },
      { label: "Basic business information" },
    ],
    representativeTransactions: [
      {
        amount: "$45,000",
        title: "Restaurant Merchant Cash Advance",
        location: "Chesapeake, VA",
        detail:
          "Funding delivered in 48 hours for equipment maintenance and operational improvements.",
      },
      {
        amount: "$100,000",
        title: "Service Business Merchant Cash Advance",
        location: "Virginia Beach, VA",
        detail:
          "Capital provided to resolve tax liabilities and stabilize operations.",
      },
    ],
  },
];

// ─── Helpers ──────────────────────────────────────────────────

export function getLoanBySlug(slug: string): LoanProduct | undefined {
  return loanProducts.find((p) => p.slug === slug);
}

/**
 * ✅ Flat list of all representative transactions across all products.
 * Used by the homepage Recent Transactions section and any global feed.
 *
 * Note: Transactions represent financing structured across previous banking,
 * brokerage, and private capital relationships.
 */
export const allTransactions: (Transaction & {
  category: string;
  slug: string;
})[] = loanProducts.flatMap((product) =>
  product.representativeTransactions.map((tx) => ({
    ...tx,
    category: product.headline,
    slug: product.slug,
  }))
);
