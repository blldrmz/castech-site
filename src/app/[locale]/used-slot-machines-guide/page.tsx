import { pageMeta } from "@/lib/seo";
import { SlotGuideView } from "@/views/SlotGuideView";
import { generateStaticParams, resolve, type LocaleParams } from "../params";

export const dynamicParams = false;
export { generateStaticParams };

export async function generateMetadata({ params }: LocaleParams) {
  const { locale, pack } = await resolve(params);
  return pageMeta(pack.meta.slotGuide.title, pack.meta.slotGuide.description, "/used-slot-machines-guide/", locale);
}

export default async function Page({ params }: LocaleParams) {
  const { locale, pack } = await resolve(params);
  return <SlotGuideView c={pack.slotGuide} locale={locale} />;
}
