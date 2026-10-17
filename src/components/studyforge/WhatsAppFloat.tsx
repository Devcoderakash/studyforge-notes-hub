import { whatsappLink } from "@/data/studyforge";
import { WhatsAppCta } from "./WhatsAppCta";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.12-.41-2.13-1.32-.79-.7-1.32-1.57-1.47-1.87-.15-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.48-.5-.66-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.03 1-1.03 2.44 0 1.44 1.05 2.83 1.2 3.03.15.2 2.05 3.27 5.02 4.46 2.47.99 2.98.79 3.52.74.54-.05 1.75-.71 2-1.4.25-.68.25-1.27.17-1.39-.07-.12-.27-.2-.57-.35Z" />
      <path d="M12 2C6.48 2 2 6.48 2 12c0 1.86.51 3.6 1.4 5.09L2 22l5.06-1.36A9.94 9.94 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2Zm0 18.2a8.16 8.16 0 0 1-4.2-1.16l-.3-.18-3.02.81.82-2.94-.2-.32A8.2 8.2 0 1 1 12 20.2Z" />
    </svg>
  );
}

export function WhatsAppFloat() {
  return (
    <>
      {/* Desktop / tablet floating button */}
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get notes on WhatsApp"
        className="group fixed right-6 bottom-6 z-50 hidden items-center gap-0 rounded-full bg-whatsapp p-3.5 font-semibold text-whatsapp-foreground shadow-lg transition-all duration-300 hover:gap-2 hover:pr-5 hover:shadow-xl sm:inline-flex"
      >
        <WhatsAppIcon className="h-5 w-5" />
        <span className="max-w-0 overflow-hidden text-sm whitespace-nowrap transition-all duration-300 group-hover:max-w-[6.5rem]">
          Get Notes
        </span>
      </a>

      {/* Mobile sticky bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border/80 bg-background/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:hidden">
        <WhatsAppCta variant="whatsapp" size="md" className="w-full font-bold shadow-sm">
          📲 Get Notes on WhatsApp
        </WhatsAppCta>
      </div>
    </>
  );
}
