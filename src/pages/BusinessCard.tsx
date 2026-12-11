import { useParams } from "react-router-dom";
import { Logo } from "../components/Logo";
import { SmartImage } from "../components/SmartImage";
import { SITE } from "../config";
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
    <main className="business-card-page bg-porcelain text-carbon">
      <Seo
        title={`${name} · Digital Business Card`}
        description={`${name}, ${card.title} at Zendale Limited. Contact details and digital business card.`}
        canonicalPath={`/card/${card.slug}`}
        noIndex
      />
      <div className="business-card-stage">
        <header className="business-card-header">
          <Logo />
          <span className="hidden text-right font-mono text-[10px] uppercase tracking-[0.2em] text-steel sm:block">
            One Partner. Complete Healthcare Solutions.
          </span>
        </header>

        <div className="business-card-shell border border-ink/10 bg-white shadow-[0_18px_50px_rgba(11,27,51,0.08)]">
          <div className="business-card-photo bg-ink">
            <SmartImage
              src={card.portrait}
              alt={`Portrait of ${card.name}`}
              fill
              eager
              className="h-full w-full"
              imgClassName="object-top"
              sizes="(min-width: 768px) 460px, 100vw"
            />
          </div>

          <div className="business-card-details">
            <div>
              <p className="business-card-kicker font-mono uppercase tracking-[0.18em] text-steel">Zendale Limited · Digital business card</p>
              <h1 className="business-card-name font-display leading-tight text-ink">
                {card.name}
                {card.postnominal && <span className="ml-2 inline-block align-baseline font-sans text-[0.6em] font-medium text-steel">{card.postnominal}</span>}
              </h1>
              <p className="business-card-role font-medium leading-snug text-steel">{card.title}</p>
            </div>

            <div className="business-card-contact border-t border-brass/60">
              {card.directPhone && (
                <div>
                  <p className="business-card-label font-mono uppercase tracking-[0.18em] text-carbon/60">Direct phone</p>
                  <a className="business-card-value" href={`tel:${card.directPhone}`}>{card.directPhoneDisplay}</a>
                </div>
              )}
              <div>
                <p className="business-card-label font-mono uppercase tracking-[0.18em] text-carbon/60">Zendale office line</p>
                <a className="business-card-value" href={`tel:${SITE.phoneE164}`}>{SITE.phoneDisplay}</a>
              </div>
              <div>
                <p className="business-card-label font-mono uppercase tracking-[0.18em] text-carbon/60">Email</p>
                <a className="business-card-value" href={`mailto:${card.email}`}>{card.email}</a>
              </div>
            </div>

            <div className="business-card-actions">
              <a className="business-card-save bg-ink text-center text-sm font-semibold text-white transition-colors hover:bg-steel focus-visible:bg-steel" href={`/contacts/${card.slug}.vcf`} download={`${card.slug}.vcf`}>
                Save contact to your phone <span aria-hidden="true" className="ml-2 text-brass">↗</span>
              </a>
              {card.linkedin && (
                <a className="business-card-link text-center text-sm font-medium text-steel underline underline-offset-4 hover:text-ink" href={card.linkedin} target="_blank" rel="noopener noreferrer">
                  View LinkedIn profile
                </a>
              )}
            </div>
          </div>
        </div>

        <footer className="business-card-footer text-carbon/70">
          <p className="business-card-footer-tagline">Stronger institutions. Connected services. Shared purpose.</p>
          <a href="https://www.zendalelimited.com" className="font-medium text-steel underline underline-offset-4 hover:text-ink">www.zendalelimited.com</a>
        </footer>
      </div>
    </main>
  );
}
