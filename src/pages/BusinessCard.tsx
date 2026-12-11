import { useParams } from "react-router-dom";
import { Logo } from "../components/Logo";
import { SmartImage } from "../components/SmartImage";
import { businessCards } from "../data/businessCards";
import { Seo } from "../lib/seo";

export default function BusinessCard() {
  const { slug } = useParams();
  const card = businessCards.find(item => item.slug === slug);

  if (!card) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center gap-5 bg-porcelain p-8 text-center">
        <Seo title="Card not found" description="This contact card is unavailable." noIndex />
        <h1 className="font-display text-3xl text-ink">Card not found</h1>
        <a className="text-steel underline" href="/">Visit Zendale Limited</a>
      </main>
    );
  }

  const name = card.postnominal ? `${card.name}, ${card.postnominal}` : card.name;
  return (
    <main className="min-h-screen bg-porcelain text-carbon">
      <Seo
        title={`${name} · Digital Business Card`}
        description={`${name}, ${card.title} at Zendale Limited. Contact details and digital business card.`}
        canonicalPath={`/card/${card.slug}`}
        noIndex
      />
      <div className="mx-auto max-w-5xl px-5 pb-12 pt-7 sm:px-8 sm:pt-10">
        <header className="flex items-center justify-between gap-4 border-b border-ink/15 pb-6">
          <Logo />
          <span className="hidden text-right font-mono text-[10px] uppercase tracking-[0.2em] text-steel sm:block">
            One Partner. Complete Healthcare Solutions.
          </span>
        </header>

        <div className="mt-8 overflow-hidden border border-ink/10 bg-white shadow-[0_24px_70px_rgba(11,27,51,0.08)] sm:mt-12 md:grid md:grid-cols-2">
          <div className="relative min-w-0 bg-ink">
            <SmartImage
              src={card.portrait}
              alt={`Portrait of ${card.name}`}
              fill
              eager
              className="aspect-[4/3] w-full md:h-full md:min-h-[600px]"
              imgClassName="object-top"
              sizes="(min-width: 768px) 420px, 100vw"
            />
            <div aria-hidden="true" className="absolute bottom-0 left-0 right-0 h-1 bg-brass" />
          </div>

          <div className="flex min-w-0 flex-col px-6 py-9 sm:px-10 sm:py-12 lg:px-14">
            <p className="eyebrow text-steel">Zendale Limited · Digital business card</p>
            <h1 className="mt-5 font-display text-[2.3rem] leading-[1.12] text-ink sm:text-5xl">
              {card.name}
              {card.postnominal && <span className="mt-2 block font-sans text-lg font-medium text-steel">{card.postnominal}</span>}
            </h1>
            <p className="mt-4 max-w-sm text-base font-medium leading-relaxed text-steel">{card.title}</p>
            <div className="mt-8 h-px w-full bg-gradient-to-r from-brass via-brass/50 to-transparent" />

            <div className="mt-8 space-y-6">
              <div>
                <p className="eyebrow text-carbon/55">{card.phoneLabel}</p>
                <a className="mt-2 inline-block break-all text-lg font-medium text-ink underline decoration-brass/50 underline-offset-4 hover:text-steel" href={`tel:${card.phone}`}>
                  {card.phoneDisplay}
                </a>
              </div>
              <div>
                <p className="eyebrow text-carbon/55">Email</p>
                <a className="mt-2 inline-block break-all text-base font-medium text-ink underline decoration-brass/50 underline-offset-4 hover:text-steel" href={`mailto:${card.email}`}>
                  {card.email}
                </a>
              </div>
            </div>

            <a
              className="mt-10 flex min-h-14 items-center justify-center bg-ink px-5 text-center text-sm font-semibold text-white transition-colors hover:bg-steel focus-visible:bg-steel"
              href={`/contacts/${card.slug}.vcf`}
              download={`${card.slug}.vcf`}
            >
              Save contact to your phone <span aria-hidden="true" className="ml-3 text-brass">↗</span>
            </a>
            {card.linkedin && (
              <a className="mt-5 text-center text-sm font-medium text-steel underline underline-offset-4 hover:text-ink" href={card.linkedin} target="_blank" rel="noopener noreferrer">
                View LinkedIn profile
              </a>
            )}
          </div>
        </div>

        <footer className="mt-8 flex flex-col justify-between gap-4 text-sm text-carbon/70 sm:flex-row sm:items-center">
          <p>Stronger institutions. Connected services. Shared purpose.</p>
          <a href="https://www.zendalelimited.com" className="font-medium text-steel underline underline-offset-4 hover:text-ink">
            www.zendalelimited.com
          </a>
        </footer>
      </div>
    </main>
  );
}
