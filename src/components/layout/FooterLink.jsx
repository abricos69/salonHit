"use client";

import Link from "next/link";
import { useLang, t } from "@/lib/i18n";

export function FooterLink({ href, label }) {
  const { lang } = useLang();
  return (
    <li>
      <Link href={href} className="cursor-pointer transition-colors hover:text-gold-300">
        {t(label, lang)}
      </Link>
    </li>
  );
}
