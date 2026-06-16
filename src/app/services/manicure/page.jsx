import { ServiceCategoryView } from "@/features/services/ServiceCategoryView";
import { CATEGORY_SLUG } from "@/constants/pages";

export const metadata = {
  title: "Манікюр і педикюр | Салон «Хіт», Оболонь",
  description:
    "Манікюр, педикюр, покриття гель-лаком та нарощування нігтів у салоні краси «Хіт» на Оболоні в Києві.",
};

export default function Page() {
  return <ServiceCategoryView slug={CATEGORY_SLUG.MANICURE} />;
}
