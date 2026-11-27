import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="November 27, 2026"
      sections={[
        { heading: "Information we collect", body: [`${site.name} collects information you provide directly, such as your name, contact details and the documents needed to deliver our services.`] },
        { heading: "How we use your information", body: ["We use your information only to provide the services you request, communicate with you and meet our legal and regulatory obligations."] },
        { heading: "How we protect your information", body: ["We follow IRS Publication 4557 guidelines and industry practices to safeguard taxpayer data, including access controls and secure storage."] },
        { heading: "Sharing", body: ["We do not sell your personal information. We share it only with government agencies when filing on your behalf, or as required by law."] },
        { heading: "Contact", body: [`Questions about this policy? Email us at ${site.email}.`] },
      ]}
    />
  );
}
