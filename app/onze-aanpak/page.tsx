import type { Metadata } from "next";
import Link from "next/link";
import { MarketingFooter, MarketingHeader } from "@/components/marketing-shell";

export const metadata: Metadata = {
  title: "Onze aanpak | Double Digit Strategies",
  description:
    "Waarom Double Digit Strategies kiest voor realistische rendementsdoelstellingen, bewuste risicoafwegingen en een systematische aanpak.",
};

const marketConditions = [
  {
    title: "Stijgende markt",
    description:
      "Stijgende koersen kunnen invloed hebben op optieposities. De strategie volgt vooraf bepaalde regels in plaats van alleen op een stijgende beurs te rekenen.",
  },
  {
    title: "Zijwaartse markt",
    description:
      "Ook perioden waarin koersen weinig richting hebben, kunnen gevolgen hebben voor posities. De uitkomst is nooit vooraf zeker.",
  },
  {
    title: "Dalende markt",
    description:
      "Dalende koersen brengen risico mee. De strategie kan verlies niet uitsluiten en belooft geen winst in een dalende markt.",
  },
];

export default function OnzeAanpakPage() {
  return (
    <div className="marketing-content min-h-screen bg-white text-[#172b48]">
      <MarketingHeader current="approach" />
      <main>
        <section className="bg-[#eaf1f3]">
          <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-[5.2%] lg:py-20">
            <p className="mb-4 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
              Onze aanpak
            </p>
            <h1 className="max-w-3xl font-serif text-[2.8rem] font-medium leading-[1.02] tracking-[-0.04em] text-[#102746] sm:text-6xl">
              Genoeg is soms beter dan maximaal.
            </h1>
            <p className="mt-5 max-w-3xl text-[0.98rem] leading-7 text-[#344a64] sm:text-lg sm:leading-8">
              Double Digit Strategies is niet één afzonderlijke handelsmethode, maar een filosofie voor het ontwikkelen van beleggingsstrategieën. Alle strategieën worden beoordeeld op hetzelfde fundament: realistische doelstellingen, duidelijke regels, een bewuste verhouding tussen rendement en risico en een transparante blik op wat er wel en niet kan worden verwacht.
            </p>
          </div>
        </section>

        <section className="bg-[#f7f8f5]">
          <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:gap-0 lg:px-[5.2%] lg:py-20">
            <article className="lg:pr-12">
              <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                Realistische rendementsdoelstellingen
              </p>
              <h2 className="font-serif text-3xl font-medium leading-tight text-[#102746]">
                Een dubbelcijferige doelstelling is al ambitieus
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-7 text-[#52657a]">
                <p>
                  Voor Premie Collector – Signaaldienst is de doelstelling gemiddeld 10% tot 14% rendement per jaar. Dat is een doelstelling, geen toezegging of garantie.
                </p>
                <p>
                  Een dubbelcijferig rendement is al een aantrekkelijke doelstelling. We communiceren liever realistische verwachtingen dan spectaculaire percentages die eerst nog moeten worden waargemaakt.
                </p>
                <p>
                  We onderscheiden ons van concurrenten die schermen met hoge rendementen van 20% of meer. In de praktijk worden zulke resultaten niet structureel waargemaakt en worden de bijbehorende risico&apos;s vaak onderbelicht.
                </p>
                <blockquote className="border-l-2 border-[#5b9990] py-1 pl-5 font-serif text-xl font-medium leading-snug text-[#203a57]">
                  Liever een realistische doelstelling overtreffen dan een spectaculaire belofte moeten waarmaken.
                </blockquote>
              </div>
            </article>
            <article className="border-t border-[#dce5e1] pt-10 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                Rendement en risico
              </p>
              <h2 className="font-serif text-3xl font-medium leading-tight text-[#102746]">
                Rendement staat nooit los van risico
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-7 text-[#52657a]">
                <p>
                  Een hoger rendement nastreven kan betekenen dat meer risico wordt geaccepteerd. Daarom is het doel niet om het maximale rendement te realiseren, maar om een aantrekkelijke verhouding tussen rendement en risico na te streven.
                </p>
                <p>
                  Opties zijn complexe financiële producten. Een strategie met vooraf bepaalde regels kan risico helpen structureren, maar neemt risico niet weg en kan verlies niet uitsluiten.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-[5.2%] lg:py-20">
            <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
              Verschillende marktomstandigheden
            </p>
            <h2 className="max-w-3xl font-serif text-3xl font-medium leading-tight text-[#102746] sm:text-4xl">
              De richting van de beurs hoeven we niet te voorspellen
            </h2>
            <p className="mt-4 max-w-4xl text-sm leading-7 text-[#52657a]">
              De strategie wil niet uitsluitend afhankelijk zijn van stijgende beurskoersen. Het doel is niet om iedere marktomstandigheid winstgevend af te sluiten, maar om voor het langetermijnrendement niet afhankelijk te willen zijn van uitsluitend stijgende beurskoersen.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {marketConditions.map((condition, index) => (
                <article key={condition.title} className="rounded-lg border border-[#dce5e1] p-5">
                  <p className="font-serif text-3xl leading-none text-[#5b9990]">0{index + 1}</p>
                  <h3 className="mt-4 font-serif text-xl font-medium text-[#172b48]">{condition.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#5a6b80]">{condition.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f7f8f5]">
          <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-[5.2%] lg:py-20">
            <div>
              <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                Één filosofie, meerdere strategieën
              </p>
              <h2 className="font-serif text-3xl font-medium leading-tight text-[#102746]">
                De principes achter Double Digit Strategies
              </h2>
            </div>
            <div className="space-y-4 text-sm leading-7 text-[#52657a]">
              <p>
                Onze strategieën zijn gebaseerd op dezelfde principes. We werken met vooraf vastgelegde regels, testen ideeën tegen verschillende historische marktperioden en kiezen bewust voor een beheersbare verhouding tussen rendement en risico.
              </p>
              <p>
                Premie Collector is de eerste toepassing van deze filosofie. De strategie is ontwikkeld op basis van meer dan 25 jaar backtesting, zodat het analyse- en denkwerk vóór u is gedaan. U hoeft geen beleggingskenner te zijn om de wekelijkse signalen te volgen.
              </p>
              <p>
                De naam Double Digit Strategies weerspiegelt onze ambitie om strategisch te streven naar dubbelcijferige rendementen. Het is geen uniforme belofte voor iedere marktperiode of garantie voor een individuele uitkomst.
              </p>
              <Link
                href="/resultaten"
                className="inline-flex text-sm font-semibold text-[#24475a] underline decoration-[#91b2ac] underline-offset-4 hover:text-[#4b877f]"
              >
                Bekijk de resultaten <span aria-hidden="true" className="ml-1">→</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-[#edf4f2]">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-[5.2%] lg:py-16">
            <div>
              <h2 className="font-serif text-2xl font-medium text-[#102746]">
                Bekijk Premie Collector – Signaaldienst
              </h2>
              <p className="mt-2 text-sm text-[#52657a]">
                Lees meer over het product en de interesselijst.
              </p>
            </div>
            <Link
              href="/premie-collector-signaaldienst"
              className="inline-flex shrink-0 items-center justify-center rounded-md bg-[#5b9990] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4b877f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24475a]"
            >
              Bekijk Premie Collector
            </Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
