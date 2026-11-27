import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="November 27, 2026"
      sections={[
        { heading: "Services", body: [`${site.name} provides tax preparation, bookkeeping, payroll, business filing and document preparation services as described on this website.`] },
        { heading: "Client responsibilities", body: ["You are responsible for providing complete and accurate information. Our work is based on the information and documents you supply."] },
        { heading: "Fees", body: ["Prices on this website are starting rates. Final fees are quoted before work begins and are due as agreed."] },
        { heading: "Limitation of liability", body: ["Our liability is limited to the fees paid for the specific service in question, to the extent permitted by law."] },
      ]}
    />
  );
}
