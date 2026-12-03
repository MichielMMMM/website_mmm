import Link from "next/link";
import { MarketingFooter, MarketingHeader } from "@/components/marketing-shell";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  path: "/premie-collector-signaaldienst",
  title: "Premie Collector – Signaaldienst | Double Digit Strategies",
  description: "Ontdek Premie Collector – Signaaldienst: systematische signalen voor AEX-opties met een doelstelling van gemiddeld 12% tot 16% rendement per jaar.",
});

const productFacts = [
  { value: "AEX", label: "Opties op de AEX-index" },
  { value: "Circa € 9.000", label: "Indicatieve margin per set posities" },
  { value: "12% tot 16%", label: "Doelstelling gemiddeld per jaar" },
];

const advantages = [
  { title: "Realistisch rendement", description: "Een aantrekkelijke doelstelling met bewust beperkt risico. Niet afhankelijk van één richting van de markt." },
  { title: "Maximaal flexibel", description: "Geen in- of uitstapkosten. U bepaalt zelf wanneer u stopt; er zijn geen extra stopkosten." },
  { title: "Eenvoudig te volgen", description: "We doen het analyse- en denkwerk. U ontvangt een duidelijke positie en voert deze zelf uit." },
  { title: "Wekelijkse cashflow", description: "Een vaste wekelijkse routine die mogelijk past bij passief inkomen of een aanvullend pensioen." },
  { title: "Vermogensbelasting", description: "Een deel van het belegde vermogen kan binnen box 3 worden belast. Het genoemde fictieve rendement van 1,44% is geen garantie en kan wijzigen." },
];

export default function PremieCollectorSignaaldienstPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Premie Collector – Signaaldienst",
    description:
      "Systematische signaaldienst voor opties op de AEX. De gebruiker voert transacties zelf uit via de eigen beleggingsrekening.",
    provider: {
      "@type": "Organization",
      name: "Double Digit Strategies",
      url: "https://doubledigitstrategies.com",
    },
    areaServed: "NL",
  };

  return (
    <div className="marketing-content min-h-screen bg-white text-[#172b48]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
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
                Streven naar 12% tot 16% gemiddeld rendement per jaar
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
                  Premie Collector – Signaaldienst is een systematische optiestrategie op de AEX. De strategie is ontwikkeld met het doel een haalbaar, herhaalbaar resultaat te bereiken op een gestructureerde manier.
                </p>
                <p>
                  Het gaat niet om het najagen van een maximaal resultaat, maar om een haalbare balans tussen rendement en beperkt risico. De Signaaldienst laat u weten wanneer volgens de strategie actie nodig is; u beoordeelt en voert iedere transactie zelf uit.
                </p>
              </div>
              <Link
                href="/onze-aanpak"
                className="mt-5 inline-flex text-sm font-semibold text-[#24475a] underline decoration-[#91b2ac] underline-offset-4 hover:text-[#4b877f]"
              >
                Meer over onze aanpak <span aria-hidden="true" className="ml-1">→</span>
              </Link>
            </article>
            <article className="border-t border-[#dce5e1] pt-10 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                Onze aanpak
              </p>
              <h2 className="font-serif text-3xl font-medium leading-tight text-[#102746]">
                Wat maakt onze aanpak anders?
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-7 text-[#52657a]">
                <p>
                  We onderscheiden ons van strategieën die met hoge rendementen van 20% of meer schermen. In de praktijk worden zulke resultaten niet structureel waargemaakt en blijven de daarmee verbonden risico&apos;s vaak onderbelicht.
                </p>
                <p>
                  Premie Collector is gebaseerd op meer dan 20 jaar backtesting. U hoeft zelf geen beleggingskenner te zijn; wij hebben het denkwerk van strategie en uitvoering grotendeels voor u gedaan.
                </p>
              </div>
              <Link
                href="/onze-aanpak"
                className="mt-5 inline-flex text-sm font-semibold text-[#24475a] underline decoration-[#91b2ac] underline-offset-4 hover:text-[#4b877f]"
              >
                Ontdek hoe we keuzes maken <span aria-hidden="true" className="ml-1">→</span>
              </Link>
            </article>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-[5.2%] lg:py-20">
            <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
              Wat maakt het interessant?
            </p>
            <h2 className="max-w-3xl font-serif text-3xl font-medium leading-tight text-[#102746]">
              Beleggen met duidelijkheid, controle en realistische ambities
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[#52657a]">
              Premie Collector brengt een gestructureerd optieproces samen met de regie op uw eigen beleggingsrekening. U weet wat er wordt voorgesteld, waarom de positie interessant is en kunt iedere transactie zelf beoordelen.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              {advantages.map((advantage) => (
                <article key={advantage.title} className="rounded-lg border border-[#dce5e1] p-5">
                  <h3 className="font-serif text-xl font-medium text-[#172b48]">{advantage.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#5a6b80]">{advantage.description}</p>
                </article>
              ))}
            </div>
            <p className="mt-5 text-xs leading-5 text-[#52657a]">
              Rendementen en belastingregels zijn niet gegarandeerd en kunnen wijzigen. Opties brengen wezenlijke risico&apos;s met zich mee.
            </p>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-[5.2%] lg:py-20">
            <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
              Hoe het werkt
            </p>
            <h2 className="font-serif text-3xl font-medium leading-tight text-[#102746]">
              Een wekelijkse positie, volledig onder eigen controle
            </h2>
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              <article className="rounded-lg border border-[#dce5e1] p-5">
                <h3 className="font-serif text-xl font-medium text-[#172b48]">Eén keer per week</h3>
                <p className="mt-2 text-sm leading-6 text-[#5a6b80]">
                  U ontvangt per e-mail een concrete optiepositie op de AEX. Indien een positie wordt aangepast of gesloten, ontvangt u ook daarna een duidelijke actie.
                </p>
              </article>
              <article className="rounded-lg border border-[#dce5e1] p-5">
                <h3 className="font-serif text-xl font-medium text-[#172b48]">U voert zelf uit</h3>
                <p className="mt-2 text-sm leading-6 text-[#5a6b80]">
                  U neemt de aangegeven positie over op uw eigen bank- of brokerrekening. Bij een ondersteunende broker kan de order zelfs al klaarliggen om te bevestigen.
                </p>
              </article>
              <article className="rounded-lg border border-[#dce5e1] p-5">
                <h3 className="font-serif text-xl font-medium text-[#172b48]">Duidelijk en begeleid</h3>
                <p className="mt-2 text-sm leading-6 text-[#5a6b80]">
                  Heldere handleidingen, e-mail- en SMS-meldingen en persoonlijke klantondersteuning helpen u bij het volgen van de strategie.
                </p>
              </article>
            </div>
            <p className="mt-5 text-sm leading-6 text-[#52657a]">
              U heeft een brokerrekening nodig waarmee u opties op de AEX kunt verhandelen.
            </p>
          </div>
        </section>

        <section className="bg-[#f7f8f5]">
          <div className="mx-auto grid max-w-[1440px] gap-5 px-5 py-12 sm:px-8 md:grid-cols-2 lg:px-[5.2%] lg:py-16">
            <article className="rounded-lg border border-[#dce5e1] bg-white p-6 sm:p-8">
              <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                Voor wie is het interessant?
              </p>
              <h2 className="font-serif text-2xl font-medium text-[#102746]">
                Voor wie past Premie Collector?
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#52657a]">
                Voor deelnemers die zelfstandig willen beleggen, opties willen gebruiken als onderdeel van hun vermogen en de risico&apos;s begrijpen en kunnen dragen.
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-6 text-[#52657a]">
                <li>Realistisch rendement met bewuste risicobeheersing</li>
                <li>Flexibel stoppen zonder in- of uitstapkosten</li>
                <li>Eenvoudig te volgen met duidelijke begeleiding</li>
                <li>Wekelijkse cashflow als basis voor passief inkomen of pensioen</li>
                <li>Vermogensbelasting volgens het geldende fiscale regime</li>
              </ul>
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
                Voor de startfase laten we bewust slechts een beperkt aantal deelnemers toe. Meld u aan voor de interesselijst om als eerste te horen wanneer plaats vrijkomt.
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
