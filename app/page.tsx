import Link from "next/link";
import Image from "next/image";
import { PageHeader, SiteFooter, SiteHeader } from "@/components/site-shell";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <SiteHeader current="/" />
      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-28">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-300">
              Systematisch beleggen
            </p>
            <h1 className="max-w-4xl text-5xl font-black leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Beleggingssignalen met een vaste aanpak.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Double Digit Strategies ontwikkelt een systematische signaalstrategie op opties op de AEX.
              U ontvangt duidelijke signalen per e-mail en/of SMS en voert transacties zelf uit via uw eigen beleggingsrekening.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/premie-collector-signaaldienst"
                className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
              >
                Bekijk Premie Collector
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-white transition hover:border-slate-500"
              >
                Neem contact op
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl">
            <Image
              src="/logo/logo1.0.png"
              alt="Double Digit Strategies"
              width={1536}
              height={1024}
              className="h-auto w-full rounded-2xl"
              priority
            />
          </div>
        </section>

        <section className="border-y border-slate-800 bg-slate-950/70">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:grid-cols-3 sm:px-6 lg:px-8">
            {[
              ["AEX", "Marktbasis", "De huidige strategie richt zich op opties op de AEX."],
              ["€9.000", "Indicatief kapitaal", "Een indicatief bedrag voor deelname; geen vast bedrag garandeert een uitkomst."],
              ["12–15%", "Beoogd jaarlijks rendement", "Dit is een doel/verwachting, nadrukkelijk geen garantie."],
            ].map(([value, label, detail]) => (
              <div key={label} className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
                <div className="text-2xl font-black text-white">{value}</div>
                <div className="mt-2 text-sm font-semibold text-emerald-300">{label}</div>
                <div className="mt-2 text-sm leading-6 text-slate-400">{detail}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <PageHeader
            eyebrow="Eerste product"
            title="Premie Collector – Signaaldienst"
            description="Ontvang systematische beleggingssignalen en bepaal zelf wanneer en hoe u de aangegeven transacties uitvoert."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              ["Signalen per e-mail en/of SMS", "Deelnemers ontvangen duidelijk geformuleerde transactiesignalen."],
              ["Zelf uitvoering", "U voert de signalen zelf uit via uw eigen beleggingsrekening."],
              ["Beheerst risico", "De aanpak is systematisch en kent vaste risicorandvoorwaarden."],
            ].map(([title, text]) => (
              <article key={title} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
                <h2 className="text-xl font-bold text-white">{title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-300">{text}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
