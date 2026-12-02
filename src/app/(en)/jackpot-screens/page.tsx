import { jackpotBrief, jackpotFaq, jackpotFormats, jackpotGallery, jackpotHero, jackpotHighlights, jackpotLabels, jackpotSizes } from "@/content/jackpotScreens";
import { pageMeta } from "@/lib/seo";
import { JackpotView } from "@/views/JackpotView";

export const metadata = pageMeta(
  "Custom LED Jackpot Screens for Casinos",
  "Custom LED jackpot screens for casinos in any size, compatible with EGT, Apex, Novomatic and other jackpot servers. Made by CasTech EQ by Virexa.",
  "/jackpot-screens/",
);

export default function JackpotScreensPage() {
  return (
    <JackpotView
      c={{ hero: jackpotHero, highlights: jackpotHighlights, sizes: jackpotSizes, formats: jackpotFormats, brief: jackpotBrief, gallery: jackpotGallery, faq: jackpotFaq, labels: jackpotLabels }}
    />
  );
}
