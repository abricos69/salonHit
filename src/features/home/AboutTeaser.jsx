"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLang, t } from "@/lib/i18n";
import { UI } from "@/constants/ui";
import { PAGES } from "@/constants/pages";
import { IMAGES } from "@/constants/images";
import { img } from "@/lib/images";
import { Picture } from "@/components/ui/Picture";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutTeaser() {
  const { lang } = useLang();
  return (
    <section className="py-20">
      <div className="container grid items-center gap-12 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <Picture src={img(IMAGES.interior2, 700)} alt="" className="col-span-2 h-64 w-full rounded-3xl" />
          <Picture src={img(IMAGES.styling, 500)} alt="" className="h-44 w-full rounded-3xl" />
          <Picture src={img(IMAGES.coloring, 500)} alt="" className="h-44 w-full rounded-3xl" />
        </div>
        <div>
          <SectionHeading
            center={false}
            eyebrow={t(UI.common.eyebrowAbout, lang)}
            title={t(UI.about.title, lang)}
          />
          <p className="text-charcoal/70">{t(UI.about.p1, lang)}</p>
          <p className="mt-4 text-charcoal/70">{t(UI.about.p2, lang)}</p>
          <Link
            href={PAGES.ABOUT}
            className="mt-6 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-gold-700"
          >
            {t(UI.cta.more, lang)} <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
