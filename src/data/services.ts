import { Briefcase, Calculator, FileText, Globe, Users, type LucideIcon } from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: LucideIcon;
  image: string;
  tagline: string;
  startingPrice: string; // ⚠️ dummy pricing
  audience: string[];
  features: { title: string; desc: string }[];
  documents: string[];
  faqs: { q: string; a: string }[];
  disclaimer?: string;
};

export const services: Service[] = [
  {
    slug: "tax",
    image: "/images/tax.jpg",
    tagline: "Maximum refund. Zero stress.",
    title: "Tax Services",
    short: "Accurate individual and business tax returns, filed on time, with maximum eligible refunds.",
    description:
      "From simple W-2 returns to multi-member LLCs, our preparers handle your federal and state filings, answer IRS letters and help you plan ahead so there are no surprises next year.",
    icon: FileText,
    startingPrice: "$99",
    audience: ["Individuals & families", "Self-employed & gig workers", "LLCs, S-Corps & C-Corps"],
    features: [
      { title: "Individual & Business Tax Returns", desc: "Federal and state returns for W-2 employees, freelancers, partnerships and corporations." },
      { title: "Amended Returns", desc: "Missed a deduction or made a mistake? We file Form 1040-X and business amendments." },
      { title: "Sales Tax Filing", desc: "Monthly, quarterly or annual sales tax filings so your business stays compliant." },
      { title: "Tax Consultation", desc: "One-on-one planning sessions to reduce what you owe and plan for the year ahead." },
      { title: "IRS Notice Assistance", desc: "Received a letter from the IRS or state? We review it, explain it and help you respond." },
    ],
    documents: [
      "Government-issued photo ID",
      "Social Security cards / ITIN for everyone on the return",
      "W-2, 1099 and other income forms",
      "Last year’s tax return",
      "Receipts for deductions (education, childcare, medical, charity)",
      "Business income & expense records (if self-employed)",
    ],
    faqs: [
      { q: "How long does it take to file my return?", a: "Most individual returns are completed within 2–3 business days after we receive all documents." },
      { q: "Can you file returns from previous years?", a: "Yes. We prepare prior-year and late returns and can help set up payment plans if you owe." },
      { q: "Do you offer remote tax filing?", a: "Yes. You can upload documents securely and sign electronically — no office visit required." },
    ],
  },
  {
    slug: "bookkeeping",
    image: "/images/bookkeeping.jpg",
    tagline: "Clean books, clear decisions.",
    title: "Bookkeeping",
    short: "Clean, up-to-date books so you always know where your business stands.",
    description:
      "We set up and maintain your accounting system, reconcile accounts and deliver clear financial reports every month or quarter — so tax time is easy and decisions are data-driven.",
    icon: Calculator,
    startingPrice: "$149/mo",
    audience: ["Small businesses", "Startups", "Contractors & freelancers"],
    features: [
      { title: "QuickBooks Setup & Cleanup", desc: "New QuickBooks setup or a full cleanup of messy, behind-schedule books." },
      { title: "Monthly / Quarterly Bookkeeping", desc: "Transaction categorization and bank & credit card reconciliations on a schedule that fits you." },
      { title: "Financial Reports", desc: "Profit & loss, balance sheet and cash flow statements you can actually understand." },
      { title: "Chart of Accounts Setup", desc: "A chart of accounts designed around your industry and tax reporting needs." },
    ],
    documents: [
      "Bank & credit card statements",
      "Access to your accounting software (if any)",
      "Sales and invoice records",
      "Receipts and bills",
      "Loan statements",
    ],
    faqs: [
      { q: "Do I need QuickBooks?", a: "QuickBooks Online is recommended, but we also work with Xero, Wave and spreadsheets." },
      { q: "I’m months behind on my books. Can you help?", a: "Yes. Our catch-up and cleanup service brings your books current, no matter how far behind." },
    ],
  },
  {
    slug: "payroll",
    image: "/images/payroll.jpg",
    tagline: "Pay your team right, every time.",
    title: "Payroll Services",
    short: "Pay your team on time and stay compliant with every payroll tax filing.",
    description:
      "We run your payroll, calculate withholdings, file quarterly and annual payroll tax forms and prepare year-end W-2s and 1099s — whether you have one employee or fifty.",
    icon: Users,
    startingPrice: "$49/mo",
    audience: ["Employers of any size", "Restaurants & retail", "Businesses hiring their first employee"],
    features: [
      { title: "Payroll Setup & Processing", desc: "Weekly, bi-weekly or monthly payroll with direct deposit and pay stubs." },
      { title: "Forms 941 / 940", desc: "Quarterly federal payroll tax returns and annual federal unemployment (FUTA) filing." },
      { title: "W-2 / 1099 Preparation", desc: "Year-end W-2s for employees and 1099-NEC forms for contractors, filed and delivered." },
      { title: "New Hire Reporting", desc: "State new hire reporting and onboarding paperwork (W-4, I-9 guidance)." },
      { title: "Payroll Tax Filing", desc: "State withholding and unemployment filings and deposits, handled on time." },
    ],
    documents: [
      "Employer Identification Number (EIN)",
      "State payroll account numbers",
      "Employee W-4 forms and pay rates",
      "Contractor W-9 forms",
      "Previous payroll reports (if switching providers)",
    ],
    faqs: [
      { q: "Can you take over payroll mid-year?", a: "Yes. We import your year-to-date figures so W-2s are accurate at year end." },
      { q: "Do you handle multi-state payroll?", a: "Yes, we support employees working in multiple states." },
    ],
  },
  {
    slug: "business",
    image: "/images/business.jpg",
    tagline: "Start, run and grow — the right way.",
    title: "Business Services",
    short: "Start, run and grow your business with the right filings and setup.",
    description:
      "From forming your LLC to filing annual reports and finding funding, we take care of the paperwork so you can focus on running your business.",
    icon: Briefcase,
    startingPrice: "$149",
    audience: ["New entrepreneurs", "Existing businesses", "Out-of-state & remote owners"],
    features: [
      { title: "Business Formation", desc: "LLC, corporation and partnership formation, including EIN and operating agreement." },
      { title: "DBA Registration", desc: "Register a ‘Doing Business As’ trade name for your business." },
      { title: "Business Address Changes", desc: "Update your address with the state, IRS and other agencies." },
      { title: "Annual Report Filing", desc: "Never miss a state annual report or franchise tax deadline." },
      { title: "Business Dissolution", desc: "Close your business properly with final filings and tax returns." },
      { title: "PO Box & Virtual Address Setup", desc: "A professional business address and mail handling solution." },
      { title: "Personal & Business Funding Assistance", desc: "Guidance on loans, lines of credit and documents lenders require." },
    ],
    documents: [
      "Owner photo ID",
      "Proposed business name(s)",
      "Business address",
      "Owner / member information",
      "Existing formation documents (for changes or dissolution)",
    ],
    faqs: [
      { q: "Should I form an LLC or a corporation?", a: "It depends on your goals, income and number of owners. Book a consultation and we’ll walk you through the options." },
      { q: "How long does LLC formation take?", a: "Most states approve filings within 1–10 business days, depending on the state." },
    ],
  },
  {
    slug: "immigration",
    image: "/images/immigration.jpg",
    tagline: "Your application, prepared with care.",
    title: "Immigration Application Assistance",
    short: "Document preparation and filing support for common immigration applications.",
    description:
      "We help you complete and organize the forms and supporting documents for green card, asylum, passport and visa applications, and make sure your package is complete before filing.",
    icon: Globe,
    startingPrice: "$150",
    audience: ["Individuals & families", "Green card applicants", "Travelers needing passports or visas"],
    features: [
      { title: "Green Card Applications", desc: "Form preparation and document checklist support for permanent residence applications." },
      { title: "Asylum Applications", desc: "Assistance preparing and organizing asylum application forms and evidence." },
      { title: "Passport Applications", desc: "New passport, renewal and child passport application preparation." },
      { title: "Visa Applications", desc: "Preparation support for visitor, family and other visa application forms." },
    ],
    documents: [
      "Passport and/or national ID",
      "Birth certificate (with certified translation if needed)",
      "Marriage / divorce certificates (if applicable)",
      "Passport-style photos",
      "Previous immigration documents and notices",
    ],
    faqs: [
      { q: "Do you provide legal advice?", a: "No. We provide document preparation and filing support only. For legal advice, please consult a licensed immigration attorney or DOJ-accredited representative." },
      { q: "Can you help in my language?", a: "Yes, our team can assist in several languages. Contact us to confirm availability." },
    ],
    disclaimer:
      "Primevo Solutions is not a law firm and does not provide legal advice. We are not attorneys or DOJ-accredited representatives. Our services are limited to document preparation and filing support at your direction.",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
