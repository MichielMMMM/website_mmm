import type { ReactNode } from "react";
import Link from "next/link";
import { MarketingFooter, MarketingHeader } from "@/components/marketing-shell";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  path: "/onze-aanpak",
  title: "Onze aanpak | Double Digit Strategies",
  description:
    "Waarom Double Digit Strategies bestaat en hoe wij naar beleggen kijken: structureel boven spectaculair, met regels, discipline en transparantie.",
});

function LineIcon({ name }: { name: "chart" | "rules" | "shield" | "document" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-9 w-9 shrink-0 text-[#08766d]"
    >
      {name === "chart" && (
        <path d="M6 34V23h7v11M17 34V14h7v20M28 34V6h7v28" />
      )}
      {name === "rules" && (
        <>
          <path d="m15 5 2-2h6l2 3 4 1 3-1 3 5-2 3 1 4 3 2v6l-3 2-1 4 2 3-4 5-4-1-3 2-1 3h-6l-2-3-4-1-3 2-4-5 2-3-1-4-3-2v-6l3-2 1-4-2-3 4-5 4 1Z" transform="translate(0 -2) scale(.92)" />
          <circle cx="20" cy="20" r="5" />
        </>
      )}
      {name === "shield" && (
        <>
          <path d="m20 4 13 5v9c0 8-5.5 14.5-13 18-7.5-3.5-13-10-13-18V9l13-5Z" />
          <path d="m14 20 4 4 8-9" />
        </>
      )}
      {name === "document" && (
        <>
          <path d="M10 4h13l9 9v23H10z" />
          <path d="M23 4v9h9M15 20h12M15 26h12M15 32h8" />
        </>
      )}
    </svg>
  );
}

function ApproachFeature({
  eyebrow,
  icon,
  children,
}: {
  eyebrow: string;
  icon: "chart" | "rules" | "shield" | "document";
  children: ReactNode;
}) {
  return (
    <article className="flex items-start gap-4">
      <LineIcon name={icon} />
      <div>
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#0b7169]">
          {eyebrow}
        </p>
        <div className="mt-3 space-y-3 text-xs leading-[1.55] text-[#52657a] sm:text-sm sm:leading-6">
          {children}
        </div>
      </div>
    </article>
  );
}

export default function OnzeAanpakPage() {
  return (
    <div className="marketing-content min-h-screen bg-[#faf9f5] text-[#172b48]">
      <MarketingHeader
        current="approach"
        signupLabel="Plaats op interesselijst"
        tagline="Systematische beleggingsstrategieën"
        compact
      />

      <main>
        <section className="bg-[#faf9f5]">
          <div className="mx-auto grid max-w-[1440px] items-stretch gap-6 px-4 py-9 sm:px-8 sm:py-12 lg:grid-cols-[1.2fr_0.88fr] lg:gap-8 lg:px-[5.2%] lg:py-14">
            <div>
              <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[#5b9990]">
                Onze aanpak
              </p>
              <h1 className="max-w-[680px] font-serif text-[2.35rem] font-medium leading-[1.02] tracking-[-0.04em] text-[#102746] sm:text-5xl lg:text-[2.65rem]">
                Genoeg is soms beter dan maximaal.
              </h1>
              <div className="mt-4 max-w-[700px] space-y-2 text-sm leading-6 text-[#52657a] sm:text-base sm:leading-7">
                <p>
                  Wij geloven dat succesvol beleggen niet draait om de hoogste rendementen op papier, maar om een aanpak die ook jaar na jaar uitvoerbaar blijft.
                </p>
                <p>
                  Double Digit Strategies ontwikkelt strategieën die zijn ontworpen om structureel dubbelcijferige rendementen te realiseren, met aandacht voor risico, discipline en transparantie.
                </p>
              </div>
              <span className="mt-4 block h-0.5 w-12 bg-[#0b7169]" />
            </div>
            <aside className="flex flex-col justify-center border-t border-[#d6e0dd] bg-[#e7efea] px-5 py-6 sm:px-7 lg:border-l lg:border-t-0 lg:py-7 lg:pl-8">
              <p className="mb-2 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[#0b7169]">
                Double Digit Strategies
              </p>
              <h2 className="font-serif text-[1.8rem] font-medium leading-[1.04] tracking-[-0.035em] text-[#102746] sm:text-3xl">
                Niet door geluk.
                <br />
                Door een aanpak.
              </h2>
              <div className="mt-3 space-y-2 text-xs leading-5 text-[#52657a] sm:text-sm sm:leading-6">
                <p>
                  Double Digit verwijst naar onze focus op strategieën die zijn ontworpen om structureel dubbelcijferige rendementen te realiseren. Niet als een eenmalige uitschieter of marketingbelofte, maar als doelstelling vanuit een systematische aanpak.
                </p>
                <p>
                  Wij geloven dat een goed resultaat niet voortkomt uit één juiste voorspelling, maar uit een systematische aanpak met duidelijke regels, discipline en risicobeheer.
                </p>
              </div>
            </aside>
          </div>
        </section>

        <section className="border-b border-[#e5e9e7] bg-[#faf9f5]">
          <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-8 sm:px-8 sm:py-10 lg:grid-cols-2 lg:gap-0 lg:px-[5.2%] lg:py-12">
            <ApproachFeature
              eyebrow="Structureel boven spectaculair"
              icon="chart"
            >
              <p>
                Veel beleggers worden aangetrokken door het hoogste rendement. Begrijpelijk. Maar in de praktijk blijkt vaak dat een hoog rendement slechts één kant van het verhaal is.
              </p>
              <p>
                Bij Double Digit Strategies kijken we niet alleen naar wat een strategie in het beste jaar kan opleveren. We kijken vooral naar de vraag of een strategie ook in verschillende marktomstandigheden uitvoerbaar blijft.
              </p>
              <p>
                Daarom richten wij ons op strategieën die zijn ontworpen om structureel dubbelcijferige rendementen te realiseren. Niet als een eenmalige uitschieter, maar als een doelstelling die jaar na jaar nagestreefd kan worden.
              </p>
              <blockquote className="border-l-2 border-[#5b9990] py-0.5 pl-3 font-serif text-sm italic leading-5 text-[#203a57]">
                Liever een realistische doelstelling structureel realiseren dan een spectaculaire belofte moeten waarmaken.
              </blockquote>
            </ApproachFeature>

            <div className="border-t border-[#dce5e1] pt-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <ApproachFeature
                eyebrow="Regels boven voorspellingen"
                icon="rules"
              >
                <p>
                  Succesvol beleggen hoeft niet afhankelijk te zijn van het voorspellen van de volgende beweging van de markt.
                </p>
                <p>
                  De richting van de beurs op korte termijn is vaak onzeker. Daarom zijn onze strategieën gebaseerd op vooraf vastgestelde regels in plaats van voorspellingen of onderbuikgevoel.
                </p>
                <p>
                  Door consequent dezelfde aanpak te volgen, ontstaat een proces dat herhaalbaar, controleerbaar en uitvoerbaar blijft. Niet emoties, maar discipline staat daarbij centraal.
                </p>
              </ApproachFeature>
            </div>
          </div>
        </section>

        <section className="bg-[#faf9f5]">
          <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-8 sm:px-8 sm:py-10 lg:grid-cols-2 lg:gap-0 lg:px-[5.2%] lg:py-12">
            <ApproachFeature
              eyebrow="Rendement en risico"
              icon="shield"
            >
              <p>
                Daarom kijken wij niet alleen naar mogelijke opbrengsten, maar ook naar de risico&apos;s die daarvoor worden genomen.
              </p>
              <p>
                Een strategie kan pas goed worden beoordeeld wanneer zowel de rendementen als de verliezen, schommelingen en praktische uitvoerbaarheid worden meegenomen.
              </p>
              <p>
                Wij vinden het belangrijk om daar transparant over te zijn. Niet omdat wij anders willen zijn dan andere aanbieders, maar omdat wij vinden dat beleggers recht hebben op een compleet beeld.
              </p>
            </ApproachFeature>

            <div className="border-t border-[#dce5e1] pt-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <ApproachFeature
                eyebrow="Ontwikkeld, toegepast en getest"
                icon="document"
              >
                <p>
                  Premie Collector is niet ontstaan als theoretisch idee of als reactie op een tijdelijke marktontwikkeling.
                </p>
                <p>
                  De strategie is gebaseerd op jarenlang gebruik, doorlopende ontwikkeling en uitgebreide historische analyses.
                </p>
                <p>
                  Historische resultaten vormen geen garantie voor de toekomst, maar ze helpen wel om inzicht te krijgen in de eigenschappen van een strategie onder verschillende marktomstandigheden.
                </p>
                <p>
                  De resultaten en verdere onderbouwing van Premie Collector worden momenteel voorbereid en zullen op een later moment worden gepubliceerd.
                </p>
              </ApproachFeature>
            </div>
          </div>
        </section>

        <section className="bg-[#faf9f5]">
          <div className="mx-auto max-w-[1440px] px-4 py-4 sm:px-8 sm:py-6 lg:px-[5.2%] lg:py-8">
            <div className="flex flex-col gap-5 rounded-md bg-[#e7efea] px-6 py-5 sm:px-8 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="font-serif text-2xl font-medium leading-tight text-[#102746] sm:text-[1.7rem]">
                  Interesse in Premie Collector?
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#52657a]">
                  Ontvang als eerste bericht wanneer de inschrijving voor de Premie Collector Signaaldienst AEX opent.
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
