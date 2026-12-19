import type { LiveGameGroup } from "./liveGames";
import type { PrefixedLocale } from "@/lib/i18n";
import type { AboutBackground, AboutContent } from "@/views/AboutView";
import type { JackpotContent } from "@/views/JackpotView";
import type { TableSignsContent } from "@/views/SimpleViews";
import type { SlotGuideContent, SlotGuideLink } from "./slotGuide";
import * as csSG from "./cs/slotGuide";
import * as deSG from "./de/slotGuide";
import * as frSG from "./fr/slotGuide";
import * as ruSG from "./ru/slotGuide";
import * as csG from "./cs/groups";
import * as csM from "./cs/main";
import * as deG from "./de/groups";
import * as deM from "./de/main";
import * as frG from "./fr/groups";
import * as frM from "./fr/main";
import * as ruG from "./ru/groups";
import * as ruM from "./ru/main";

type Hero = { eyebrow: string; title: string; lead: string };
type Cta = { title: string; text: string };
type Meta = { title: string; description: string };
export type PageKey = "home" | "jackpot" | "slots" | "slotGuide" | "live" | "signs" | "accessories" | "about" | "contact";

export type LocalePack = {
  htmlTitle: string;
  htmlDescription: string;
  meta: Record<PageKey, Meta>;
  jackpot: JackpotContent;
  tableSigns: TableSignsContent;
  slots: { hero: Hero; cta: Cta; guide: SlotGuideLink };
  slotGuide: SlotGuideContent;
  live: { hero: Hero; groups: LiveGameGroup[]; cta: Cta; signsPre: string; signsLink: string };
  accessories: { hero: Hero; groups: LiveGameGroup[]; cta: Cta };
  about: { c: AboutContent; b: AboutBackground; cta: Cta };
  contactTitle: string;
};

