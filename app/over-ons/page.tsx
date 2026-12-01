import type { Metadata } from "next";
import Link from "next/link";
import { MarketingFooter, MarketingHeader } from "@/components/marketing-shell";

export const metadata: Metadata = {
  title: "Over ons | Double Digit Strategies",
  description:
    "Ontdek de overtuigingen en principes achter Double Digit Strategies en de Premie Collector Signaaldienst AEX.",
};

const principles = [
  {
    title: "Transparantie",
    description:
      "Wij vinden dat beleggers recht hebben op een compleet en eerlijk beeld, inclusief de risico’s en beperkingen.",
    icon: (
      <>
        <path d="m20 4 13 5v9c0 8-5.5 14.5-13 18-7.5-3.5-13-10-13-18V9l13-5Z" />
        <path d="m14 20 4 4 8-9" />
      </>
    ),
  },
  {
    title: "Discipline",
    description:
      "Structurele resultaten ontstaan door het consequent volgen van een aanpak, niet door emoties of voorspellingen.",
    icon: (
      <>
        <path d="m20 4 2.5 3.2 4-.2 1.8 3.6 3.7 1.6-.4 4 2.8 2.8-2 3.5 1 3.9-3.5 2-1 3.9-4-.4-2.8 2.8-3.5-2-3.9 1-.2-4-3.5-1.8.4-4L7 20l2-3.5-1-3.9 3.5-2 1-3.9 4 .4L20 4Z" />
        <circle cx="20" cy="20" r="5" />
      </>
    ),
  },
  {
    title: "Realisme",
    description:
      "Liever een realistische doelstelling structureel realiseren dan een spectaculaire belofte moeten waarmaken.",
    icon: (
      <>
        <circle cx="15" cy="13" r="4" />
        <circle cx="27" cy="14" r="3" />
        <path d="M6 33v-2a9 9 0 0 1 18 0v2M24 25a7 7 0 0 1 10 6v2" />
      </>
    ),
  },
];

const promises = [
  "Geen snelle rijkdom-belofte",
  "Geen voorspellingen over de volgende beursbeweging",
  "Geen focus op rendementen die we niet kunnen onderbouwen",
];

