import { ServiceCategoryView } from "@/features/services/ServiceCategoryView";
import { CATEGORY_SLUG } from "@/constants/pages";

export const metadata = {
  title: "Солярій, татуаж, вії, масаж | Салон «Хіт», Оболонь",
  description:
    "Солярій, перманентний макіяж, нарощування вій, візаж, догляд за тілом, тату та пірсинг у салоні краси «Хіт» на Оболоні.",
};

export default function Page() {
  return <ServiceCategoryView slug={CATEGORY_SLUG.OTHER} />;
}
