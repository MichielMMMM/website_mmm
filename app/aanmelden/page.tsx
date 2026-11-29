import type { Metadata } from "next";
import { MarketingFooter, MarketingHeader } from "@/components/marketing-shell";
import { WaitlistForm } from "@/components/waitlist-form";

export const metadata: Metadata = {
  title: "Aanmelden | Interesselijst Premie Collector – Signaaldienst",
  description: "Meld u aan voor de interesselijst van Premie Collector – Signaaldienst en ontvang bericht zodra de signaaldienst beschikbaar is.",
};

export default function AanmeldenPage() {
  return (
    <div className="marketing-content min-h-screen bg-white text-[#172b48]">
      <MarketingHeader current="signup" />
      <main>
        <section className="bg-[#eaf1f3]">
          <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-[5.2%] lg:py-20">
            <p className="mb-4 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">Aanmelden</p>
            <h1 className="max-w-3xl font-serif text-[2.8rem] font-medium leading-[1.02] tracking-[-0.04em] text-[#102746] sm:text-6xl">
              Interesse in Premie Collector – Signaaldienst?
            </h1>
            <p className="mt-5 max-w-2xl text-[0.98rem] leading-7 text-[#344a64] sm:text-lg sm:leading-8">
              Voor de startfase laten we bewust slechts een beperkt aantal deelnemers toe. Meld u aan voor de interesselijst en ontvang bericht zodra inschrijving mogelijk wordt.
            </p>
          </div>
        </section>
        <section className="bg-white">
          <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-16">
            <div>
              <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">Interesselijst</p>
              <h2 className="font-serif text-2xl font-medium text-[#102746]">Blijf op de hoogte</h2>
              <p className="mt-4 text-sm leading-7 text-[#52657a]">
                Met uw antwoorden krijgen we inzicht in de interesse in de Signaaldienst. Uw aanmelding is vrijblijvend en geen verzoek om een beleggingsrekening te openen.
              </p>
              <p className="mt-4 text-sm leading-7 text-[#52657a]">
                We laten een beperkt aantal deelnemers toe. Aanmelden voor de interesselijst garandeert geen plaats. Als er meer aanmeldingen zijn dan beschikbare plaatsen, worden plaatsen toegewezen op volgorde van binnenkomst.
              </p>
              <p className="mt-4 text-sm leading-7 text-[#52657a]">
                De rendementsdoelstelling is geen garantie. Beleggen in opties brengt wezenlijke risico&apos;s met zich mee.
              </p>
            </div>
            <WaitlistForm />
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
