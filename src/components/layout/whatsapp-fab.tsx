import { WhatsAppIcon } from "@/components/icons/whatsapp";
import { whatsappLink } from "@/lib/config";

/**
 * Botão flutuante do WhatsApp (canto inferior direito).
 * Usa a cor oficial (#25D366) e o ícone oficial da marca.
 */
export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
    >
      <WhatsAppIcon className="size-6 shrink-0" />
      <span className="hidden max-w-0 overflow-hidden text-sm font-semibold transition-all group-hover:max-w-[140px] sm:inline">
        Fale conosco
      </span>
    </a>
  );
}
