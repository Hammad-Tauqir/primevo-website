import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Disclaimer" };

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      updated="November 27, 2026"
      sections={[
        {
          heading: "Not a law firm",
          body: [
            `${site.name} is not a law firm. We are not attorneys or DOJ-accredited representatives and we cannot provide legal advice or represent you before immigration authorities.`,
            "Our immigration-related services are limited to document preparation and filing support at your direction. For legal advice, please consult a licensed attorney.",
          ],
        },
        {
          heading: "General information",
          body: ["Content on this website is for general informational purposes only and does not constitute tax, legal or financial advice for your specific situation."],
        },
      ]}
    />
  );
}
