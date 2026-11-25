import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, SiteFooter, SiteHeader } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Premie Collector – Signaaldienst | Double Digit Strategies",
  description: "Ontvang systematische beleggingssignalen op AEX-opties en voer transacties zelf uit.",
};

export default function PremieCollectorSignaaldienstPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <SiteHeader current="/premie-collector-signaaldienst" />
      <main className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <PageHeader
          eyebrow="Premie Collector"
          title="Signaaldienst"
          description="Systematische beleggingssignalen voor deelnemers die transacties zelf uitvoeren via hun eigen beleggingsrekening."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {[
            ["AEX", "Onderliggende markt", "De huidige strategie richt zich op opties op de AEX."],
            ["Circa €9.000", "Indicatief benodigd kapitaal", "Afhankelijk van uw uitvoering, instrumenten en persoonlijke situatie."],
            ["12–15%", "Beoogd rendement", "Beoogde jaarlijkse bandbreedte, nadrukkelijk geen garantie."],
          ].map(([value, label, detail]) => (
            <div key={label} className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
              <div className="text-2xl font-black text-white">{value}</div>
              <div className="mt-2 text-sm font-semibold text-emerald-300">{label}</div>
              <div className="mt-2 text-sm leading-6 text-slate-400">{detail}</div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8">
            <h2 className="text-2xl font-bold text-white">Hoe de signaaldienst werkt</h2>
            <ol className="mt-6 space-y-4 text-slate-300">
              <li><strong className="text-white">1. Systeem genereert een signaal.</strong> Het is gebaseerd op vaste, systematische uitgangspunten.</li>
              <li><strong className="text-white">2. U ontvangt het signaal.</strong> Communicatie gebeurt per e-mail en/of SMS.</li>
              <li><strong className="text-white">3. U voert zelf uit.</strong> U blijft verantwoordelijk voor de transactie op uw eigen beleggingsrekening.</li>
            </ol>
          </section>

          <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-8">
            <h2 className="text-2xl font-bold text-white">Belangrijk onderscheid</h2>
            <p className="mt-4 text-slate-300">
              Bij Premie Collector – Signaaldienst handelt Double Digit Strategies niet automatisch op uw rekening.
              Bij het later afzonderlijk aangeboden Premie Collector Plus – Volgsysteem kunnen signalen automatisch worden gevolgd.
            </p>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              De Signaaldienst en het Plus-volgsysteem zijn aparte producten. Hun timing, strikes, entrymomenten,
              exitmomenten, uitvoering en resultaten kunnen verschillen.
            </p>
          </section>
        </div>

        <aside className="mt-10 rounded-2xl border border-amber-400/30 bg-amber-400/5 p-6 text-sm leading-6 text-slate-300">
          <strong className="text-white">Risicowaarschuwing:</strong> opties brengen substantiële risico&apos;s met zich mee.
          Een beoogd rendement van 12–15% is geen garantie en historische of verwachte resultaten bieden geen zekerheid
          voor toekomstige resultaten. Beleggen kan leiden tot verlies van een deel of het volledige vermogen.
        </aside>

        <div className="mt-10 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
          >
            Bespreek de mogelijkheden
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
