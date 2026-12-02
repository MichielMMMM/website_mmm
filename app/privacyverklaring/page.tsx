import type { Metadata } from "next";
import { MarketingFooter, MarketingHeader } from "@/components/marketing-shell";

export const metadata: Metadata = {
  title: "Privacyverklaring | Double Digit Strategies",
  description: "Informatie over persoonsgegevens die worden verwerkt voor de interesselijst van Premie Collector – Signaaldienst.",
  robots: { index: false, follow: false },
};

export default function PrivacyverklaringPage() {
  return (
    <div className="marketing-content min-h-screen bg-white text-[#172b48]">
      <MarketingHeader current="privacy" />
      <main>
        <section className="bg-[#eaf1f3]">
          <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-[5.2%] lg:py-20">
            <p className="mb-4 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">Privacy</p>
            <h1 className="max-w-3xl font-serif text-[2.8rem] font-medium leading-[1.02] tracking-[-0.04em] text-[#102746] sm:text-6xl">
              Privacyverklaring
            </h1>
          </div>
        </section>
        <section className="bg-white">
          <div className="mx-auto max-w-[900px] px-5 py-12 sm:px-8 sm:py-16">
            <aside className="rounded-lg border border-[#d9c99a] bg-[#fbf7e9] p-5 text-sm leading-6 text-[#5d5135]">
              Deze verklaring is een concept. De bewaartermijn, juridische bedrijfsgegevens en details over de gegevensverwerking moeten vóór definitieve publicatie worden gecontroleerd en aangevuld.
            </aside>

            <div className="mt-8 space-y-8 text-sm leading-7 text-[#52657a]">
              <section>
                <h2 className="font-serif text-xl font-medium text-[#102746]">Wie verwerkt uw gegevens?</h2>
                <p className="mt-2">
                  Double Digit Strategies verwerkt gegevens die u invult voor de interesselijst van Premie Collector – Signaaldienst.
                  U kunt vragen stellen of uw toestemming intrekken via{" "}
                  <a className="underline decoration-[#91b2ac] underline-offset-4" href="mailto:info@doubledigitstrategies.nl">
                    info@doubledigitstrategies.nl
                  </a>.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl font-medium text-[#102746]">Welke gegevens verwerken we?</h2>
                <p className="mt-2">
                  Bij een aanmelding verwerken we uw naam, e-mailadres, antwoorden over ervaring met opties, de aangegeven investeringscategorie,
                  het gekozen doel, uw toestemming en het tijdstip waarop u die toestemming gaf.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl font-medium text-[#102746]">Waarvoor gebruiken we deze gegevens?</h2>
                <p className="mt-2">
                  We gebruiken de gegevens om uw aanmelding te beheren en u, met uw toestemming, per e-mail te informeren over de beschikbaarheid
                  van Premie Collector – Signaaldienst. De gegevens worden opgeslagen in de bestaande Cloudflare D1-database die voor deze website is ingericht.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl font-medium text-[#102746]">Toestemming intrekken en uw rechten</h2>
                <p className="mt-2">
                  U kunt uw toestemming op ieder moment intrekken via het e-mailadres hierboven. U kunt ook verzoeken om inzage, correctie of verwijdering
                  van uw gegevens. U heeft daarnaast het recht een klacht in te dienen bij de Autoriteit Persoonsgegevens.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl font-medium text-[#102746]">Bewaartermijn en technische verwerking</h2>
                <p className="mt-2">
                  De bewaartermijn en de volledige informatie over de technische verwerkers en eventuele doorgifte van gegevens worden vóór definitieve publicatie vastgesteld.
                </p>
              </section>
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