export default function OverOnsPage() {
  return (
    <div className="marketing-content min-h-screen bg-[#faf9f5] text-[#172b48]">
      <MarketingHeader
        current="about"
        signupLabel="Plaats op interesselijst"
        tagline="Systematische beleggingsstrategieën"
        compact
      />

      <main>
        <section className="bg-[#faf9f5]">
          <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-4 py-9 sm:px-8 sm:py-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12 lg:px-[5.2%] lg:py-14">
            <div>
              <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[#5b9990]">
                Over ons
              </p>
              <h1 className="max-w-[800px] font-serif text-[2.35rem] font-medium leading-[1.02] tracking-[-0.04em] text-[#102746] sm:text-5xl lg:text-[2.65rem]">
                Achter een sterke strategie staat een duidelijke overtuiging.
              </h1>
              <p className="mt-4 max-w-[760px] text-sm leading-6 text-[#52657a] sm:text-base sm:leading-7">
                Double Digit Strategies is opgericht vanuit de overtuiging dat succesvol beleggen niet draait om voorspellingen, maar om een systematische aanpak met duidelijke regels. Ons doel is het ontwikkelen van strategieën die zijn ontworpen om structureel dubbelcijferige rendementen te realiseren, met aandacht voor risico, discipline en transparantie.
              </p>
              <span className="mt-4 block h-0.5 w-12 bg-[#0b7169]" />
            </div>
            <aside className="border-t border-[#d6e0dd] pt-5 lg:border-l lg:border-t-0 lg:py-4 lg:pl-8">
              <p className="font-serif text-xl italic leading-[1.12] text-[#203a57] sm:text-2xl">
                De juiste strategie geeft meer dan rendement. Het geeft rust.
              </p>
              <span className="mt-4 block h-0.5 w-12 bg-[#0b7169]" />
            </aside>
          </div>
        </section>

        <section className="bg-[#faf9f5]">
          <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-8 sm:px-8 sm:py-10 lg:grid-cols-2 lg:gap-0 lg:px-[5.2%] lg:py-12">
            <article className="lg:pr-8">
              <p className="mb-2 text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-[#0b7169]">
                Het begon
              </p>
              <h2 className="font-serif text-[1.55rem] font-medium leading-[1.08] tracking-[-0.025em] text-[#102746] sm:text-2xl">
                Van persoonlijke ervaring naar een bredere toepassing.
              </h2>
              <div className="mt-3 space-y-3 text-xs leading-[1.55] text-[#52657a] sm:text-sm sm:leading-6">
                <p>
                  De oorsprong van Double Digit Strategies ligt in jarenlange praktijkervaring met het beleggen in opties. Wat begon als een persoonlijke zoektocht naar een gestructureerde en herhaalbare aanpak, is in de loop der jaren uitgegroeid tot een strategie die consequent is toegepast, verder is ontwikkeld en uitgebreid getest.
                </p>
                <p>
                  Nu is het moment gekomen om deze aanpak ook beschikbaar te maken voor andere beleggers, te beginnen met de Premie Collector Signaaldienst AEX.
                </p>
              </div>
            </article>

            <article className="border-t border-[#dce5e1] pt-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="mb-2 text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-[#0b7169]">
                Waarom Double Digit Strategies?
              </p>
              <h2 className="font-serif text-[1.55rem] font-medium leading-[1.08] tracking-[-0.025em] text-[#102746] sm:text-2xl">
                Meer dan een mooi rendement.
              </h2>
              <div className="mt-3 space-y-3 text-xs leading-[1.55] text-[#52657a] sm:text-sm sm:leading-6">
                <p>
                  Double Digit Strategies bestaat omdat wij geloven dat beleggen beter kan. Niet door te jagen op de hoogste rendementen, maar door te focussen op een aanpak die realistisch, uitvoerbaar en duurzaam is.
                </p>
                <p>
                  Wij zien dat veel beleggers op zoek zijn naar houvast: duidelijke regels, transparantie in keuzes, en een nuchtere kijk op risico en rendement.
                </p>
                <p>
                  Met Double Digit Strategies willen wij een alternatief bieden voor de hype en de ruis, en laten zien dat dubbelcijferige rendementen haalbaar zijn met een systematische aanpak.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="bg-[#e7efea]">
          <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 sm:py-10 lg:px-[5.2%] lg:py-12">
            <p className="mb-2 text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-[#0b7169]">
              Onze principes
            </p>
            <h2 className="font-serif text-2xl font-medium leading-tight text-[#102746] sm:text-3xl">
              Waar wij voor staan.
            </h2>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {principles.map((principle) => (
                <article
                  key={principle.title}
                  className="flex items-start gap-3 rounded-md bg-[#faf9f5] p-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e7efea]">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 40 40"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-7 w-7 text-[#08766d]"
                    >
                      {principle.icon}
                    </svg>
                  </span>
                  <div>
                    <h3 className="font-serif text-sm font-medium text-[#102746] sm:text-base">
                      {principle.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-[#52657a]">
                      {principle.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#faf9f5]">
          <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-8 sm:px-8 sm:py-10 lg:grid-cols-2 lg:gap-0 lg:px-[5.2%] lg:py-12">
            <article className="lg:pr-8">
              <p className="mb-2 text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-[#0b7169]">
                Wat u niet bij ons vindt
              </p>
              <h2 className="font-serif text-[1.55rem] font-medium leading-[1.08] tracking-[-0.025em] text-[#102746] sm:text-2xl">
                Geen loze beloftes.
              </h2>
              <ul className="mt-3 space-y-2 text-xs leading-5 text-[#52657a] sm:text-sm">
                {promises.map((promise) => (
                  <li key={promise} className="flex items-start gap-2">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      fill="none"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#08766d]"
                    >
                      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.7" />
                      <path d="m7.5 7.5 5 5m0-5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                    </svg>
                    {promise}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs leading-[1.55] text-[#52657a] sm:text-sm sm:leading-6">
                Wij geloven dat vertrouwen ontstaat door transparantie. Daarom communiceren wij liever resultaten die aantoonbaar zijn dan verwachtingen die eerst nog moeten worden waargemaakt.
              </p>
            </article>

            <article className="border-t border-[#dce5e1] pt-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="mb-2 text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-[#0b7169]">
                Onze ambitie
              </p>
              <h2 className="font-serif text-[1.55rem] font-medium leading-[1.08] tracking-[-0.025em] text-[#102746] sm:text-2xl">
                Samen bouwen aan de toekomst.
              </h2>
              <div className="mt-3 space-y-3 text-xs leading-[1.55] text-[#52657a] sm:text-sm sm:leading-6">
                <p>
                  Premie Collector is de eerste strategie binnen Double Digit Strategies. In de toekomst willen wij aanvullende markten en diensten beschikbaar maken, zoals een volgsysteem en signaaldiensten voor andere indices.
                </p>
                <p>
                  Ons doel blijft hetzelfde: beleggers helpen om op een verantwoorde en systematische manier te werken aan een aantrekkelijk rendement, met behoud van controle over hun eigen rekening.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="bg-[#faf9f5]">
          <div className="mx-auto max-w-[1440px] px-4 py-4 sm:px-8 sm:py-6 lg:px-[5.2%] lg:py-8">
            <div className="flex flex-col gap-5 rounded-md bg-[#e7efea] px-6 py-5 sm:px-8 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="font-serif text-2xl font-medium leading-tight text-[#102746] sm:text-[1.7rem]">
                  Interesse in Premie Collector?
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-5 text-[#52657a]">
                  Wij verwachten veel belangstelling voor de Premie Collector Signaaldienst AEX. Daarom werken wij met een interesselijst. Aanmeldingen worden verwerkt op volgorde van binnenkomst en geïnteresseerden worden in die volgorde benaderd zodra de inschrijving opent.
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-center gap-2">
                <Link
                  href="/aanmelden"
                  className="inline-flex items-center justify-center rounded-md bg-[#28604d] px-6 py-3 text-sm font-semibold !text-white transition hover:bg-[#204d3e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24475a]"
                >
                  Plaats op interesselijst
                </Link>
                <p className="text-center text-xs leading-4 text-[#52657a]">
                  Aanmeldingen worden verwerkt op volgorde van binnenkomst.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <MarketingFooter
        compact
        home
        disclaimer="Beleggen brengt risico's met zich mee. U kunt uw inleg verliezen. Resultaten uit het verleden bieden geen garantie voor de toekomst."
      />
    </div>
  );
}
