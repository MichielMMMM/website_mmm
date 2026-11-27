import type { Metadata } from "next";
import Link from "next/link";
import { MarketingFooter, MarketingHeader } from "@/components/marketing-shell";

export const metadata: Metadata = {
  title: "Over ons | Double Digit Strategies",
  description:
    "Over Double Digit Strategies en de uitgangspunten achter systematische beleggingsstrategieën en Premie Collector.",
};

export default function OverOnsPage() {
  return (
    <div className="marketing-content min-h-screen bg-white text-[#172b48]">
      <MarketingHeader current="about" />
      <main>
        <section className="bg-[#eaf1f3]">
          <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-[5.2%] lg:py-20">
            <p className="mb-4 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
              Over ons
            </p>
            <h1 className="max-w-3xl font-serif text-[2.8rem] font-medium leading-[1.02] tracking-[-0.04em] text-[#102746] sm:text-6xl">
              Over Double Digit Strategies
            </h1>
            <p className="mt-5 max-w-3xl text-[0.98rem] leading-7 text-[#344a64] sm:text-lg sm:leading-8">
              Double Digit Strategies ontwikkelt systematische beleggingsstrategieën. Premie Collector – Signaaldienst vertaalt een strategie voor opties op de AEX naar signalen die deelnemers zelf beoordelen en uitvoeren.
            </p>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-[5.2%] lg:py-20">
            <div>
              <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                De gedachte erachter
              </p>
              <h2 className="font-serif text-3xl font-medium leading-tight text-[#102746]">
                Realistische verwachtingen, helder uitgelegd
              </h2>
            </div>
            <div className="space-y-4 text-sm leading-7 text-[#52657a]">
              <p>
                Het uitgangspunt achter Double Digit Strategies is dat rendement niet los kan worden gezien van risico. Daarom ligt de nadruk niet op het hoogste percentage op papier, maar op realistische doelstellingen en duidelijke uitleg over wat wel en niet bekend is.
              </p>
              <p>
                Voor Premie Collector is de doelstelling gemiddeld 10% tot 14% rendement per jaar. Dat is een doelstelling, geen toezegging of garantie.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#f7f8f5]">
          <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-[5.2%] lg:py-20">
            <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
              Waar we voor staan
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              <article className="rounded-lg border border-[#dce5e1] bg-white p-5 sm:p-6">
                <h2 className="font-serif text-xl font-medium text-[#102746]">Systematisch ontwikkelen</h2>
                <p className="mt-3 text-sm leading-6 text-[#52657a]">
                  Strategieën worden opgebouwd rond vooraf vastgelegde regels en historische tests.
                </p>
              </article>
              <article className="rounded-lg border border-[#dce5e1] bg-white p-5 sm:p-6">
                <h2 className="font-serif text-xl font-medium text-[#102746]">Transparant zijn</h2>
                <p className="mt-3 text-sm leading-6 text-[#52657a]">
                  Rendement, risico, kosten en aannames horen samen. Resultaten worden pas getoond nadat de berekeningen zijn gecontroleerd.
                </p>
              </article>
              <article className="rounded-lg border border-[#dce5e1] bg-white p-5 sm:p-6">
                <h2 className="font-serif text-xl font-medium text-[#102746]">De keuze bij u laten</h2>
                <p className="mt-3 text-sm leading-6 text-[#52657a]">
                  Signalen zijn algemeen. U beoordeelt ze zelf en voert transacties zelf uit via uw eigen broker.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="bg-[#edf4f2]">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-[5.2%] lg:py-16">
            <div>
              <h2 className="font-serif text-2xl font-medium text-[#102746]">
                Ontdek de aanpak achter Premie Collector
              </h2>
              <p className="mt-2 text-sm text-[#52657a]">
                Lees hoe de strategie werkt en welke afwegingen eraan ten grondslag liggen.
              </p>
            </div>
            <Link
              href="/onze-aanpak"
              className="inline-flex shrink-0 items-center justify-center rounded-md bg-[#5b9990] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4b877f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24475a]"
            >
              Onze aanpak
            </Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
