import { SiViber, SiTelegram, SiWhatsapp } from "react-icons/si";
import { MESSENGERS } from "@/constants/brand";
import { cn } from "@/lib/utils";

const LINKS = [
  { id: "viber", href: MESSENGERS.viber, label: "Viber", Icon: SiViber, colorClass: "bg-viber" },
  { id: "telegram", href: MESSENGERS.telegram, label: "Telegram", Icon: SiTelegram, colorClass: "bg-telegram" },
  { id: "whatsapp", href: MESSENGERS.whatsapp, label: "WhatsApp", Icon: SiWhatsapp, colorClass: "bg-whatsapp" },
];

export function MessengerButtons({ size = "md", className }) {
  const box = size === "sm" ? "h-10 w-10" : "h-12 w-12";
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {LINKS.map(({ id, href, label, Icon, colorClass }) => (
        <a
          key={id}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className={cn(
            box,
            colorClass,
            "grid cursor-pointer place-items-center rounded-full text-white shadow-sm transition-transform hover:scale-105"
          )}
        >
          <Icon size={20} aria-hidden />
        </a>
      ))}
    </div>
  );
}
