import { MessageCircle } from "lucide-react";

export function WhatsappFab() {
  return (
    <aside aria-label="WhatsApp chat">
      <a
        href="https://wa.me/916353663006"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Race Digital on WhatsApp"
        className="fixed bottom-5 right-5 z-[70] hidden size-14 place-items-center rounded-full bg-g-blue text-white shadow-lg transition-colors duration-200 hover:bg-g-blue-ink md:grid"
      >
        <MessageCircle className="size-6" strokeWidth={2.2} />
      </a>
    </aside>
  );
}
