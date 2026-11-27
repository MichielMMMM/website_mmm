import type { Metadata } from "next";
import Link from "next/link";
import { MarketingFooter, MarketingHeader } from "@/components/marketing-shell";

export const metadata: Metadata = {
  title: "Hoe het werkt | Premie Collector – Signaaldienst",
  description:
    "Lees hoe u een signaal ontvangt, beoordeelt en zelf uitvoert via uw eigen brokerrekening.",
};

const steps = [
  {
    title: "Beleggingsrekening",
    description:
      "U heeft een rekening bij een broker waarmee u opties op de AEX kunt verhandelen. Uw rekening moet geschikt zijn voor de optiehandel die u wilt uitvoeren.",
  },
  {
    title: "Signaal ontvangen",
    description:
      "Wanneer volgens de strategie een positie moet worden geopend, aangepast of gesloten, ontvangt u een signaal per e-mail en SMS.",
  },
  {
    title: "Duidelijke orderinformatie",
    description:
      "Het signaal bevat informatie over de voorgestelde actie en de order, zodat u deze bij uw broker kunt beoordelen en invoeren.",
  },
  {
    title: "Zelf uitvoeren",
    description:
      "U controleert het signaal en voert de transactie zelf uit via uw eigen broker. U beslist zelf of en hoe u het signaal opvolgt.",
  },
  {
    title: "Positie volgen",
    description:
      "U houdt uw positie zelf in de gaten. Als volgens de strategie actie nodig is, ontvangt u daarvoor opnieuw een signaal.",
  },
  {
    title: "Sluiten",
    description:
      "Wanneer de strategie aangeeft dat de positie wordt gesloten, ontvangt u een sluitingssignaal en voert u die transactie zelf uit.",
  },
];

export default function HoeHetWerktPage() {
  return (
    <div className="marketing-content min-h-screen bg-white text-[#172b48]">
      <MarketingHeader current="how-it-works" />
      <main>
        <section className="bg-[#eaf1f3]">
          <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-[5.2%] lg:py-20">
            <p className="mb-4 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
              Hoe het werkt
            </p>
            <h1 className="max-w-3xl font-serif text-[2.8rem] font-medium leading-[1.02] tracking-[-0.04em] text-[#102746] sm:text-6xl">
              Hoe werkt Premie Collector?
            </h1>
            <p className="mt-5 max-w-3xl text-[0.98rem] leading-7 text-[#344a64] sm:text-lg sm:leading-8">
              Van signaal naar transactie in een paar duidelijke stappen. U houdt altijd zelf de controle over uw beleggingsrekening.
            </p>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:px-[5.2%] lg:py-20">
            <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {steps.map((step, index) => (
                <li key={step.title} className="rounded-lg border border-[#dce5e1] bg-white p-5 sm:p-6">
                  <p className="font-serif text-3xl leading-none text-[#5b9990]">0{index + 1}</p>
                  <h2 className="mt-5 font-serif text-xl font-medium text-[#102746]">{step.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-[#52657a]">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-[#f7f8f5]">
          <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-[5.2%] lg:py-20">
            <div>
              <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                Illustratief voorbeeld
              </p>
              <h2 className="font-serif text-3xl font-medium leading-tight text-[#102746]">
                Zo kan een signaal eruitzien
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#52657a]">
                Dit is een voorbeeld van de soorten informatie die een signaal kan bevatten. Het is geen echt handelssignaal; de definitieve indeling kan hiervan afwijken.
              </p>
            </div>
            <article className="rounded-lg border border-[#dce5e1] bg-white p-5 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#718095]">
                Premie Collector – Signaaldienst
              </p>
              <dl className="mt-5 divide-y divide-[#e5e9e7] text-sm">
                <div className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
                  <dt className="font-medium text-[#344a64]">Onderliggende waarde</dt>
                  <dd className="text-[#52657a]">AEX</dd>
                </div>
                <div className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
                  <dt className="font-medium text-[#344a64]">Voorgestelde actie</dt>
                  <dd className="text-[#52657a]">Een positie openen, aanpassen of sluiten</dd>
                </div>
                <div className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
                  <dt className="font-medium text-[#344a64]">Orderinformatie</dt>
                  <dd className="text-[#52657a]">De details die nodig zijn om de voorgestelde order te beoordelen</dd>
                </div>
                <div className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-4">
                  <dt className="font-medium text-[#344a64]">Uitvoering</dt>
                  <dd className="text-[#52657a]">Door uzelf via uw eigen broker</dd>
                </div>
              </dl>
            </article>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-[5.2%] lg:py-20">
            <article>
              <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                Wat heeft u nodig?
              </p>
              <h2 className="font-serif text-3xl font-medium text-[#102746]">
                Praktisch voorbereid
              </h2>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-[#52657a]">
                <li>Een brokerrekening waarop u opties op de AEX kunt verhandelen.</li>
                <li>Toegang tot de broker om orders zelf te beoordelen en uit te voeren.</li>
                <li>Voldoende beschikbare margin. Voor één set posities is indicatief circa € 9.000 nodig; uw broker bepaalt de actuele eis.</li>
                <li>Toegang tot het e-mailadres en telefoonnummer waarop u signalen ontvangt.</li>
              </ul>
            </article>
            <article className="rounded-lg bg-[#eaf1f3] p-6 sm:p-8">
              <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                Tijdsbesteding
              </p>
              <h2 className="font-serif text-2xl font-medium text-[#102746]">
                Geen vaste tijdsduur
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#52657a]">
                De benodigde tijd kan per signaal en per broker verschillen. Er is geen onderbouwde vaste tijdsinschatting beschikbaar. U bent zelf verantwoordelijk voor het beoordelen en uitvoeren van iedere transactie.
              </p>
            </article>
          </div>
        </section>

        <section className="bg-[#edf4f2]">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-[5.2%] lg:py-16">
            <div>
              <h2 className="font-serif text-2xl font-medium text-[#102746]">
                Meer over Premie Collector?
              </h2>
              <p className="mt-2 text-sm text-[#52657a]">
                Lees over het product en meld u aan voor de interesselijst.
              </p>
            </div>
            <Link
              href="/premie-collector-signaaldienst"
              className="inline-flex shrink-0 items-center justify-center rounded-md bg-[#5b9990] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4b877f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24475a]"
            >
              Bekijk Premie Collector
            </Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
