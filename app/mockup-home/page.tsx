import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Homepage mock-up | Double Digit Strategies",
  robots: { index: false, follow: false },
};

function BrandLockup() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span aria-hidden="true" className="relative block h-12 w-12 shrink-0 overflow-hidden">
        <Image
          src="/logo/logo1.0.png"
          alt=""
          width={1536}
          height={1024}
          priority
          className="absolute -left-[2.56rem] -top-1 h-[5.25rem] w-[7.875rem] max-w-none"
        />
      </span>
      <span className="flex flex-col text-[0.86rem] font-bold leading-[1.05] tracking-[0.015em] text-[#122746]">
        <span>DOUBLE DIGIT</span>
        <span className="mt-0.5 tracking-[0.11em] text-[#5b9990]">STRATEGIES</span>
      </span>
    </span>
  );
}

const highlights = [
  {
    title: "Signalen per e-mail en/of SMS",
    description: "Deelnemers ontvangen duidelijk geformuleerde transactiesignalen.",
  },
  {
    title: "Zelf uitvoering",
    description: "U voert de signalen zelf uit via uw eigen beleggingsrekening.",
  },
  {
    title: "Beheerst risico",
    description: "De aanpak is systematisch en kent vaste risicorandvoorwaarden.",
  },
];

const figures = [
  {
    value: "AEX",
    label: "Marktbasis",
    detail: "De huidige strategie richt zich op opties op de AEX.",
  },
  {
    value: "€9.000",
    label: "Indicatief kapitaal",
    detail: "Een indicatief bedrag voor deelname; geen vast bedrag garandeert een uitkomst.",
  },
  {
    value: "12–15%",
    label: "Beoogd jaarlijks rendement",
    detail: "Dit is een doel/verwachting, nadrukkelijk geen garantie.",
  },
];

