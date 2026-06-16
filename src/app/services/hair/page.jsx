import { ServiceCategoryView } from "@/features/services/ServiceCategoryView";
import { CATEGORY_SLUG } from "@/constants/pages";

export const metadata = {
  title: "Перукарня — стрижки та фарбування | Салон «Хіт», Оболонь",
  description:
    "Жіночі, чоловічі та дитячі стрижки, фарбування, мелірування, омбре, укладки та догляд за волоссям у салоні «Хіт» на Оболоні.",
};

export default function Page() {
  return <ServiceCategoryView slug={CATEGORY_SLUG.HAIR} />;
}
