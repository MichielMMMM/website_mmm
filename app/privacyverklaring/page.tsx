import type { Metadata } from "next";
import { ContactEmailButton } from "@/components/contact-email-button";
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
            <div className="space-y-8 text-sm leading-7 text-[#52657a]">
              <section>
                <h2 className="font-serif text-xl font-medium text-[#102746]">Wie verwerkt uw gegevens?</h2>
                <p className="mt-2">
                  Double Digit Strategies verwerkt gegevens die u invult voor de interesselijst van Premie Collector – Signaaldienst.
                  U kunt vragen stellen of uw toestemming intrekken via{" "}
                  <ContactEmailButton className="underline decoration-[#91b2ac] underline-offset-4">
                    info [at] doubledigitstrategies [dot] com
                  </ContactEmailButton>.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl font-medium text-[#102746]">Welke gegevens verwerken we?</h2>
                <p className="mt-2">Wanneer u zich aanmeldt voor de interesselijst kunnen wij de volgende gegevens verwerken:</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>voornaam</li>
                  <li>achternaam</li>
                  <li>e-mailadres</li>
                  <li>telefoonnummer (indien opgegeven)</li>
                </ul>
                <p className="mt-2">Daarnaast registreren wij de datum en het tijdstip van uw aanmelding.</p>
              </section>

              <section>
                <h2 className="font-serif text-xl font-medium text-[#102746]">Waarvoor gebruiken we deze gegevens?</h2>
                <p className="mt-2">Wij gebruiken deze gegevens uitsluitend om:</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  <li>uw aanmelding voor de interesselijst te verwerken;</li>
                  <li>u te informeren wanneer de inschrijving voor de Premie Collector Signaaldienst AEX opent;</li>
                  <li>contact met u op te nemen over uw aanmelding.</li>
                </ul>
                <p className="mt-2">Wij verkopen uw persoonsgegevens niet aan derden.</p>
              </section>

              <section>
                <h2 className="font-serif text-xl font-medium text-[#102746]">Uw rechten</h2>
                <p className="mt-2">
                  U kunt verzoeken om inzage, correctie of verwijdering van uw persoonsgegevens. Ook kunt u uw toestemming op ieder moment intrekken via{" "}
                  <ContactEmailButton className="underline decoration-[#91b2ac] underline-offset-4">
                    info [at] doubledigitstrategies [dot] com
                  </ContactEmailButton>.
                </p>
                <p className="mt-2">Daarnaast heeft u het recht een klacht in te dienen bij de Autoriteit Persoonsgegevens.</p>
              </section>

              <section>
                <h2 className="font-serif text-xl font-medium text-[#102746]">Hoe lang bewaren wij uw gegevens?</h2>
                <p className="mt-2">Uw gegevens worden niet langer bewaard dan noodzakelijk voor het beheren van de interesselijst en de communicatie hierover.</p>
              </section>

              <section>
                <h2 className="font-serif text-xl font-medium text-[#102746]">Beveiliging</h2>
                <p className="mt-2">
                  Wij nemen passende technische en organisatorische maatregelen om uw persoonsgegevens te beschermen tegen verlies, misbruik of onbevoegde toegang.
                </p>
              </section>

              <section>
                <h2 className="font-serif text-xl font-medium text-[#102746]">Wijzigingen</h2>
                <p className="mt-2">
                  Double Digit Strategies kan deze privacyverklaring aanpassen wanneer dat nodig is. Op deze pagina staat altijd de meest recente versie.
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
