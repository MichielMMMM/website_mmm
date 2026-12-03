import Link from "next/link";
import { MarketingFooter, MarketingHeader } from "@/components/marketing-shell";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  path: "/hoe-het-werkt",
  title: "Hoe het werkt | Premie Collector – Signaaldienst",
  description:
    "Lees hoe u een signaal ontvangt, beoordeelt en zelf uitvoert via uw eigen brokerrekening.",
});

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
              Een eenvoudige wekelijkse routine: de positie ontvangen, beoordelen en zelf uitvoeren via uw eigen beleggingsrekening.
            </p>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:px-[5.2%] lg:py-20">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
              <div>
                <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                  De uitvoering
                </p>
                <h2 className="max-w-2xl font-serif text-3xl font-medium leading-tight text-[#102746]">
                  Een duidelijke positie, gevolgd op uw eigen rekening
                </h2>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-[#52657a]">
                  Eén keer per week ontvangt u een e-mail waarin concreet staat weergegeven welke positie wij innemen. Deze positie is gebaseerd op onze{" "}
                  <Link href="/onze-aanpak" className="font-semibold text-[#24475a] underline decoration-[#91b2ac] underline-offset-4">
                    strategieën
                  </Link>
                  {" "}en kunt u eenvoudig volgen.
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-[#52657a]">
                  In het bericht staat precies aangegeven wat u moet doen om die positie in te nemen op uw eigen beleggingsrekening.
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-[#52657a]">
                  Heeft u een vraag of loopt u ergens tegenaan? Onze klantendienst staat voor u klaar en biedt niet alleen duidelijkheid, maar ook persoonlijke begeleiding wanneer dat nodig is.
                </p>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1" aria-label="Praktische kenmerken">
                {[
                  "1 keer per week een positie",
                  "Zelf beleggen via uw eigen bank of broker",
                  "Duidelijke handleidingen",
                  "SMS en e-mail bij de start van een positie",
                ].map((item) => (
                  <li key={item} className="rounded-lg border border-[#dce5e1] px-5 py-4 text-sm font-semibold text-[#203a57]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-[#edf4f2]">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-[5.2%] lg:py-16">
            <div>
              <h2 className="font-serif text-2xl font-medium text-[#102746]">
                Interesse in Premie Collector?
              </h2>
              <p className="mt-2 text-sm text-[#52657a]">
                Meld u aan voor de interesselijst van Premie Collector – Signaaldienst.
              </p>
            </div>
            <Link
              href="/aanmelden"
              className="inline-flex shrink-0 items-center justify-center rounded-md bg-[#5b9990] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4b877f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24475a]"
            >
              Plaats op interesselijst
            </Link>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