export default function HomeMockupPage() {
  return (
    <div className="min-h-screen bg-white text-[#172b48]">
      <header className="border-b border-[#e6e9e7] bg-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-5 px-5 py-3 sm:px-8 lg:px-[5.2%]">
          <Link href="/" aria-label="Double Digit Strategies – home" className="shrink-0">
            <span className="flex flex-col items-start">
              <BrandLockup />
              <span className="ml-[3.1rem] mt-0.5 text-[0.62rem] tracking-[0.015em] text-[#718095]">
                Stabiel bouwen aan vermogen
              </span>
            </span>
          </Link>
          <nav aria-label="Hoofdnavigatie" className="hidden items-center gap-7 md:flex">
            <Link href="/" className="text-xs font-medium text-[#283c58] transition hover:text-[#5b9990]">Home</Link>
            <Link href="/premie-collector-signaaldienst" className="text-xs font-medium text-[#283c58] transition hover:text-[#5b9990]">Premie Collector</Link>
            <Link href="/contact" className="text-xs font-medium text-[#283c58] transition hover:text-[#5b9990]">Contact</Link>
          </nav>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center rounded-md border border-[#243a58] px-4 py-2 text-xs font-semibold text-[#243a58] transition hover:bg-[#f1f5f4] sm:px-6 sm:py-2.5"
          >
            Plan een gesprek
          </Link>
        </div>
      </header>

      <main>
        <section className="overflow-hidden bg-[#eaf1f3]">
          <div className="mx-auto grid max-w-[1440px] items-center px-5 sm:px-8 lg:min-h-[440px] lg:grid-cols-[1.05fr_0.95fr] lg:px-[5.2%]">
            <div className="relative z-10 py-14 sm:py-16 lg:py-20">
              <p className="mb-4 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                Systematisch beleggen
              </p>
              <h1 className="max-w-[660px] font-serif text-[2.8rem] font-medium leading-[1.02] tracking-[-0.04em] text-[#102746] sm:text-6xl lg:text-[4.1rem]">
                Beleggingssignalen met een vaste aanpak.
              </h1>
              <p className="mt-5 max-w-[600px] text-[0.98rem] leading-7 text-[#344a64] sm:text-lg sm:leading-8">
                Double Digit Strategies ontwikkelt een systematische signaalstrategie op opties op de AEX.
                U ontvangt duidelijke signalen per e-mail en/of SMS en voert transacties zelf uit via uw eigen beleggingsrekening.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
                <Link
                  href="/premie-collector-signaaldienst"
                  style={{ color: "#ffffff" }}
                  className="inline-flex items-center justify-center rounded-md bg-[#5b9990] px-6 py-3 text-sm font-semibold transition hover:bg-[#4b877f]"
                >
                  Bekijk Premie Collector
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border-b border-[#6d9993] pb-1 text-sm font-semibold text-[#203a57] transition hover:text-[#4b877f]"
                >
                  Neem contact op
                  <span aria-hidden="true">→</span>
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

        <section aria-label="Kerncijfers" className="border-b border-[#e5e9e7] bg-white">
          <div className="mx-auto grid max-w-[1440px] divide-y divide-[#dfe7e4] px-5 py-2 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-[5.2%]">
            {figures.map((figure) => (
              <div key={figure.label} className="py-5 md:px-7 md:py-7 first:md:pl-0 last:md:pr-0">
                <p className="font-serif text-[2rem] leading-none text-[#5b9990]">{figure.value}</p>
                <p className="mt-2 text-xs font-semibold text-[#203a57]">{figure.label}</p>
                <p className="mt-1.5 max-w-sm text-xs leading-5 text-[#64748a]">{figure.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-[5.2%] lg:py-[4.5rem]">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.6fr] lg:gap-16">
              <div className="max-w-sm">
                <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                  Eerste product
                </p>
                <h2 className="font-serif text-3xl font-medium leading-[1.08] tracking-[-0.025em] text-[#102746] sm:text-[2.55rem]">
                  Premie Collector – Signaaldienst
                </h2>
                <div className="mt-4 h-[2px] w-9 bg-[#5b9990]" />
                <p className="mt-4 text-sm leading-6 text-[#52657a]">
                  Ontvang systematische beleggingssignalen en bepaal zelf wanneer en hoe u de aangegeven transacties uitvoert.
                </p>
              </div>

              <div className="grid gap-7 sm:grid-cols-3 sm:gap-5">
                {highlights.map((highlight, index) => (
                  <article key={highlight.title} className="pt-1">
                    <div className="flex items-center gap-4">
                      <p className="font-serif text-[2.15rem] leading-none text-[#5b9990]">0{index + 1}</p>
                      <div className="h-px flex-1 bg-[#cbdad7]" />
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-medium leading-tight text-[#172b48]">
                      {highlight.title}
                    </h3>
                    <p className="mt-2 text-sm leading-5 text-[#5a6b80]">{highlight.description}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-11 flex flex-col gap-5 rounded-lg bg-[#edf4f2] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <p className="font-serif text-2xl font-medium text-[#172b48]">
                Premie Collector – Signaaldienst
              </p>
              <div className="flex flex-wrap items-center gap-5">
                <Link
                  href="/premie-collector-signaaldienst"
                  className="text-sm font-semibold text-[#24475a] underline decoration-[#91b2ac] underline-offset-4 transition hover:text-[#4b877f]"
                >
                  Bekijk Premie Collector
                </Link>
                <Link
                  href="/contact"
                  style={{ color: "#ffffff" }}
                  className="inline-flex items-center justify-center rounded-md bg-[#5b9990] px-6 py-3 text-sm font-semibold transition hover:bg-[#4b877f]"
                >
                  Neem contact op
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e5e9e7] bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 py-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-[5.2%]">
          <div className="flex items-center gap-4">
            <BrandLockup />
            <p className="hidden max-w-sm border-l border-[#d5dfdc] pl-5 text-[0.68rem] leading-5 text-[#718095] lg:block">
              Transparant meeliften op een bewezen beleggingsaanpak voor beleggers die duurzame rendementen willen opbouwen.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#6b7b90]">
            <Link href="/" className="transition hover:text-[#172b48]">Home</Link>
            <Link href="/premie-collector-signaaldienst" className="transition hover:text-[#172b48]">Premie Collector</Link>
            <Link href="/contact" className="transition hover:text-[#172b48]">Contact</Link>
            <span className="text-[0.68rem] text-[#8894a3]">© 2026 Double Digit Strategies</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
