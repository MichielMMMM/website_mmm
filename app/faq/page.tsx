import { FaqList } from "@/components/faq-list";
import { MarketingFooter, MarketingHeader } from "@/components/marketing-shell";
import { createPageMetadata } from "@/lib/seo";
import { frequentlyAskedQuestions } from "@/lib/marketing-content";

export const metadata = createPageMetadata({
  path: "/faq",
  title: "Veelgestelde vragen | Premie Collector – Signaaldienst",
  description: "Antwoorden op vragen over opties, signalen, risico's, kapitaal en de rendementsdoelstelling van Premie Collector – Signaaldienst.",
});

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: frequentlyAskedQuestions.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="marketing-content min-h-screen bg-white text-[#172b48]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <MarketingHeader current="faq" />
      <main>
        <section className="bg-[#eaf1f3]">
          <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-[5.2%] lg:py-20">
            <p className="mb-4 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">FAQ</p>
            <h1 className="max-w-3xl font-serif text-[2.8rem] font-medium leading-[1.02] tracking-[-0.04em] text-[#102746] sm:text-6xl">
              Veelgestelde vragen
            </h1>
            <p className="mt-5 max-w-2xl text-[0.98rem] leading-7 text-[#344a64] sm:text-lg sm:leading-8">
              Meer informatie over Premie Collector – Signaaldienst, de signalen en de risico&apos;s van opties.
            </p>
          </div>
        </section>
        <section className="bg-white">
          <div className="mx-auto max-w-[1000px] px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
            <FaqList />
            <p className="mt-8 text-xs leading-5 text-[#718095]">
              Informatie op deze pagina is algemeen en geen persoonlijk beleggingsadvies. Opties brengen wezenlijke risico&apos;s met zich mee.
            </p>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
