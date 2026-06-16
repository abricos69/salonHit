import { Phone } from "lucide-react";
import { PHONES } from "@/constants/brand";
import { cn } from "@/lib/utils";

// `variant`: "light" (on cream bg) or "dark" (on ink footer bg).
export function PhoneList({ variant = "light" }) {
  const isDark = variant === "dark";
  return (
    <div className="flex flex-col gap-2">
      {PHONES.map((phone) => (
        <a
          key={phone.tel}
          href={`tel:${phone.tel}`}
          className="group flex cursor-pointer items-center gap-2.5"
        >
          <span
            className={cn(
              "grid h-8 w-8 place-items-center rounded-full transition-colors",
              isDark
                ? "bg-white/10 text-gold-400 group-hover:bg-white/20"
                : "bg-gold-100 text-gold-700 group-hover:bg-gold-200"
            )}
          >
            <Phone size={15} aria-hidden />
          </span>
          <span className="leading-tight">
            <span
              className={cn(
                "block font-semibold",
                isDark ? "text-white" : "text-ink"
              )}
            >
              {phone.value}
            </span>
            <span
              className={cn(
                "block text-xs",
                isDark ? "text-sand/40" : "text-charcoal/50"
              )}
            >
              {phone.label}
            </span>
          </span>
        </a>
      ))}
    </div>
  );
}
