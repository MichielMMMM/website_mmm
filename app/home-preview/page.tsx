import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MarketingFooter, MarketingHeader } from "@/components/marketing-shell";

export const metadata: Metadata = {
  title: "Double Digit Strategies | Realistische dubbelcijferige rendementen",
  description:
    "Premie Collector – Signaaldienst: een systematische optiestrategie op de AEX met een realistische rendementsdoelstelling.",
  robots: { index: false, follow: false },
};

const features = [
  {
    icon: (
      <svg aria-hidden="true" viewBox="0 0 40 40" fill="none" className="h-9 w-9 shrink-0">
        <rect x="7" y="9" width="26" height="24" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M13 6v6M27 6v6M7 16h26M13 22h5M13 27h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
    label: "Eén positie per week",
  },
  {
    icon: (
      <svg aria-hidden="true" viewBox="0 0 40 40" fill="none" className="h-9 w-9 shrink-0">
        <path d="m5 15 15-8 15 8H5ZM8 17v13M16 17v13M24 17v13M32 17v13M5 32h30M3 35h34" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    label: "Zelf beleggen via uw eigen bank of broker",
  },
  {
    icon: (
      <svg aria-hidden="true" viewBox="0 0 40 40" fill="none" className="h-9 w-9 shrink-0">
        <path d="M9 7h17a4 4 0 0 1 4 4v20H13a4 4 0 0 1-4-4V7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M9 27a4 4 0 0 1 4-4h17M15 13h9M15 17h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M30 11h2a3 3 0 0 1 3 3v17H13" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
    label: "Duidelijke handleidingen",
  },
  {
    icon: (
      <svg aria-hidden="true" viewBox="0 0 40 40" fill="none" className="h-9 w-9 shrink-0">
        <rect x="10" y="4" width="20" height="32" rx="3" stroke="currentColor" strokeWidth="1.6" />
        <path d="M15 12h10a3 3 0 0 1 0 6h-4l-4 3v-3h-2a3 3 0 0 1 0-6ZM17 30h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    label: "SMS en e-mail bij de start van een positie",
  },
];

export default function HomePage() {
  return (
    <div className="marketing-content min-h-screen bg-[#faf9f5] text-[#18231e]">
      <MarketingHeader
        current="home"
        homeHref="/home-preview"
        signupLabel="Interesselijst"
        signupVariant="outline"
        tagline="Systematische beleggingsdoelen"
        compact
      />

      <main className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[5.2%]">
        <section>
          <div className="grid items-center gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
            <div className="flex flex-col justify-center px-6 py-8 sm:px-9 sm:py-5 lg:px-6">
              <h1 className="max-w-[620px] font-serif text-[2.4rem] font-medium leading-[1.02] tracking-[-0.04em] text-[#16221c] sm:text-5xl lg:text-[2.55rem]">
                Realistisch dubbelcijferig rendement.
              </h1>
              <p className="mt-4 max-w-[600px] text-sm leading-6 text-[#3d4841] sm:text-base sm:leading-7">
                Met een systematische optiestrategie op de AEX streven we naar gemiddeld 10% tot 14% rendement per jaar, met aandacht voor een beheerste verhouding tussen rendement en risico.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  href="/aanmelden"
                  className="inline-flex items-center justify-center rounded-md bg-[#28604d] px-5 py-3 text-sm font-semibold !text-white transition hover:bg-[#204d3e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24475a]"
                >
                  Zet mij op de interesselijst
                </Link>
                <Link
                  href="/hoe-het-werkt"
                  className="inline-flex items-center gap-2 border-b border-[#9d9a8b] pb-1 text-sm font-medium text-[#27352e] transition hover:text-[#28604d]"
                >
                  Hoe het werkt <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="relative mx-auto aspect-[1.84] w-full max-w-[400px] overflow-hidden rounded-xl">
              <Image
                src="/afbeeldingen/bur.png"
                alt="Een persoon schrijft in een notitieboek naast een laptop"
                fill
                sizes="(min-width: 1024px) 400px, 100vw"
                priority
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section className="grid gap-4 pt-6 pb-3 md:grid-cols-[minmax(0,33fr)_minmax(0,37fr)_minmax(0,30fr)]">
          <article className="px-2 py-3 md:py-0 md:pl-0 md:pr-4">
            <p className="mb-2 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[#61766b]">
              Onze aanpak
            </p>
            <h2 className="font-serif text-[1.55rem] font-medium leading-[1.08] tracking-[-0.025em] text-[#17231d]">
              Genoeg is soms beter dan maximaal.
            </h2>
            <p className="mt-2 text-[0.82rem] leading-[1.45] text-[#48534c]">
              We richten ons niet op het hoogste rendement, maar op een realistische doelstelling met een beheerste verhouding tussen rendement en risico.
            </p>
            <blockquote className="mt-2 border-l-2 border-[#879a89] py-0.5 pl-3 font-serif text-[0.92rem] italic leading-5 text-[#26362d]">
              Liever een realistische doelstelling overtreffen dan een spectaculaire belofte waarmaken.
            </blockquote>
            <Link
              href="/onze-aanpak"
              className="mt-2 inline-flex text-[0.82rem] font-semibold text-[#284b3c] underline decoration-[#9aaa9a] underline-offset-4 transition hover:text-[#28604d]"
            >
              Lees meer over onze aanpak <span aria-hidden="true" className="ml-1">→</span>
            </Link>
          </article>

          <article className="px-2 py-3 md:px-4 md:py-0">
            <p className="mb-2 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-[#61766b]">
              De signaaldienst
            </p>
            <h2 className="font-serif text-[1.55rem] font-medium leading-[1.08] tracking-[-0.025em] text-[#17231d]">
              Premie Collector – Signaaldienst
            </h2>
            <p className="mt-2 text-[0.82rem] leading-[1.45] text-[#48534c]">
              U ontvangt een signaal wanneer de strategie een positie opent, aanpast of sluit. U voert transacties zelf uit via uw eigen broker en houdt de regie.
            </p>
            <div className="mt-3 flex flex-col items-start gap-2">
              <Link
                href="/hoe-het-werkt"
                className="text-[0.82rem] font-semibold text-[#284b3c] underline decoration-[#9aaa9a] underline-offset-4 transition hover:text-[#28604d]"
              >
                Ontdek hoe Premie Collector werkt <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/premie-collector-signaaldienst"
                className="text-[0.82rem] font-medium text-[#59645d] underline decoration-[#c5c6bb] underline-offset-4 transition hover:text-[#28604d]"
              >
                Meer over Premie Collector <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>

          <aside className="px-4 py-4 sm:px-5">
            <ul className="grid gap-2">
              {features.map((feature) => (
                <li key={feature.label} className="flex items-center gap-3 text-[0.82rem] leading-[1.35] text-[#222d26]">
                  {feature.icon}
                  <span>{feature.label}</span>
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <section className="pb-3">
          <header className="flex flex-col gap-4 rounded-md bg-[#e7efea] px-6 py-4 sm:px-8 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-serif text-2xl font-medium leading-tight text-[#1b2b22] sm:text-[1.7rem]">
                Interesse in Premie Collector?
              </h2>
              <p className="mt-2 max-w-2xl text-[0.82rem] leading-5 text-[#3f5045]">
                Voor de startfase laten we bewust slechts een beperkt aantal deelnemers toe. Meld u aan voor de interesselijst en ontvang als eerste bericht wanneer inschrijving mogelijk wordt.
              </p>
            </div>
            <Link
              href="/aanmelden"
              className="inline-flex shrink-0 items-center justify-center rounded-md bg-[#28604d] px-5 py-3 text-sm font-semibold !text-white transition hover:bg-[#204d3e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24475a]"
            >
              Zet mij op de interesselijst
            </Link>
          </header>
        </section>
      </main>

      <MarketingFooter
        compact
        disclaimer="Beleggen brengt risico's met zich mee. U kunt uw inleg verliezen. Rendementen zijn niet gegarandeerd."
      />
    </div>
  );
}
