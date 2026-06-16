import { cn } from "@/lib/utils";
import { Picture } from "@/components/ui/Picture";

export function GalleryImage({ src, alt, tall = false }) {
  return (
    <Picture
      src={src}
      alt={alt}
      className={cn("w-full rounded-2xl shadow-sm", tall ? "h-64 sm:h-72" : "h-48 sm:h-56")}
    />
  );
}
