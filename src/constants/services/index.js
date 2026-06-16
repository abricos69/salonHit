import { HAIR } from "@/constants/services/hair";
import { MANICURE } from "@/constants/services/manicure";
import { OTHER } from "@/constants/services/other";

export const SERVICES = {
  [HAIR.slug]: HAIR,
  [MANICURE.slug]: MANICURE,
  [OTHER.slug]: OTHER,
};

export const SERVICE_SLUGS = Object.keys(SERVICES);

export function getServiceCategory(slug) {
  return SERVICES[slug] ?? null;
}
