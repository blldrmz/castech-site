import { PageHero } from "@/components/PageHero";
import { SectionCta } from "@/components/SectionCta";
import { SiteShell } from "@/components/SiteShell";
import type { SlotGuideContent } from "@/content/slotGuide";
import { href, type Locale } from "@/lib/i18n";
import Link from "next/link";

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((b) => (
        <li key={b} className="castech-body flex gap-3 text-zinc-200">
          <span aria-hidden="true" className="mt-1 text-gold">•</span>
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

export function SlotGuideView({ c, locale = "en" }: { c: SlotGuideContent; locale?: Locale }) {
  return (
    <SiteShell locale={locale}>
      <PageHero id="top" eyebrow={c.hero.eyebrow} title={c.hero.title} lead={c.hero.lead} locale={locale} />
      <div className="bg-ink">
        <div className="castech-container castech-section-y">
          <article className="max-w-3xl">
            {c.sections.map((s, i) => (
              <section key={s.title} className={i === 0 ? "" : "mt-16"}>
                <h2 className="castech-h2">{s.title}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p} className="castech-body mt-6 text-zinc-300">{p}</p>
                ))}
                {s.list && <Bullets items={s.list} />}
                {s.link && (
                  <p className="castech-body mt-6 text-zinc-300">
                    {s.link.pre}{" "}
                    <Link href={href(locale, s.link.href)} className="text-gold underline-offset-4 hover:underline">{s.link.label}</Link>.
                  </p>
                )}
              </section>
            ))}
          </article>

          <div className="mt-20 max-w-3xl">
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
                }),
              }}
            />
            <p className="castech-eyebrow">FAQ</p>
            <h2 className="castech-h2 castech-h2-gap">{c.faqTitle}</h2>
            <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {c.faq.map((f) => (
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

          <div className="mt-20 max-w-3xl">
            <p className="castech-eyebrow">{c.briefEyebrow}</p>
            <h2 className="castech-h2 castech-h2-gap">{c.briefTitle}</h2>
            <Bullets items={c.brief} />
            <Link href={href(locale, "/contact?item=Used%20slot%20machines")} className="castech-btn-primary mt-9 inline-flex">
              {c.quote} <span aria-hidden="true" className="ml-2">↗</span>
            </Link>
          </div>
        </div>
      </div>
      <SectionCta title={c.cta.title} text={c.cta.text} locale={locale} />
    </SiteShell>
  );
}
