import Link from "next/link";
import { MarketingFooter, MarketingHeader } from "@/components/marketing-shell";
import { createPageMetadata } from "@/lib/seo";

export const metadata = {
  ...createPageMetadata({
    path: "/resultaten",
    title: "Resultaten | Premie Collector – Signaaldienst",
    description: "Bekijk de rendementen, verliesperiodes, kosten en aannames die voor Premie Collector worden gepubliceerd.",
  }),
  robots: { index: false, follow: true },
};

const metrics = [
  {
    title: "Gemiddeld jaarlijks rendement",
    detail: "Wordt gepubliceerd na controle van de berekeningen.",
  },
  {
    title: "Rendement per kalenderjaar",
    detail: "Wordt gepubliceerd na controle van de berekeningen.",
  },
  {
    title: "Beste jaar",
    detail: "Wordt gepubliceerd na controle van de berekeningen.",
  },
  {
    title: "Slechtste jaar",
    detail: "Wordt gepubliceerd na controle van de berekeningen.",
  },
  {
    title: "Maximale drawdown",
    detail: "Wordt gepubliceerd na controle van de berekeningen.",
  },
  {
    title: "Historische testperiode",
    detail: "Periode en gebruikte gegevens worden toegelicht.",
  },
  {
    title: "Transactiekosten",
    detail: "Kosten en hun verwerking worden toegelicht.",
  },
  {
    title: "Gebruikte aannames",
    detail: "De relevante berekeningsaannames worden vermeld.",
  },
];

export default function ResultatenPage() {
  return (
    <div className="marketing-content min-h-screen bg-white text-[#172b48]">
      <MarketingHeader current="results" />
      <main>
        <section className="bg-[#eaf1f3]">
          <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-[5.2%] lg:py-20">
            <p className="mb-4 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">Onderbouwing</p>
            <h1 className="max-w-3xl font-serif text-[2.8rem] font-medium leading-[1.02] tracking-[-0.04em] text-[#102746] sm:text-6xl">
              Resultaten
            </h1>
            <p className="mt-5 max-w-3xl text-[0.98rem] leading-7 text-[#344a64] sm:text-lg sm:leading-8">
              Rendement krijgt pas betekenis als ook risico, verliesperiodes, kosten en aannames zichtbaar zijn. Daarom willen we de resultaten van Premie Collector zo volledig mogelijk laten zien.
            </p>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-[5.2%] lg:py-16">
            <div className="rounded-lg border border-[#dce5e1] bg-[#f7f8f5] p-5 sm:p-7">
              <p className="text-sm leading-6 text-[#52657a]">
                Er worden op dit moment geen numerieke resultaten getoond. Premie Collector is getest over meer dan 20 jaar. De historische periode, rekenmethode en onderliggende gegevens worden toegelicht wanneer de cijfers zijn gecontroleerd.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {metrics.map((metric, index) => (
                <article key={metric.title} className="rounded-lg border border-[#dce5e1] p-5">
                  <p className="font-serif text-3xl leading-none text-[#5b9990]">0{index + 1}</p>
                  <h2 className="mt-4 font-serif text-xl font-medium text-[#102746]">{metric.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-[#52657a]">{metric.detail}</p>
                </article>
              ))}
            </div>

            <p className="mt-8 border-l-2 border-[#5b9990] py-1 pl-5 text-sm font-medium leading-6 text-[#203a57]">
              Resultaten uit het verleden bieden geen garantie voor de toekomst. Beleggen in opties brengt wezenlijke risico&apos;s met zich mee.
            </p>
          </div>
        </section>

        <section className="bg-[#edf4f2]">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-[5.2%] lg:py-16">
            <div>
              <h2 className="font-serif text-2xl font-medium text-[#102746]">Interesse in Premie Collector?</h2>
              <p className="mt-2 text-sm text-[#52657a]">Meld u aan voor de interesselijst van Premie Collector – Signaaldienst.</p>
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
