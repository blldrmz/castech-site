import { slotGuide } from "@/content/slotGuide";
import { pageMeta } from "@/lib/seo";
import { SlotGuideView } from "@/views/SlotGuideView";

export const metadata = pageMeta(
  "Buying Used Slot Machines: A Casino Guide",
  "How to buy used slot machines for your casino: cabinet types, what to check before you buy, brands, and how CasTech EQ confirms condition and ships.",
  "/used-slot-machines-guide/",
);

export default function UsedSlotMachinesGuidePage() {
  return <SlotGuideView c={slotGuide} />;
}
