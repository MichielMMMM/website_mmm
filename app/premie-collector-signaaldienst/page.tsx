import type { Metadata } from "next";
import Link from "next/link";
import { MarketingFooter, MarketingHeader } from "@/components/marketing-shell";

export const metadata: Metadata = {
  title: "Premie Collector – Signaaldienst | Double Digit Strategies",
  description:
    "Ontdek Premie Collector – Signaaldienst: systematische signalen voor AEX-opties met een doelstelling van gemiddeld 10% tot 14% rendement per jaar.",
};

const productFacts = [
  { value: "AEX", label: "Opties op de AEX-index" },
  { value: "Circa € 9.000", label: "Indicatieve margin per set posities" },
  { value: "10% tot 14%", label: "Doelstelling gemiddeld per jaar" },
];

export default function PremieCollectorSignaaldienstPage() {
  return (
    <div className="marketing-content min-h-screen bg-white text-[#172b48]">
      <MarketingHeader current="product" />

      <main>
        <section className="overflow-hidden bg-[#eaf1f3]">
          <div className="mx-auto grid max-w-[1440px] items-center px-5 sm:px-8 lg:min-h-[440px] lg:grid-cols-[1.05fr_0.95fr] lg:px-[5.2%]">
            <div className="relative z-10 py-14 sm:py-16 lg:py-20">
              <p className="mb-4 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                Premie Collector
              </p>
              <h1 className="max-w-[680px] font-serif text-[2.4rem] font-medium leading-[1.02] tracking-[-0.04em] text-[#102746] sm:text-5xl lg:text-[3.55rem]">
                Premie Collector – Signaaldienst
              </h1>
              <h2 className="mt-4 max-w-[680px] font-serif text-3xl font-medium leading-[1.06] tracking-[-0.03em] text-[#203a57] sm:text-4xl lg:text-[2.8rem]">
                Streven naar 10% tot 14% gemiddeld rendement per jaar
              </h2>
              <p className="mt-5 max-w-[620px] font-serif text-xl leading-7 text-[#203a57] sm:text-2xl sm:leading-8">
                Een systematische signaaldienst voor opties op de AEX.
              </p>
              <p className="mt-4 max-w-[600px] text-sm leading-7 text-[#52657a] sm:text-base">
                U ontvangt per e-mail en SMS welke actie wordt voorgesteld. U voert de transactie zelf uit bij uw eigen broker.
              </p>
              <Link
                href="/aanmelden"
                className="mt-7 inline-flex items-center justify-center rounded-md bg-[#5b9990] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4b877f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24475a]"
              >
                Zet mij op de interesselijst
              </Link>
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
            {productFacts.map((fact) => (
              <div key={fact.label} className="py-5 md:px-7 md:py-7 first:md:pl-0 last:md:pr-0">
                <p className="font-serif text-[2rem] leading-none text-[#5b9990]">{fact.value}</p>
                <p className="mt-2 text-xs font-semibold text-[#203a57]">{fact.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#f7f8f5]">
          <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:gap-0 lg:px-[5.2%] lg:py-20">
            <article className="lg:pr-12">
              <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                Het product
              </p>
              <h2 className="font-serif text-3xl font-medium leading-tight text-[#102746]">
                Wat is Premie Collector?
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-7 text-[#52657a]">
                <p>
                  Premie Collector – Signaaldienst is een systematische optiestrategie op de AEX. De strategie werkt met optieposities en streeft naar inkomsten uit ontvangen premie. Marktbewegingen kunnen ertoe leiden dat een positie met verlies wordt gesloten.
                </p>
                <p>
                  De Signaaldienst laat u weten wanneer volgens de strategie actie nodig is. De dienst voert geen transacties uit en beheert uw beleggingsrekening niet.
                </p>
              </div>
              <Link
                href="/hoe-het-werkt"
                className="mt-5 inline-flex text-sm font-semibold text-[#24475a] underline decoration-[#91b2ac] underline-offset-4 hover:text-[#4b877f]"
              >
                Bekijk hoe het werkt <span aria-hidden="true" className="ml-1">→</span>
              </Link>
            </article>
            <article className="border-t border-[#dce5e1] pt-10 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                Rendementsdoelstelling
              </p>
              <h2 className="font-serif text-3xl font-medium leading-tight text-[#102746]">
                Een doelstelling, geen garantie
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-7 text-[#52657a]">
                <p>
                  Voor Premie Collector is de doelstelling een gemiddeld rendement van 10% tot 14% per jaar. Het werkelijke resultaat kan hiervan afwijken en ook negatief zijn.
                </p>
                <p>
                  Beleggen in opties brengt wezenlijke risico&apos;s met zich mee. De doelstelling is geen toezegging of garantie en resultaten uit het verleden bieden geen garantie voor de toekomst.
                </p>
              </div>
              <Link
                href="/onze-aanpak"
                className="mt-5 inline-flex text-sm font-semibold text-[#24475a] underline decoration-[#91b2ac] underline-offset-4 hover:text-[#4b877f]"
              >
                Lees over onze aanpak <span aria-hidden="true" className="ml-1">→</span>
              </Link>
            </article>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-[5.2%] lg:py-20">
            <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
              In de praktijk
            </p>
            <h2 className="font-serif text-3xl font-medium leading-tight text-[#102746]">
              Zelf de regie over uw rekening
            </h2>
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              <article className="rounded-lg border border-[#dce5e1] p-5">
                <h3 className="font-serif text-xl font-medium text-[#172b48]">Signalen per e-mail en SMS</h3>
                <p className="mt-2 text-sm leading-6 text-[#5a6b80]">
                  U ontvangt een bericht wanneer volgens de strategie een positie wordt geopend, aangepast of gesloten.
                </p>
              </article>
              <article className="rounded-lg border border-[#dce5e1] p-5">
                <h3 className="font-serif text-xl font-medium text-[#172b48]">U voert zelf uit</h3>
                <p className="mt-2 text-sm leading-6 text-[#5a6b80]">
                  U beoordeelt het signaal en handelt zelf via uw eigen broker. Double Digit Strategies voert geen orders voor u uit.
                </p>
              </article>
              <article className="rounded-lg border border-[#dce5e1] p-5">
                <h3 className="font-serif text-xl font-medium text-[#172b48]">Indicatieve margin</h3>
                <p className="mt-2 text-sm leading-6 text-[#5a6b80]">
                  Voor één set posities is indicatief circa € 9.000 aan margin nodig. De broker bepaalt de uiteindelijke margin.
                </p>
              </article>
            </div>
            <p className="mt-5 text-sm leading-6 text-[#52657a]">
              U heeft een brokerrekening nodig waarmee u opties op de AEX kunt verhandelen. Bekijk de praktische stappen op{" "}
              <Link href="/hoe-het-werkt" className="font-semibold text-[#24475a] underline decoration-[#91b2ac] underline-offset-4">
                Hoe het werkt
              </Link>.
            </p>
          </div>
        </section>

        <section className="bg-[#f7f8f5]">
          <div className="mx-auto grid max-w-[1440px] gap-5 px-5 py-12 sm:px-8 md:grid-cols-2 lg:px-[5.2%] lg:py-16">
            <article className="rounded-lg border border-[#dce5e1] bg-white p-6 sm:p-8">
              <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                Voor wie?
              </p>
              <h2 className="font-serif text-2xl font-medium text-[#102746]">
                Voor wie is de Signaaldienst bedoeld?
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#52657a]">
                Voor mensen die zelf beslissingen willen blijven nemen, opties op de AEX kunnen verhandelen en de risico&apos;s van optieposities begrijpen en kunnen dragen.
              </p>
            </article>
            <article className="rounded-lg border border-[#dce5e1] bg-white p-6 sm:p-8">
              <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                Abonnement
              </p>
              <h2 className="font-serif text-2xl font-medium text-[#102746]">
                Wat kost de Signaaldienst?
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#52657a]">
                De abonnementsprijs wordt binnenkort bekendgemaakt. Wie op de interesselijst staat, hoort dat als eerste.
              </p>
            </article>
          </div>
        </section>

        <section className="bg-[#edf4f2]">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-[5.2%] lg:py-16">
            <div>
              <h2 className="font-serif text-2xl font-medium text-[#102746]">
                Interesse in Premie Collector – Signaaldienst?
              </h2>
              <p className="mt-2 text-sm text-[#52657a]">
                Meld u aan voor de interesselijst en ontvang bericht zodra de dienst beschikbaar is.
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
