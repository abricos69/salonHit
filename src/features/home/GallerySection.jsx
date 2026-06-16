"use client";

import { useLang, t } from "@/lib/i18n";
import { UI } from "@/constants/ui";
import { img } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryImage } from "@/components/ui/GalleryImage";

const SHOTS = [
  { id: "g1", image: "womenCut", tall: true },
  { id: "g2", image: "menBarber" },
  { id: "g3", image: "coloring" },
  { id: "g4", image: "manicure2" },
  { id: "g5", image: "blonde" },
  { id: "g6", image: "lashes", tall: true },
];

export function GallerySection() {
  const { lang } = useLang();
  return (
    <section className="pb-20">
      <div className="container">
        <SectionHeading title={t(UI.common.galleryTitle, lang)} />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {SHOTS.map((shot) => (
            <GalleryImage key={shot.id} src={img(shot.image, 600)} alt="" tall={shot.tall} />
          ))}
        </div>
      </div>
    </section>
  );
}