export const packs: Record<PrefixedLocale, LocalePack> = {
  ru: {
    htmlTitle: "Оборудование для казино | CasTech EQ",
    htmlDescription:
      "Поставщик оборудования для казино с офисами в Батуми и Праге: игровые столы, фишки, сукно, игровые автоматы б/у и LED-табло джекпота под заказ.",
    meta: {
      home: { title: "Оборудование для казино и джекпот-табло", description: "Поставщик оборудования для казино с офисами в Батуми и Праге: новые столы, кресла, фишки и сукно, игровые автоматы б/у и LED-табло джекпота под заказ." },
      jackpot: { title: "LED-табло джекпота для казино под заказ", description: "LED-табло джекпота для казино любого размера, совместимые с серверами EGT, Apex, Novomatic и других. Собственное производство CasTech EQ by Virexa." },
      slots: { title: "Игровые автоматы б/у: EGT, Novomatic, Apex", description: "Игровые автоматы б/у от EGT, Novomatic, Apex и других производителей. Состояние проверяется до продажи, помогаем с доставкой и установкой." },
      slotGuide: { title: "Как купить игровые автоматы б/у: руководство", description: "Как купить игровые автоматы б/у для казино: типы корпусов, что проверить перед покупкой, производители и как CasTech EQ подтверждает состояние и доставляет." },
      live: { title: "Столы для казино: рулетка, блэкджек, покер", description: "Игровые столы для рулетки, блэкджека, покера и баккары, рулеточные колёса, сукно, фишки, кресла и восстановленные шафлеры." },
      signs: { title: "Двусторонние табло лимитов для столов", description: "Двусторонние табло лимитов для столов казино, разработанные и собранные CasTech EQ, с видео по желанию. От 11 до 21 дюйма или любой размер по запросу." },
      accessories: { title: "Аксессуары для казино | Фишки, карты, сукно", description: "Аксессуары и расходные материалы для казино: фишки, игральные карты, аксессуары для дилеров, сукно, чип-трэи и расходники для зала с доставкой от CasTech EQ." },
      about: { title: "О нас: 22 года опыта в казино", description: "CasTech EQ — бренд Virexa AI Technologies s.r.o. и Deniz Trade LLC (Батуми): 22 года опыта в казино, собственные LED-табло джекпота, автоматы б/у." },
      contact: { title: "Контакты и запрос предложения", description: "Запросите предложение на оборудование для казино у CasTech EQ. Офис в Батуми (Грузия) для клиентов из Грузии и стран СНГ, юридический адрес в Праге." },
    },
    jackpot: ruM.ruJackpot,
    tableSigns: ruM.ruTableSigns,
    slots: { hero: ruM.ruSlotHero, cta: ruM.ruSlotCta, guide: ruSG.ruSlotGuideLink },
    slotGuide: ruSG.ruSlotGuide,
    live: { hero: ruG.ruLiveHero, groups: ruG.ruLiveGroups, cta: ruG.ruLiveCta, signsPre: "Нужны табло лимитов для столов? Смотрите", signsLink: "табло для столов" },
    accessories: { hero: ruG.ruAccessoriesHero, groups: ruG.ruAccessoryGroups, cta: ruG.ruAccessoriesCta },
    about: { c: ruM.ruAbout, b: ruM.ruAboutBackground, cta: ruM.ruAboutCta },
    contactTitle: "Контакты CasTech EQ",
  },
  de: {
    htmlTitle: "Casino-Ausstattung | CasTech EQ",
    htmlDescription:
      "Casino-Ausstatter mit Sitz in Prag und Batumi: neue Spieltische, Chips, Tischtücher und Zubehör, gebrauchte Spielautomaten und LED-Jackpot-Bildschirme nach Maß.",
    meta: {
      home: { title: "Casino-Ausstattung & Jackpot-Bildschirme", description: "Casino-Ausstatter aus Prag und Batumi: neue Spieltische, Stühle, Chips und Tischtücher, gebrauchte Spielautomaten und LED-Jackpot-Bildschirme nach Maß." },
      jackpot: { title: "LED-Jackpot-Bildschirme für Casinos", description: "LED-Jackpot-Bildschirme für Casinos in jeder Größe, kompatibel mit Jackpot-Servern von EGT, Apex, Novomatic und anderen. Von CasTech EQ by Virexa." },
      slots: { title: "Gebrauchte Spielautomaten kaufen", description: "Gebrauchte Spielautomaten von EGT, Novomatic, Apex u. a. Zustand vor dem Verkauf geprüft, mit Hilfe bei Versand und Aufstellung." },
      slotGuide: { title: "Ratgeber: Gebrauchte Spielautomaten kaufen", description: "Gebrauchte Spielautomaten für Casinos kaufen: Gehäusetypen, worauf Sie vor dem Kauf achten sollten, Hersteller und wie CasTech EQ Zustand und Lieferung prüft." },
      live: { title: "Casino-Tische: Roulette, Blackjack, Poker", description: "Casino-Spieltische für Roulette, Blackjack, Poker und Baccara sowie Roulettekessel, Tischtücher, Chips, Casino-Stühle und generalüberholte Shuffler." },
      signs: { title: "Doppelseitige Limitanzeigen für Casinotische", description: "Doppelseitige Limitanzeigen für Casino-Spieltische, entwickelt und montiert von CasTech EQ, optional mit Video. 11–21 Zoll oder jede Größe auf Anfrage." },
      accessories: { title: "Casino-Zubehör: Chips, Karten, Tischtücher", description: "Casino-Zubehör und Verbrauchsmaterial: Chips, Spielkarten, Croupier-Zubehör, Tischtücher, Chip-Trays und Saalbedarf, geliefert von CasTech EQ." },
      about: { title: "Über uns: 22 Jahre Casino-Erfahrung", description: "CasTech EQ, eine Marke der Virexa AI Technologies s.r.o.: 22 Jahre Casino-Erfahrung, eigene LED-Jackpot-Bildschirme, gebrauchte Automaten und Shuffler." },
      contact: { title: "Kontakt & Angebot für Casino-Ausstattung", description: "Fordern Sie ein Angebot für Casino-Ausstattung bei CasTech EQ an. Büros in Prag, Tschechien, und Batumi, Georgien." },
    },
    jackpot: deM.deJackpot,
    tableSigns: deM.deTableSigns,
    slots: { hero: deM.deSlotHero, cta: deM.deSlotCta, guide: deSG.deSlotGuideLink },
    slotGuide: deSG.deSlotGuide,
    live: { hero: deG.deLiveHero, groups: deG.deLiveGroups, cta: deG.deLiveCta, signsPre: "Sie brauchen Limitanzeigen für Ihre Tische? Siehe unsere", signsLink: "Tischanzeigen" },
    accessories: { hero: deG.deAccessoriesHero, groups: deG.deAccessoryGroups, cta: deG.deAccessoriesCta },
    about: { c: deM.deAbout, b: deM.deAboutBackground, cta: deM.deAboutCta },
    contactTitle: "Kontakt CasTech EQ",
  },
  fr: {
    htmlTitle: "Équipement de casino | CasTech EQ",
    htmlDescription:
      "Fournisseur d’équipements de casino basé à Prague et Batoumi : tables de jeu, jetons, tapis et accessoires neufs, machines à sous d’occasion et écrans jackpot LED sur mesure.",
    meta: {
      home: { title: "Équipements de casino et écrans jackpot", description: "Équipements de casino depuis Prague et Batoumi : tables, chaises, jetons et tapis neufs, machines à sous d’occasion et écrans jackpot LED sur mesure." },
      jackpot: { title: "Écrans jackpot LED sur mesure pour casinos", description: "Écrans jackpot LED pour casinos, de toutes tailles, compatibles avec les serveurs EGT, Apex, Novomatic et autres. Fabriqués par CasTech EQ by Virexa." },
      slots: { title: "Machines à sous d’occasion à vendre", description: "Machines à sous d’occasion EGT, Novomatic, Apex et autres. État et configuration vérifiés avant la vente, avec aide au transport et à l’installation." },
      slotGuide: { title: "Guide : acheter des machines à sous d’occasion", description: "Acheter des machines à sous d’occasion pour casino : types de meubles, points à vérifier, marques, et comment CasTech EQ confirme l’état et livre." },
      live: { title: "Tables de casino : roulette, blackjack, poker", description: "Tables de jeu de casino pour roulette, blackjack, poker et baccara, cylindres de roulette, tapis, jetons, chaises et mélangeurs de cartes reconditionnés." },
      signs: { title: "Écrans de limites double face pour tables", description: "Écrans de limites double face pour tables de casino, conçus et assemblés par CasTech EQ, vidéo en option. De 11 à 21 pouces ou sur mesure." },
      accessories: { title: "Accessoires de casino : jetons, cartes, tapis", description: "Accessoires et consommables de casino : jetons, cartes, accessoires de croupier, tapis, racks à jetons et fournitures de salle, par CasTech EQ." },
      about: { title: "À propos : 22 ans d’expérience en casino", description: "CasTech EQ, marque de Virexa AI Technologies s.r.o. : 22 ans d’expérience en casino, écrans jackpot LED de production propre, machines à sous d’occasion." },
      contact: { title: "Contact et devis d’équipement de casino", description: "Demandez un devis d’équipement de casino à CasTech EQ. Bureaux à Prague (République tchèque) et à Batoumi (Géorgie)." },
    },
    jackpot: frM.frJackpot,
    tableSigns: frM.frTableSigns,
    slots: { hero: frM.frSlotHero, cta: frM.frSlotCta, guide: frSG.frSlotGuideLink },
    slotGuide: frSG.frSlotGuide,
    live: { hero: frG.frLiveHero, groups: frG.frLiveGroups, cta: frG.frLiveCta, signsPre: "Besoin d’écrans de limites pour vos tables ? Voir nos", signsLink: "écrans de table" },
    accessories: { hero: frG.frAccessoriesHero, groups: frG.frAccessoryGroups, cta: frG.frAccessoriesCta },
    about: { c: frM.frAbout, b: frM.frAboutBackground, cta: frM.frAboutCta },
    contactTitle: "Contact CasTech EQ",
  },
  cs: {
    htmlTitle: "Vybavení pro kasina | CasTech EQ",
    htmlDescription:
      "Dodavatel vybavení pro kasina se sídlem v Praze a pobočkou v Batumi: nové herní stoly, žetony, sukna a příslušenství, použité výherní automaty a LED jackpotové obrazovky na zakázku.",
    meta: {
      home: { title: "Vybavení pro kasina a jackpotové obrazovky", description: "Dodavatel vybavení pro kasina z Prahy a Batumi: nové herní stoly, židle, žetony a sukna, použité výherní automaty a LED jackpotové obrazovky na zakázku." },
      jackpot: { title: "LED jackpotové obrazovky pro kasina", description: "LED jackpotové obrazovky pro kasina v jakékoli velikosti, kompatibilní se servery EGT, Apex, Novomatic a dalšími. Vyrábí CasTech EQ by Virexa." },
      slots: { title: "Použité výherní automaty: EGT, Novomatic", description: "Použité výherní automaty EGT, Novomatic, Apex a dalších výrobců. Stav a konfiguraci ověřujeme před prodejem, pomůžeme s dopravou i instalací." },
      slotGuide: { title: "Jak koupit použité výherní automaty: průvodce", description: "Jak koupit použité výherní automaty pro kasino: typy skříní, co zkontrolovat před nákupem, značky a jak CasTech EQ ověřuje stav a zajišťuje dodání." },
      live: { title: "Herní stoly: ruleta, blackjack, poker", description: "Herní stoly pro ruletu, blackjack, poker a baccarat, ruletová kola, sukna, žetony, kasinové židle a repasované míchačky karet." },
      signs: { title: "Oboustranné displeje limitů pro stoly", description: "Oboustranné displeje limitů pro kasinové stoly, navržené a sestavené CasTech EQ, volitelně s videem. 11–21 palců nebo jakákoli velikost na vyžádání." },
      accessories: { title: "Kasinové příslušenství: žetony, karty, sukna", description: "Kasinové příslušenství a spotřební materiál: žetony, hrací karty, krupiérské příslušenství, sukna, trayky a potřeby pro sál od CasTech EQ." },
      about: { title: "O nás: 22 let zkušeností z kasin", description: "CasTech EQ, značka Virexa AI Technologies s.r.o.: 22 let zkušeností s kasiny, vlastní LED jackpotové obrazovky, použité automaty a míchačky karet." },
      contact: { title: "Kontakt | Poptávka vybavení pro kasina", description: "Poptejte vybavení pro kasina u CasTech EQ. Sídlo v Praze a pobočka v Batumi v Gruzii." },
    },
    jackpot: csM.csJackpot,
    tableSigns: csM.csTableSigns,
    slots: { hero: csM.csSlotHero, cta: csM.csSlotCta, guide: csSG.csSlotGuideLink },
    slotGuide: csSG.csSlotGuide,
    live: { hero: csG.csLiveHero, groups: csG.csLiveGroups, cta: csG.csLiveCta, signsPre: "Potřebujete displeje limitů pro své stoly? Podívejte se na naše", signsLink: "stolní displeje" },
    accessories: { hero: csG.csAccessoriesHero, groups: csG.csAccessoryGroups, cta: csG.csAccessoriesCta },
    about: { c: csM.csAbout, b: csM.csAboutBackground, cta: csM.csAboutCta },
    contactTitle: "Kontakt CasTech EQ",
  },
};
