import { IMAGES } from "@/constants/images";

const BASE = "https://images.unsplash.com/photo-";
const PARAMS = "?auto=format&fit=crop&q=80";

// Build an Unsplash URL from an IMAGES key (or a raw photo id).
export function img(key, width = 800) {
  const id = IMAGES[key] ?? key;
  return `${BASE}${id}${PARAMS}&w=${width}`;
}
