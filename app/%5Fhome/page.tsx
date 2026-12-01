import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MarketingFooter, MarketingHeader } from "@/components/marketing-shell";

export const metadata: Metadata = {
  title: "Double Digit Strategies | Systematische beleggingsstrategieën",
  description:
    "Double Digit Strategies ontwikkelt beleggingsstrategieën die zijn ontworpen om structureel dubbelcijferige rendementen te realiseren.",
  robots: { index: false, follow: false },
};

const serviceFeatures = [
  {
    title: "Eén positie per week",
    description: "U ontvangt per e-mail en SMS een concreet signaal.",
    icon: (
      <>
        <rect x="7" y="9" width="26" height="24" rx="2" />
        <path d="M13 6v6M27 6v6M7 16h26" />
      </>
    ),
  },
  {
    title: "Zelf beleggen via uw eigen broker",
    description: "U voert de transacties zelf uit.",
    icon: (
      <path d="m5 15 15-8 15 8H5ZM8 17v13M16 17v13M24 17v13M32 17v13M5 32h30M3 35h34" />
    ),
  },
  {
    title: "Duidelijke handleidingen",
    description: "Heldere instructies bij elke stap.",
    icon: (
      <>
        <path d="M9 7h17a4 4 0 0 1 4 4v20H13a4 4 0 0 1-4-4V7Z" />
        <path d="M9 27a4 4 0 0 1 4-4h17M15 13h9M15 17h9" />
        <path d="M30 11h2a3 3 0 0 1 3 3v17H13" />
      </>
    ),
  },
  {
    title: "Signalen per SMS en e-mail",
    description: "Altijd tijdig en duidelijk geïnformeerd.",
    icon: (
      <>
        <rect x="5" y="8" width="30" height="24" rx="2" />
        <path d="m6 10 14 11 14-11" />
      </>
    ),
  },
];

