import Link from "next/link";
import { MarketingFooter, MarketingHeader } from "@/components/marketing-shell";

export type InsightsLink = {
  label: string;
  href?: string;
};

export type InsightsSection = {
  title: string;
  paragraphs: string[];
};

const containerClass =
  "mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[5.2%]";

export type InsightsDisclaimerVariant =
  | "standard"
  | "options"
  | "goal"
  | "optionsGoal"
  | "backtest"
  | "callOption"
  | "putOption";

export function InsightsDisclaimer({
  variant,
}: {
  variant: InsightsDisclaimerVariant;
}) {
  const text = {
    standard:
      "Beleggen brengt risico’s met zich mee. Resultaten uit het verleden bieden geen garantie voor toekomstige resultaten.",
    options:
      "Beleggen brengt risico’s met zich mee. Opties zijn complexe financiële producten. Resultaten uit het verleden bieden geen garantie voor toekomstige resultaten.",
    goal:
      "Beleggen brengt risico’s met zich mee. Het genoemde minimale rendement is een doelstelling en geen garantie. Resultaten uit het verleden en backtests bieden geen garantie voor toekomstige resultaten.",
    optionsGoal:
      "Beleggen brengt risico’s met zich mee. Opties zijn complexe financiële producten. Het genoemde minimale rendement is een doelstelling en geen garantie. Resultaten uit het verleden en backtests bieden geen garantie voor toekomstige resultaten.",
    backtest:
      "Beleggen brengt risico’s met zich mee. Resultaten uit het verleden en backtests bieden geen garantie voor toekomstige resultaten.",
    callOption:
      "Beleggen brengt risico’s met zich mee. Opties zijn complexe financiële producten. Een gekochte call kan volledig waardeloos aflopen. Bij een ongedekt geschreven call kan het verlies theoretisch onbeperkt zijn.",
    putOption:
      "Beleggen brengt risico’s met zich mee. Opties zijn complexe financiële producten. Een gekochte put kan volledig waardeloos aflopen. Een geschreven put kan leiden tot een omvangrijke koopverplichting, aanvullende margin en aanzienlijke verliezen.",
  }[variant];

  return (
    <p className="mt-10 max-w-[880px] border-l-2 border-[#dce5e1] pl-4 text-xs leading-6 text-[#718095] sm:text-sm">
      {text}
    </p>
  );
}

export function InsightsPage({
  heroLabel,
  h1,
  introduction,
  sections,
  disclaimer,
  links,
  ctaLinks,
}: {
  heroLabel: string;
  h1: string;
  introduction: string;
  sections: InsightsSection[];
  disclaimer: InsightsDisclaimerVariant;
  links: InsightsLink[];
  ctaLinks: InsightsLink[];
}) {
  return (
    <div className="marketing-content min-h-screen bg-white text-[#172b48]">
      <MarketingHeader current="faq" />
      <main>
        <section className="bg-[#eaf1f3]">
          <div className={`${containerClass} py-14 sm:py-16 lg:py-20`}>
            <p className="mb-4 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
              {heroLabel}
            </p>
            <h1 className="max-w-3xl font-serif text-[2.8rem] font-medium leading-[1.02] tracking-[-0.04em] text-[#102746] sm:text-6xl">
              {h1}
            </h1>
            <p className="mt-5 max-w-3xl text-[0.98rem] leading-7 text-[#344a64] sm:text-lg sm:leading-8">
              {introduction}
            </p>
          </div>
        </section>

        <section className="bg-white">
          <div className={`${containerClass} py-10 sm:py-14 lg:py-16`}>
            <article className="max-w-[880px] space-y-10 sm:space-y-12">
              {sections.map(({ title, paragraphs }, index) => (
                <section key={title} aria-labelledby={`section-${index}`}>
                  <h2
                    id={`section-${index}`}
                    className="font-serif text-2xl font-medium leading-tight text-[#102746] sm:text-3xl"
                  >
                    {title}
                  </h2>
                  <div className="mt-4 space-y-4 text-sm leading-7 text-[#52657a] sm:text-base sm:leading-8">
                    {paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </article>
            <InsightsDisclaimer variant={disclaimer} />
          </div>
        </section>

        <section className="bg-[#f7f8f5]">
          <div className={`${containerClass} py-10 sm:py-12`}>
            <div className="rounded-lg border border-[#dce5e1] bg-white px-5 py-6 sm:px-8 sm:py-8">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                Verder lezen
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-[#102746]">
                Ontdek de werkwijze van Double Digit Strategies
              </h2>
              <nav
                aria-label="Meer over Double Digit Strategies"
                className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-[#24475a]"
              >
                {links.map((link) =>
                  link.href ? (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="underline decoration-[#91b2ac] underline-offset-4 hover:text-[#4b877f]"
                    >
                      {link.label} <span aria-hidden="true">→</span>
                    </Link>
                  ) : (
                    <span key={link.label} className="text-[#52657a]">
                      {link.label}
                    </span>
                  ),
                )}
              </nav>
              <nav
                aria-label="CTA's"
                className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-[#24475a]"
              >
                {ctaLinks.map((link) =>
                  link.href ? (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="underline decoration-[#91b2ac] underline-offset-4 hover:text-[#4b877f]"
                    >
                      {link.label} <span aria-hidden="true">→</span>
                    </Link>
                  ) : null,
                )}
              </nav>
            </div>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
