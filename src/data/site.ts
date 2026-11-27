// ⚠️ DUMMY DATA — replace with real client details when available.
export const site = {
  name: "Primevo Solutions LLC",
  shortName: "Primevo Solutions",
  tagline: "Evolve. Grow. Succeed.",
  description:
    "Primevo Solutions offers tax preparation, bookkeeping, payroll, business formation and immigration application assistance for individuals and businesses.",
  url: "https://www.primevosolutions.com", // TODO: real domain
  phone: "(555) 123-4567", // TODO
  phoneHref: "+15551234567", // TODO
  whatsapp: "15551234567", // TODO: digits only, with country code
  email: "info@primevosolutions.com", // TODO
  address: {
    street: "123 Main Street, Suite 100", // TODO
    city: "Houston",
    state: "TX",
    zip: "77001",
  },
  hours: [
    { days: "Mon – Fri", time: "9:00 AM – 7:00 PM" },
    { days: "Saturday", time: "10:00 AM – 4:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  social: {
    facebook: "#",
    instagram: "#",
    linkedin: "#",
  },
  credentials: ["IRS Authorized e-file Provider", "PTIN Registered Preparers", "QuickBooks ProAdvisor"], // TODO: confirm
  languages: ["English", "Urdu", "Hindi", "Spanish"], // TODO: confirm
};

export const stats = [
  { value: "1,500+", label: "Returns filed" },
  { value: "300+", label: "Businesses served" },
  { value: "10+", label: "Years of experience" },
  { value: "4.9★", label: "Average client rating" },
];

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/resources", label: "Resources" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`;
