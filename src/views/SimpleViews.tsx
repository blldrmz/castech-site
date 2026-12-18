import { Contact } from "@/components/Contact";
import { EquipmentGroupList } from "@/components/EquipmentGroupList";
import { InventoryCatalog } from "@/components/inventory/InventoryCatalog";
import { JackpotGallery } from "@/components/JackpotGallery";
import { LiveGameSpotlight } from "@/components/live-games/LiveGameSpotlight";
import { PageHero } from "@/components/PageHero";
import { SectionCta } from "@/components/SectionCta";
import { SiteShell } from "@/components/SiteShell";
import type { LiveGameGroup } from "@/content/liveGames";
import type { SlotGuideLink } from "@/content/slotGuide";
import { href, type Locale } from "@/lib/i18n";
import Link from "next/link";

type Hero = { readonly eyebrow: string; readonly title: string; readonly lead: string };
type Cta = { title: string; text: string };

export function SlotMachinesView({ hero, cta, guide, locale = "en" }: { hero: Hero; cta: Cta; guide: SlotGuideLink; locale?: Locale }) {
  return (
    <SiteShell locale={locale}>
      <PageHero id="top" eyebrow={hero.eyebrow} title={hero.title} lead={hero.lead} locale={locale} />
      <InventoryCatalog locale={locale} />
      <div className="bg-ink">
        <p className="castech-container castech-body pb-16 text-zinc-300">
          {guide.pre}{" "}
          <Link href={href(locale, "/used-slot-machines-guide")} className="text-gold underline-offset-4 hover:underline">{guide.label}</Link>.
        </p>
      </div>
      <SectionCta title={cta.title} text={cta.text} locale={locale} />
    </SiteShell>
  );
}

export function LiveGamesView({
  hero,
  groups,
  cta,
  signsPre,
  signsLink,
  locale = "en",
}: {
  hero: Hero;
  groups: LiveGameGroup[];
  cta: Cta;
  signsPre: string;
  signsLink: string;
  locale?: Locale;
}) {
  return (
    <SiteShell locale={locale}>
      <PageHero id="top" eyebrow={hero.eyebrow} title={hero.title} lead={hero.lead} locale={locale} />
      <LiveGameSpotlight locale={locale} />
      <div className="bg-ink">
        <div className="castech-container castech-section-y pt-16 sm:pt-20">
          <EquipmentGroupList groups={groups} locale={locale} />
        </div>
      </div>
      <div className="bg-ink">
        <div className="castech-container pb-16">
          <p className="castech-body max-w-3xl text-zinc-300">
            {signsPre}{" "}
            <Link href={href(locale, "/table-signs")} className="text-gold underline-offset-4 hover:underline">{signsLink}</Link>.
          </p>
        </div>
      </div>
      <SectionCta title={cta.title} text={cta.text} locale={locale} />
    </SiteShell>
  );
}

export function AccessoriesView({ hero, groups, cta, locale = "en" }: { hero: Hero; groups: LiveGameGroup[]; cta: Cta; locale?: Locale }) {
  return (
    <SiteShell locale={locale}>
      <PageHero id="top" eyebrow={hero.eyebrow} title={hero.title} lead={hero.lead} locale={locale} />
      <div className="bg-ink">
        <div className="castech-container castech-section-y pt-16 sm:pt-20">
          <EquipmentGroupList groups={groups} locale={locale} />
        </div>
      </div>
      <SectionCta title={cta.title} text={cta.text} locale={locale} />
    </SiteShell>
  );
}

export type TableSignsContent = {
  hero: Hero;
  galleryEyebrow: string;
  galleryTitle: string;
  gallery: readonly { src: string; alt: string; caption: string }[];
  briefEyebrow: string;
  briefTitle: string;
  brief: readonly string[];
  info?: {
    eyebrow: string;
    title: string;
    paragraphs: readonly string[];
    lists: readonly { title: string; items: readonly string[] }[];
  };
  faq?: { title: string; items: readonly { q: string; a: string }[] };
  quote: string;
  pitPre: string;
  pitLink: string;
  cta: Cta;
};

export function TableSignsView({ c, locale = "en" }: { c: TableSignsContent; locale?: Locale }) {
  return (
    <SiteShell locale={locale}>
      <PageHero id="top" eyebrow={c.hero.eyebrow} title={c.hero.title} lead={c.hero.lead} locale={locale} />
      <div className="bg-ink">
        <div className="castech-container castech-section-y">
          <p className="castech-eyebrow">{c.galleryEyebrow}</p>
          <h2 className="castech-h2 castech-h2-gap">{c.galleryTitle}</h2>
          <JackpotGallery items={c.gallery} locale={locale} />

          {c.info && (
            <div className="mt-20 max-w-3xl">
              <p className="castech-eyebrow">{c.info.eyebrow}</p>
              <h2 className="castech-h2 castech-h2-gap">{c.info.title}</h2>
              {c.info.paragraphs.map((p) => (
                <p key={p} className="castech-body mt-6 text-zinc-300">{p}</p>
              ))}
              {c.info.lists.map((l) => (
                <div key={l.title} className="mt-10">
                  <h3 className="font-heading text-lg font-semibold text-white">{l.title}</h3>
                  <ul className="mt-4 space-y-3">
                    {l.items.map((b) => (
                      <li key={b} className="castech-body flex gap-3 text-zinc-200">
                        <span aria-hidden="true" className="mt-1 text-gold">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {c.faq && (
            <div className="mt-20 max-w-3xl">
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    mainEntity: c.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
                  }),
                }}
              />
              <p className="castech-eyebrow">FAQ</p>
              <h2 className="castech-h2 castech-h2-gap">{c.faq.title}</h2>
              <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
                {c.faq.items.map((f) => (
                  <details key={f.q} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-heading text-base font-semibold text-white [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <span aria-hidden="true" className="text-gold transition group-open:rotate-45">+</span>
                    </summary>
                    <p className="castech-body mt-3 text-zinc-300">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          )}

          <div className="mt-20 max-w-3xl">
            <p className="castech-eyebrow">{c.briefEyebrow}</p>
            <h2 className="castech-h2 castech-h2-gap">{c.briefTitle}</h2>
            <ul className="mt-8 space-y-3">
              {c.brief.map((b) => (
                <li key={b} className="castech-body flex gap-3 text-zinc-200">
                  <span aria-hidden="true" className="mt-1 text-gold">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <Link href={href(locale, "/contact?item=Table%20signs")} className="castech-btn-primary mt-9 inline-flex">
              {c.quote} <span aria-hidden="true" className="ml-2">↗</span>
            </Link>
            <p className="castech-body mt-10 text-zinc-300">
              {c.pitPre}{" "}
              <Link href={href(locale, "/live-games")} className="text-gold underline-offset-4 hover:underline">{c.pitLink}</Link>.
            </p>
          </div>
        </div>
      </div>
      <SectionCta title={c.cta.title} text={c.cta.text} locale={locale} />
    </SiteShell>
  );
}

export function ContactView({ srTitle, locale = "en" }: { srTitle: string; locale?: Locale }) {
  return (
    <SiteShell locale={locale}>
      <div className="bg-zinc-950/80">
        <div className="castech-container pt-20 sm:pt-24">
          <div className="h-px w-14 rounded-full bg-gradient-to-r from-gold/70 to-transparent" />
        </div>
      </div>
      <h1 className="sr-only">{srTitle}</h1>
      <Contact locale={locale} />
    </SiteShell>
  );
}
