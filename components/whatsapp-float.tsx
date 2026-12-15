import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ArtStreet Studio on WhatsApp"
      className="fixed bottom-5 left-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-ink shadow-[0_0_40px_rgba(31,175,107,0.35)] transition-transform hover:scale-110"
    >
      <MessageCircle size={22} />
    </a>
  );
}
