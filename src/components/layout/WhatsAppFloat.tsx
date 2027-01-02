import { whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/** Floating WhatsApp chat button, bottom right on every page. Sits under the mobile menu (z-40 vs the header's z-50). */
export function WhatsAppFloat() {
  const href = whatsappLink("Hello, I'd like a 360° tour for my place.");
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      className="group fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex h-14 items-center rounded-full bg-[#25d366] text-white shadow-[0_10px_28px_-8px_rgb(27_28_30/0.45)] ring-1 ring-black/5 transition-[transform,box-shadow] duration-200 ease-calm hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-8px_rgb(27_28_30/0.5)] focus-visible:outline-offset-4 sm:right-6 sm:bottom-6 print:hidden"
    >
      <span className="flex h-14 w-14 shrink-0 items-center justify-center">
        <WhatsAppIcon size={28} />
      </span>
      {/* Desktop: the label slides out on hover or keyboard focus. */}
      <span className="hidden max-w-0 overflow-hidden text-[15px] font-semibold whitespace-nowrap transition-[max-width,padding] duration-300 ease-calm group-hover:max-w-[12rem] group-hover:pr-5 group-focus-visible:max-w-[12rem] group-focus-visible:pr-5 lg:block">
        Chat on WhatsApp
      </span>
    </a>
  );
}
