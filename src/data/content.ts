// ⚠️ DUMMY CONTENT — testimonials, pricing, FAQs and blog posts are placeholders.

export const testimonials = [
  {
    name: "Emily R.",
    avatar: "/images/avatar-1.jpg",
    role: "Individual tax client",
    text: "They found deductions my old preparer missed and my refund came in under two weeks. Super friendly and patient with all my questions.",
  },
  {
    name: "Mark T.",
    avatar: "/images/avatar-2.jpg",
    role: "Owner, MT Construction LLC",
    text: "Primevo set up our payroll and cleaned up a year of messy QuickBooks. Now I get clear reports every month.",
  },
  {
    name: "Angela W.",
    avatar: "/images/avatar-3.jpg",
    role: "Business formation client",
    text: "From LLC formation to my EIN and business bank account documents, everything was done in a week.",
  },
  {
    name: "Ryan S.",
    avatar: "/images/avatar-4.jpg",
    role: "Passport & tax client",
    text: "One office for my taxes and my family’s passport applications. Saved me so much time.",
  },
];

export const taxPackages = [
  {
    name: "Basic",
    price: "$99",
    note: "Simple individual returns",
    features: ["Form 1040 with W-2 income", "Standard deduction", "Federal + 1 state return", "Free e-file", "Direct deposit setup"],
    highlighted: false,
  },
  {
    name: "Plus",
    price: "$199",
    note: "Itemizers & self-employed",
    features: ["Everything in Basic", "Itemized deductions", "1099 / Schedule C income", "Rental income (1 property)", "Tax planning tips for next year"],
    highlighted: true,
  },
  {
    name: "Business",
    price: "$399",
    note: "LLCs, S-Corps & partnerships",
    features: ["Business return (1065 / 1120-S / 1120)", "Owner K-1s", "Depreciation schedules", "Year-round support", "IRS notice review included"],
    highlighted: false,
  },
];

export const generalFaqs = [
  { q: "Where are you located?", a: "Our office is in Houston, TX, but we serve clients nationwide through secure remote filing." },
  { q: "Do I need an appointment?", a: "Appointments are recommended so we can give you our full attention, but walk-ins are welcome when available." },
  { q: "How do I send my documents?", a: "You can bring them to our office, email them, or upload them securely after booking an appointment." },
  { q: "What payment methods do you accept?", a: "We accept cash, credit/debit cards, Zelle and, for tax returns, payment from your refund." },
  { q: "Do you offer services in other languages?", a: "Yes. Our team speaks English and Spanish." },
  { q: "Is my information secure?", a: "Yes. We follow IRS data-security guidelines and keep your documents confidential and protected." },
];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  body: { heading?: string; paragraphs: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "documents-you-need-for-tax-season",
    image: "/images/tax-forms.jpg",
    title: "The Documents You Need Before Tax Season",
    excerpt: "Gather these forms early and your return will be faster, more accurate and less stressful.",
    category: "Tax Tips",
    date: "2026-11-10",
    readTime: "4 min read",
    body: [
      { paragraphs: ["Getting organized before you meet your tax preparer is the easiest way to speed up your return and make sure nothing is missed."] },
      { heading: "Income documents", paragraphs: ["Collect all W-2s from employers, 1099 forms for freelance, interest or investment income, and records of any other income such as rental payments."] },
      { heading: "Deductions and credits", paragraphs: ["Keep receipts for childcare, education expenses, charitable donations and medical costs. If you own a home, bring your mortgage interest statement (Form 1098)."] },
      { heading: "Personal information", paragraphs: ["Bring photo ID, Social Security cards or ITINs for everyone on the return, and last year’s tax return for reference."] },
    ],
  },
  {
    slug: "llc-vs-sole-proprietorship",
    image: "/images/signing.jpg",
    title: "LLC vs. Sole Proprietorship: Which Is Right for You?",
    excerpt: "A quick comparison of liability, taxes and paperwork for new business owners.",
    category: "Business",
    date: "2026-10-22",
    readTime: "5 min read",
    body: [
      { paragraphs: ["Choosing a business structure affects your personal liability, how you are taxed and how much paperwork you need to keep up with."] },
      { heading: "Sole proprietorship", paragraphs: ["The simplest option — no state filing required. However, you are personally liable for business debts."] },
      { heading: "Limited Liability Company (LLC)", paragraphs: ["An LLC separates your personal assets from the business. It requires a state filing and usually an annual report, but offers flexibility in how you are taxed."] },
    ],
  },
  {
    slug: "what-to-do-irs-notice",
    image: "/images/application.jpg",
    title: "Got an IRS Notice? Don’t Panic — Do This",
    excerpt: "Most IRS letters can be resolved quickly if you respond the right way and on time.",
    category: "IRS Help",
    date: "2026-09-30",
    readTime: "3 min read",
    body: [
      { paragraphs: ["Receiving a letter from the IRS can be stressful, but many notices are simple requests for information or adjustments."] },
      { heading: "Read the notice carefully", paragraphs: ["Look for the notice number (for example CP2000 or CP14) in the top or bottom corner and note the response deadline."] },
      { heading: "Don’t ignore it", paragraphs: ["Missing the deadline can limit your options. Bring the notice to a tax professional so they can review it and help you respond."] },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

// ⚠️ DUMMY team — replace with real names, roles and photos.
export const team = [
  { name: "Sarah Mitchell", role: "Founder & Lead Tax Preparer", photo: "/images/team-1.jpg" },
  { name: "Daniel Brooks", role: "Bookkeeping & Payroll Specialist", photo: "/images/team-2.jpg" },
  { name: "Megan Carter", role: "Business & Immigration Services", photo: "/images/team-3.jpg" },
];

export const trustItems = [
  "IRS Authorized e-file Provider",
  "PTIN Registered Preparers",
  "QuickBooks ProAdvisor",
  "Secure Document Handling",
  "English & Spanish Speaking",
  "Serving Clients Nationwide",
  "Year-Round Support",
];
