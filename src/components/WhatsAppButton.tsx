import { site } from "@/data/site";
import { SocialIcon } from "./SocialIcons";

export default function WhatsAppButton() {
  const text = encodeURIComponent("Hi Primevo Solutions, I’d like to ask about your services.");
  return (
    <a
      href={`https://wa.me/${site.whatsapp}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 hidden rounded-full bg-[#25D366] p-3.5 text-white shadow-lg shadow-black/20 transition hover:scale-105 lg:block"
    >
      <SocialIcon name="whatsapp" className="h-7 w-7" />
    </a>
  );
}
