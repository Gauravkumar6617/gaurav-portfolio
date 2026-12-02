import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/site";

// Floating chat button on mobile/tablet; on desktop the profile card's WhatsApp button is always in view.
export default function WhatsAppButton() {
  if (!whatsappUrl) return null;
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="lg:hidden fixed bottom-5 right-5 z-50 w-14 h-14 rounded-full bg-green-600 hover:bg-green-700 text-white flex items-center justify-center shadow-xl shadow-black/40 transition"
    >
      <MessageCircle size={26} aria-hidden="true" />
    </a>
  );
}