export default function HomePage() {
  return (
    <div className="marketing-content min-h-screen bg-[#faf9f5] text-[#172b48]">
      <MarketingHeader
        current="home"
        homeHref="/_home"
        signupLabel="Plaats op interesselijst"
        tagline="Systematische beleggingsstrategieën"
        compact
      />

      <main className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[5.2%]">
        <section>
          <div className="grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
            <div className="flex flex-col justify-center px-2 py-8 sm:px-5 lg:px-0">
              <p className="mb-4 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[#5b9990]">
                Systematische beleggingsstrategieën
              </p>
              <h1 className="max-w-[620px] font-serif text-[2.35rem] font-medium leading-[1.02] tracking-[-0.04em] text-[#102746] sm:text-5xl lg:text-[2.5rem]">
                Dubbelcijferig rendement begint met een systematische aanpak.
              </h1>
              <p className="mt-4 max-w-[600px] text-sm leading-6 text-[#52657a] sm:text-base sm:leading-7">
                Double Digit Strategies ontwikkelt beleggingsstrategieën die zijn ontworpen om structureel dubbelcijferige rendementen te realiseren. Onze eerste dienst, de Premie Collector Signaaldienst AEX, opent binnenkort.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  href="/aanmelden"
                  className="inline-flex items-center justify-center rounded-md bg-[#28604d] px-5 py-3 text-sm font-semibold !text-white transition hover:bg-[#204d3e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24475a]"
                >
                  Plaats op interesselijst
                </Link>
                <Link
                  href="/premie-collector-signaaldienst"
                  className="inline-flex items-center gap-2 border-b border-[#9d9a8b] pb-1 text-sm font-medium text-[#27352e] transition hover:text-[#28604d]"
                >
                  Ontdek Premie Collector <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="relative mx-auto aspect-[1.3] w-full max-w-[560px] overflow-hidden rounded-md">
              <Image
                src="/afbeeldingen/bur.png"
                alt="Een rustige werkplek met laptop, notitieblok, smartphone en plant"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                priority
                className="object-cover"
              />
              <div className="absolute right-0 top-0 bg-[#faf9f5]/90 px-4 py-5 font-serif text-xs italic leading-5 text-[#102746] sm:px-5 sm:py-6">
                Discipline<br />
                vandaag.<br />
                Meer mogelijkheden<br />
                morgen.
                <span className="mt-2 block h-px w-12 bg-[#5b9990]" />
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-0">
            <article className="lg:pr-8">
              <p className="mb-2 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[#5b9990]">
                Onze aanpak
              </p>
              <h2 className="font-serif text-[1.8rem] font-medium leading-[1.08] tracking-[-0.025em] text-[#102746] sm:text-3xl">
                Genoeg is soms beter dan maximaal.
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#52657a]">
                Wij geloven dat succesvol beleggen niet draait om de hoogste rendementen op papier, maar om een aanpak die ook jaar na jaar uitvoerbaar blijft.
              </p>
              <p className="mt-3 text-sm leading-6 text-[#52657a]">
                Daarom richten wij ons op strategieën die zijn ontworpen om structureel dubbelcijferige rendementen te realiseren, met aandacht voor risico en discipline.
              </p>
              <blockquote className="mt-4 border-l-2 border-[#5b9990] py-0.5 pl-4 font-serif text-base italic leading-5 text-[#203a57]">
                Liever een realistische doelstelling structureel realiseren dan een spectaculaire belofte moeten waarmaken.
              </blockquote>
              <Link
                href="/onze-aanpak"
                className="mt-4 inline-flex text-sm font-semibold text-[#24475a] underline decoration-[#91b2ac] underline-offset-4 transition hover:text-[#4b877f]"
              >
                Lees meer over onze aanpak <span aria-hidden="true" className="ml-1">→</span>
              </Link>
            </article>

            <article className="border-t border-[#dce5e1] pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="mb-2 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[#5b9990]">
                De strategie
              </p>
              <h2 className="font-serif text-[1.8rem] font-medium leading-[1.08] tracking-[-0.025em] text-[#102746] sm:text-3xl">
                Premie Collector
              </h2>
              <div className="mt-3 space-y-4 text-sm leading-6 text-[#52657a]">
                <p>
                  Premie Collector is een systematische optiestrategie binnen Double Digit Strategies.
                </p>
                <p>
                  De strategie is gebaseerd op duidelijke regels en is jarenlang toegepast, getest en verder ontwikkeld.
                </p>
                <p>
                  De eerste manier waarop beleggers toegang krijgen tot Premie Collector is via de Premie Collector Signaaldienst AEX.
                </p>
              </div>
              <aside className="mt-4 flex gap-4 rounded-md bg-[#e7efea] px-4 py-4 text-[#203a57]">
                <svg aria-hidden="true" viewBox="0 0 40 40" fill="none" className="mt-0.5 h-10 w-10 shrink-0 text-[#0b7169]">
                  <path d="M20 35V17m0 8c-7 0-10-4-10-10 7 0 10 4 10 10Zm0-6c0-7 4-11 11-11 0 7-4 11-11 11Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M14 35h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                <p className="text-xs leading-5 text-[#52657a]">
                  <strong className="block text-sm text-[#172b48]">Eén strategie. Meerdere mogelijkheden.</strong>
                  De Premie Collector Signaaldienst AEX is de eerste dienst. In de toekomst kunnen aanvullende markten en diensten worden toegevoegd.
                </p>
              </aside>
            </article>
          </div>
        </section>

        <section className="border-t border-[#e5e9e7]">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-0">
            <article className="lg:pr-8">
              <p className="mb-2 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[#5b9990]">
                De eerste beschikbare dienst
              </p>
              <h2 className="font-serif text-[1.7rem] font-medium leading-[1.08] tracking-[-0.025em] text-[#102746] sm:text-3xl">
                Premie Collector Signaaldienst AEX
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#52657a]">
                Met de Premie Collector Signaaldienst AEX ontvangt u een melding wanneer een positie wordt geopend, aangepast of gesloten. U voert de transacties zelf uit via uw eigen broker en behoudt daarmee volledige controle over uw rekening.
              </p>
              <Link
                href="/hoe-het-werkt"
                className="mt-4 inline-flex text-sm font-semibold text-[#24475a] underline decoration-[#91b2ac] underline-offset-4 transition hover:text-[#4b877f]"
              >
                Ontdek hoe het werkt <span aria-hidden="true" className="ml-1">→</span>
              </Link>
            </article>

            <ul className="grid gap-5 border-t border-[#dce5e1] pt-6 sm:grid-cols-2 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              {serviceFeatures.map((feature) => (
                <li key={feature.title} className="flex items-start gap-3 text-[#203a57]">
                  <svg aria-hidden="true" viewBox="0 0 40 40" fill="none" className="h-9 w-9 shrink-0 text-[#0b7169] [&_path]:stroke-current [&_path]:stroke-[1.6] [&_path]:stroke-linecap-round [&_path]:stroke-linejoin-round [&_rect]:stroke-current [&_rect]:stroke-[1.6]">
                    {feature.icon}
                  </svg>
                  <p className="text-xs leading-5 text-[#52657a]">
                    <strong className="block text-sm text-[#172b48]">{feature.title}</strong>
                    {feature.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="pb-4">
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
              <p className="max-w-[190px] text-center text-xs leading-4 text-[#52657a]">
                Aanmeldingen worden verwerkt op volgorde van binnenkomst.
              </p>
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
