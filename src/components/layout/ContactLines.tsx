import { Mail } from "lucide-react";
import { CONTACT, whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/** The email address and the WhatsApp number written out, each a link. Used in the footer and on the About page. */
export function ContactLines({ className = "" }: { className?: string }) {
  const wa = whatsappLink("Hello, I'd like a 360° tour for my place.");
  const link =
    "group inline-flex items-center gap-3 text-[16px] font-medium text-fg transition-colors duration-150 hover:text-accent-ink";
  return (
    <ul className={`space-y-3 ${className}`}>
      <li>
        <a href={`mailto:${CONTACT.email}`} className={link}>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-strong bg-card text-fg2">
            <Mail size={17} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="break-all">{CONTACT.email}</span>
        </a>
      </li>
      {wa && CONTACT.phoneDisplay ? (
        <li>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp ${CONTACT.phoneDisplay} (opens in a new tab)`}
            className={link}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25d366] text-white">
              <WhatsAppIcon size={18} />
            </span>
            <span>
              <span className="tabular block">{CONTACT.phoneDisplay}</span>
              <span className="block text-[13px] font-normal text-fg2">WhatsApp</span>
            </span>
          </a>
        </li>
      ) : null}
    </ul>
  );
}
