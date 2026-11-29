import type { Metadata } from "next";
import Link from "next/link";
import { MarketingFooter, MarketingHeader } from "@/components/marketing-shell";

export const metadata: Metadata = {
  title: "Double Digit Strategies | Realistische dubbelcijferige rendementen",
  description:
    "Premie Collector – Signaaldienst: een systematische optiestrategie op de AEX met een realistische rendementsdoelstelling.",
  robots: { index: false, follow: false },
};

const figures = [
  { value: "AEX", label: "Opties op de AEX-index" },
  { value: "Circa € 9.000", label: "Indicatieve margin per set posities" },
  { value: "10% tot 14%", label: "Doelstelling gemiddeld rendement per jaar" },
];

export default function HomePage() {
  return (
    <div className="marketing-content min-h-screen bg-white text-[#172b48]">
      <MarketingHeader current="home" />

      <main>
        <section className="overflow-hidden bg-[#eaf1f3]">
          <div className="mx-auto grid max-w-[1440px] items-center px-5 sm:px-8 lg:min-h-[440px] lg:grid-cols-[1.05fr_0.95fr] lg:px-[5.2%]">
            <div className="relative z-10 py-14 sm:py-16 lg:py-20">
              <p className="mb-4 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                Premie Collector – Signaaldienst
              </p>
              <h1 className="max-w-[680px] font-serif text-[2.4rem] font-medium leading-[1.02] tracking-[-0.04em] text-[#102746] sm:text-5xl lg:text-[3.55rem]">
                Streven naar 10% tot 14% gemiddeld rendement per jaar.
              </h1>
              <p className="mt-5 max-w-[600px] text-[0.98rem] leading-7 text-[#344a64] sm:text-lg sm:leading-8">
                Een systematische optiestrategie op de AEX, ontwikkeld voor verschillende marktomstandigheden. U ontvangt de signalen per e-mail en SMS en voert de transacties zelf uit.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
                <Link
                  href="/premie-collector-signaaldienst"
                  className="inline-flex items-center justify-center rounded-md bg-[#5b9990] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4b877f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24475a]"
                >
                  Bekijk Premie Collector
                </Link>
                <Link
                  href="/aanmelden"
                  className="inline-flex items-center gap-2 border-b border-[#6d9993] pb-1 text-sm font-semibold text-[#203a57] transition hover:text-[#4b877f]"
                >
                  Aanmelden <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div aria-hidden="true" className="relative hidden h-[400px] lg:block">
              <div className="absolute inset-x-0 bottom-0 h-12 border-t border-[#d3dfe0] bg-[#f7f8f5]/70" />
              <div className="absolute bottom-12 right-[8%] h-28 w-28 rounded-full border border-[#b6c7c7] bg-[radial-gradient(circle_at_35%_30%,#ffffff,#d6e0df_70%)] shadow-[0_12px_30px_rgba(70,95,105,0.12)]" />
              <div className="absolute bottom-12 right-[23%] h-[300px] w-[190px] rounded-t-[100px] border border-[#9fb8bb] bg-[#d5e6e9]/45 shadow-[inset_0_0_0_10px_rgba(255,255,255,0.35)]" />
              <div className="absolute bottom-12 right-[27%] h-[250px] w-[145px] rounded-t-[78px] border border-[#8daeb2] bg-[#eaf3f3]/60" />
              <div className="absolute bottom-12 right-[5%] h-44 w-16 rounded-t-[40px] bg-[#d7d4cb]" />
              <div className="absolute bottom-12 right-[4%] h-40 w-12 rounded-t-[30px] bg-[#f1eee6]" />
              <div className="absolute bottom-12 right-0 h-10 w-24 bg-[#d9e1e1]" />
              <div className="absolute bottom-12 right-0 h-7 w-16 bg-[#e9eeee]" />
              <div className="absolute bottom-0 right-[12%] h-12 w-44 border-t border-[#d3dfe0] bg-[#f7f8f5]/55" />
            </div>
          </div>
        </section>

        <section aria-label="Kerngegevens" className="border-b border-[#e5e9e7] bg-white">
          <div className="mx-auto grid max-w-[1440px] divide-y divide-[#dfe7e4] px-5 py-2 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-[5.2%]">
            {figures.map((figure) => (
              <div key={figure.label} className="py-5 md:px-7 md:py-7 first:md:pl-0 last:md:pr-0">
                <p className="font-serif text-[2rem] leading-none text-[#5b9990]">{figure.value}</p>
                <p className="mt-2 text-xs font-semibold text-[#203a57]">{figure.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-[5.2%] lg:py-[4.5rem]">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.6fr] lg:gap-16">
              <div className="max-w-sm">
                <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                  Premie Collector
                </p>
                <h2 className="font-serif text-3xl font-medium leading-[1.08] tracking-[-0.025em] text-[#102746] sm:text-[2.55rem]">
                  Premie Collector – Signaaldienst
                </h2>
                <div className="mt-4 h-[2px] w-9 bg-[#5b9990]" />
                <p className="mt-4 text-sm leading-6 text-[#52657a]">
                  U ontvangt duidelijke signalen wanneer volgens de strategie een positie wordt geopend, aangepast of gesloten. U voert iedere transactie zelf uit via uw eigen broker en houdt daarmee altijd de regie.
                </p>
              </div>

              <div className="flex flex-col items-start justify-center gap-5">
                <div className="flex flex-wrap gap-x-7 gap-y-3">
                  <Link
                    href="/hoe-het-werkt"
                    className="text-sm font-semibold text-[#24475a] underline decoration-[#91b2ac] underline-offset-4 transition hover:text-[#4b877f]"
                  >
                    Ontdek hoe Premie Collector werkt
                  </Link>
                  <Link
                    href="/premie-collector-signaaldienst"
                    className="text-sm font-medium text-[#52657a] underline decoration-[#c5d5d1] underline-offset-4 transition hover:text-[#4b877f]"
                  >
                    Meer over Premie Collector
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#f7f8f5]">
          <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16 lg:px-[5.2%] lg:py-20">
            <div>
              <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                Onze aanpak
              </p>
              <h2 className="font-serif text-3xl font-medium leading-tight text-[#102746] sm:text-4xl">
                Genoeg is soms beter dan maximaal.
              </h2>
            </div>
            <div className="max-w-3xl space-y-4 text-sm leading-7 text-[#52657a]">
              <p>
                Bij Double Digit Strategies draait het niet om het hoogste rendement op papier. We streven liever naar een realistisch dubbelcijferig rendement met een beheerste verhouding tussen rendement en risico.
              </p>
              <blockquote className="border-l-2 border-[#5b9990] py-1 pl-5 font-serif text-xl font-medium leading-snug text-[#203a57]">
                Liever een realistische doelstelling overtreffen dan een spectaculaire belofte moeten waarmaken.
              </blockquote>
              <Link
                href="/onze-aanpak"
                className="inline-flex text-sm font-semibold text-[#24475a] underline decoration-[#91b2ac] underline-offset-4 hover:text-[#4b877f]"
              >
                Lees meer over onze aanpak
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-[#eaf1f3]">
          <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-[5.2%] lg:py-16">
            <div>
              <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                Onderbouwing
              </p>
              <h2 className="font-serif text-3xl font-medium leading-tight text-[#102746] sm:text-4xl">
                Meer dan 20 jaar backtesting
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#52657a]">
                Premie Collector is getest over verschillende historische marktperioden. We willen daarbij niet alleen het gemiddelde rendement laten zien, maar ook verliesjaren, drawdown, aannames en kosten.
              </p>
              <Link
                href="/resultaten"
                className="mt-6 inline-flex text-sm font-semibold text-[#24475a] underline decoration-[#91b2ac] underline-offset-4 hover:text-[#4b877f]"
              >
                Bekijk de resultaten
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-[#edf4f2]">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-[5.2%] lg:py-16">
            <div>
              <h2 className="font-serif text-3xl font-medium text-[#102746]">
                Interesse in Premie Collector?
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#52657a]">
                Voor de startfase laten we bewust slechts een beperkt aantal deelnemers toe. Meld u aan voor de interesselijst en ontvang als eerste bericht wanneer inschrijving mogelijk wordt.
              </p>
            </div>
            <Link
              href="/aanmelden"
              className="inline-flex shrink-0 items-center justify-center rounded-md bg-[#5b9990] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4b877f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24475a]"
            >
              Zet mij op de interesselijst
            </Link>
          </div>
        </section>
      </main>

      <MarketingFooter />
    </div>
  );
}
