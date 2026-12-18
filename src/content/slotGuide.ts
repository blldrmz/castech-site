export type SlotGuideContent = {
  hero: { eyebrow: string; title: string; lead: string };
  sections: readonly {
    title: string;
    paragraphs: readonly string[];
    list?: readonly string[];
    link?: { pre: string; label: string; href: string };
  }[];
  faqTitle: string;
  faq: readonly { q: string; a: string }[];
  briefEyebrow: string;
  briefTitle: string;
  brief: readonly string[];
  quote: string;
  cta: { title: string; text: string };
};

/** Link from the slot machines page to the guide. */
export type SlotGuideLink = { pre: string; label: string };

export const slotGuideLink: SlotGuideLink = { pre: "Not sure what to check before you buy? Read our", label: "guide to buying used slot machines" };

export const slotGuide: SlotGuideContent = {
  hero: {
    eyebrow: "Buyer's guide",
    title: "Buying used slot machines for your casino.",
    lead: "A practical guide for casino operators: which cabinet to choose, what to check before you buy a used slot machine, and how buying from CasTech EQ works.",
  },
  sections: [
    {
      title: "Why casinos buy used slot machines",
      paragraphs: [
        "A used slot machine lets you open or expand a gaming floor at a lower cost per position than new cabinets. Proven cabinets and well-known games from major manufacturers are already familiar to players, and used machines are often available sooner than new ones.",
        "The key is buying the right machine in the right condition and configuration for your market. That is what this guide covers.",
      ],
    },
    {
      title: "Choose the right cabinet type",
      paragraphs: ["Start with how the machine will be used on your floor, then look at brands and models."],
      list: [
        "Upright: the standard cabinet for most slot banks",
        "Dual screen: a second screen for game art, bonus features or jackpot information",
        "Slant top: a seated cabinet for longer sessions",
        "VIP lounge: a premium cabinet with an integrated seat",
        "Electronic roulette: automated roulette with player terminals",
      ],
    },
    {
      title: "What to check before you buy",
      paragraphs: ["Before you order a used slot machine, ask the seller to confirm each of these points for every machine."],
      list: [
        "Cabinet condition: screens, buttons, lighting and the cabinet itself",
        "Game software and game mix, and whether they suit your players",
        "Currency, denominations and language settings",
        "Bill validator and ticket printer, and whether they work with your TITO system",
        "Connection to your casino management or jackpot system",
        "Approval requirements for your market or country",
        "Power supply, keys, manuals and spare parts",
      ],
    },
    {
      title: "Brands we supply",
      paragraphs: [
        "Our current stock includes used slot machines from EGT, Novomatic, Apex, IGT, Aristocrat, Ainsworth, Merkur, Amatic, Atronic, Bally, Konami and Spintec. If the model you need is not listed, tell us and we will look for it.",
        "CasTech EQ is not an authorised dealer or distributor of any brand. Brand names are used only to identify the equipment.",
      ],
      link: { pre: "See the machines currently available in our", label: "used slot machine catalogue", href: "/slot-machines" },
    },
    {
      title: "How buying from CasTech EQ works",
      paragraphs: [
        "Our team has 22 years of hands-on casino experience, from slot technician to casino management, so we look at a machine the way an operator does. We have supplied slot machines and casino equipment to customers in Liberia, Belgium, Trinidad and Tobago and Taiwan.",
      ],
      list: [
        "You send us the brand, model or cabinet type, the quantity and your market",
        "We confirm the condition, configuration and availability of each machine",
        "You receive an offer with delivery to your country",
        "We help with shipping and setup on your floor",
      ],
    },
    {
      title: "Add a jackpot screen to your slot bank",
      paragraphs: [
        "Our own production LED jackpot screens are built to your size and work with jackpot servers from EGT, Apex, Novomatic and other makers. A jackpot screen above a bank of used machines gives the whole bank a new look.",
      ],
      link: { pre: "Learn more about our", label: "custom LED jackpot screens", href: "/jackpot-screens" },
    },
  ],
  faqTitle: "Used slot machine questions.",
  faq: [
    { q: "Are your slot machines new or used?", a: "Our slot machines are used, and the condition of each machine is confirmed before sale. Shufflers are refurbished. Gaming tables, chairs, chips, layouts and accessories are new." },
    { q: "Can you find a model that is not in your catalogue?", a: "Yes. Send us the brand, model or cabinet type you need. We will look for it and confirm condition, availability and delivery for your market." },
    { q: "Will the machines meet the rules in my country?", a: "Requirements differ from market to market. Exact specifications, regulatory requirements and commercial terms are confirmed individually for each enquiry." },
    { q: "Do you ship outside Europe?", a: "Yes. We deliver worldwide from our offices in Prague and Batumi." },
    { q: "Are you an authorised dealer of these brands?", a: "No. CasTech EQ is not an authorised dealer or distributor of any brand. Brand names are used only to identify the equipment." },
  ],
  briefEyebrow: "To quote quickly",
  briefTitle: "What to send us.",
  brief: [
    "Brand and model, or the cabinet type you are looking for",
    "Number of machines",
    "Currency, denominations and preferred games",
    "Your country and any approval requirements",
    "Delivery date",
  ],
  quote: "Request a used slot machine offer",
  cta: {
    title: "Looking for used slot machines?",
    text: "Tell us the brand, model or cabinet type and the number of machines you need. We will confirm condition, availability and delivery for your market.",
  },
};
