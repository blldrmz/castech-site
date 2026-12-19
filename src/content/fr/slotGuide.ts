import type { SlotGuideContent, SlotGuideLink } from "@/content/slotGuide";

export const frSlotGuideLink: SlotGuideLink = { pre: "Vous ne savez pas quoi vérifier avant d’acheter ? Lisez notre", label: "guide d’achat des machines à sous d’occasion" };

export const frSlotGuide: SlotGuideContent = {
  hero: {
    eyebrow: "Guide d’achat",
    title: "Acheter des machines à sous d’occasion pour votre casino.",
    lead: "Un guide pratique pour les exploitants de casino : quel meuble choisir, quoi vérifier avant d’acheter une machine à sous d’occasion, et comment se passe un achat chez CasTech EQ.",
  },
  sections: [
    {
      title: "Pourquoi les casinos achètent des machines à sous d’occasion",
      paragraphs: [
        "Une machine à sous d’occasion permet d’ouvrir ou d’agrandir une salle de jeux à un coût par poste inférieur à celui de machines neuves. Les meubles éprouvés et les jeux connus des grands fabricants sont déjà familiers aux joueurs, et les machines d’occasion sont souvent disponibles plus rapidement que les neuves.",
        "L’essentiel est d’acheter la bonne machine, dans le bon état et avec la bonne configuration pour votre marché. C’est l’objet de ce guide.",
      ],
    },
    {
      title: "Choisir le bon type de meuble",
      paragraphs: ["Commencez par l’usage de la machine dans votre salle, puis choisissez la marque et le modèle."],
      list: [
        "Upright : le meuble standard de la plupart des rangées de machines",
        "Double écran : un second écran pour l’habillage du jeu, les bonus ou les informations jackpot",
        "Slant top : un meuble assis pour les sessions plus longues",
        "VIP lounge : un meuble haut de gamme avec siège intégré",
        "Roulette électronique : roulette automatisée avec terminaux joueurs",
      ],
    },
    {
      title: "Quoi vérifier avant d’acheter",
      paragraphs: ["Avant de commander une machine à sous d’occasion, demandez au vendeur de confirmer chacun de ces points pour chaque machine."],
      list: [
        "État du meuble : écrans, boutons, éclairage et meuble lui-même",
        "Logiciel et mix de jeux, et leur adéquation avec vos joueurs",
        "Devise, dénominations et réglages de langue",
        "Lecteur de billets et imprimante de tickets, et leur compatibilité avec votre système TITO",
        "Connexion à votre système de gestion de casino ou de jackpot",
        "Exigences d’homologation dans votre marché ou pays",
        "Alimentation électrique, clés, manuels et pièces détachées",
      ],
    },
    {
      title: "Les marques que nous fournissons",
      paragraphs: [
        "Notre stock actuel comprend des machines à sous d’occasion EGT, Novomatic, Apex, IGT, Aristocrat, Ainsworth, Merkur, Amatic, Atronic, Bally, Konami et Spintec. Si le modèle souhaité n’est pas listé, dites-le-nous et nous le chercherons pour vous.",
        "CasTech EQ n’est le revendeur ni le distributeur agréé d’aucune marque. Les noms de marques servent uniquement à identifier les équipements.",
      ],
      link: { pre: "Découvrez les machines actuellement disponibles dans notre", label: "catalogue de machines à sous d’occasion", href: "/slot-machines" },
    },
    {
      title: "Comment se passe un achat chez CasTech EQ",
      paragraphs: [
        "Notre équipe a 22 ans d’expérience pratique en casino, de technicien slot à la direction de casino : nous regardons une machine comme le fait un exploitant. Nous avons fourni des machines à sous et des équipements de casino à des clients au Liberia, en Belgique, à Trinité-et-Tobago et à Taïwan.",
      ],
      list: [
        "Vous nous indiquez la marque, le modèle ou le type de meuble, la quantité et votre marché",
        "Nous confirmons l’état, la configuration et la disponibilité de chaque machine",
        "Vous recevez une offre avec livraison dans votre pays",
        "Nous vous aidons pour le transport et l’installation dans votre salle",
      ],
    },
    {
      title: "Ajoutez un écran jackpot à votre rangée de machines",
      paragraphs: [
        "Nos écrans jackpot LED de production propre sont fabriqués à vos dimensions et fonctionnent avec les serveurs jackpot EGT, Apex, Novomatic et d’autres fabricants. Un écran jackpot au-dessus d’une rangée de machines d’occasion donne un nouveau look à toute la rangée.",
      ],
      link: { pre: "En savoir plus sur nos", label: "écrans jackpot LED sur mesure", href: "/jackpot-screens" },
    },
  ],
  faqTitle: "Questions sur les machines à sous d’occasion.",
  faq: [
    { q: "Vos machines à sous sont-elles neuves ou d’occasion ?", a: "Nos machines à sous sont d’occasion, et l’état de chaque machine est confirmé avant la vente. Les mélangeurs de cartes sont reconditionnés. Les tables de jeu, chaises, jetons, tapis et accessoires sont neufs." },
    { q: "Pouvez-vous trouver un modèle absent de votre catalogue ?", a: "Oui. Indiquez-nous la marque, le modèle ou le type de meuble souhaité. Nous le chercherons et confirmerons l’état, la disponibilité et la livraison pour votre marché." },
    { q: "Les machines respectent-elles les règles de mon pays ?", a: "Les exigences varient d’un marché à l’autre. Les spécifications exactes, les exigences réglementaires et les conditions commerciales sont confirmées individuellement pour chaque demande." },
    { q: "Livrez-vous hors d’Europe ?", a: "Oui. Nous livrons dans le monde entier depuis nos bureaux de Prague et de Batoumi." },
    { q: "Êtes-vous revendeur agréé de ces marques ?", a: "Non. CasTech EQ n’est le revendeur ni le distributeur agréé d’aucune marque. Les noms de marques servent uniquement à identifier les équipements." },
  ],
  briefEyebrow: "Pour un devis rapide",
  briefTitle: "Ce qu’il faut nous envoyer.",
  brief: [
    "La marque et le modèle, ou le type de meuble recherché",
    "Le nombre de machines",
    "La devise, les dénominations et les jeux souhaités",
    "Votre pays et les éventuelles exigences d’homologation",
    "La date de livraison",
  ],
  quote: "Demander une offre de machines à sous d’occasion",
  cta: {
    title: "Vous cherchez des machines à sous d’occasion ?",
    text: "Indiquez-nous la marque, le modèle ou le type de meuble et le nombre de machines. Nous confirmerons l’état, la disponibilité et la livraison pour votre marché.",
  },
};
