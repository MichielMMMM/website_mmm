import { MarketingFooter, MarketingHeader } from "@/components/marketing-shell";
import { WaitlistForm } from "@/components/waitlist-form";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  path: "/aanmelden",
  title: "Interesselijst | Premie Collector Signaaldienst AEX",
  description:
    "Meld u aan voor de interesselijst van de Premie Collector Signaaldienst AEX en ontvang als eerste bericht zodra de inschrijving opent.",
});

const benefits = [
  {
    icon: "bell",
    title: "Als eerste op de hoogte",
    description:
      "U ontvangt als eerste informatie zodra de inschrijving wordt geopend.",
  },
  {
    icon: "list",
    title: "Volgorde van binnenkomst",
    description:
      "Aanmeldingen worden verwerkt op volgorde van binnenkomst.",
  },
  {
    icon: "mail",
    title: "Vrijblijvend",
    description: "Uw aanmelding is geheel vrijblijvend en verplicht u tot niets.",
  },
  {
    icon: "lock",
    title: "Geen kosten",
    description: "Aanmelden voor de interesselijst is gratis.",
  },
] as const;

const steps = [
  {
    title: "U meldt zich aan",
    description:
      "Vul het formulier in en plaats uzelf op de interesselijst.",
  },
  {
    title: "U ontvangt bericht",
    description:
      "Zodra de inschrijving wordt geopend, ontvangt u als eerste een bericht.",
  },
  {
    title: "Meer informatie",
    description:
      "U ontvangt alle relevante informatie en praktische details.",
  },
  {
    title: "U beslist zelf",
    description:
      "Daarna kunt u op uw gemak beslissen of deelname bij u past.",
  },
] as const;

type BenefitIconName = (typeof benefits)[number]["icon"];

function BenefitIcon({ name }: { name: BenefitIconName }) {
  return (
    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#e7efea] text-[#168777]">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        {name === "bell" && (
          <>
            <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
            <path d="M10 21h4" />
          </>
        )}
        {name === "list" && (
          <>
            <path d="M9 6h12M9 12h12M9 18h12" />
            <circle cx="4" cy="6" r="1" />
            <circle cx="4" cy="12" r="1" />
            <circle cx="4" cy="18" r="1" />
          </>
        )}
        {name === "mail" && (
          <>
            <rect x="3" y="5" width="18" height="14" rx="1.5" />
            <path d="m3 7 9 7 9-7" />
          </>
        )}
        {name === "lock" && (
          <>
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 1 1 8 0v4" />
          </>
        )}
      </svg>
    </span>
  );
}

export default function AanmeldenPage() {
  return (
    <div className="marketing-content min-h-screen bg-[#faf9f5] text-[#172b48]">
      <MarketingHeader
        current="signup"
        signupLabel="Plaats op interesselijst"
        tagline="Systematische beleggingsstrategieën"
        compact
      />
      <main>
        <section className="bg-[#f4f3ef]">
          <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-8 sm:py-6 sm:pt-5 lg:py-7">
            <p className="mb-2 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[#0b7169]">
              Interesselijst
            </p>
            <h1 className="max-w-[900px] font-serif text-[2rem] font-medium leading-[1.05] tracking-[-0.04em] text-[#102746] sm:text-[2.4rem]">
              Premie Collector Signaaldienst AEX
            </h1>
            <p className="mt-3 max-w-[500px] text-sm leading-5 text-[#52657a]">
              De inschrijving voor de Premie Collector Signaaldienst AEX opent binnenkort. Meld u aan voor de interesselijst en ontvang als eerste bericht zodra inschrijving mogelijk wordt.
            </p>
            <span className="mt-4 block h-0.5 w-11 bg-[#0b8874] sm:mt-5" />
          </div>
        </section>

        <section className="bg-[#faf9f5]">
          <div className="mx-auto grid max-w-[1440px] gap-6 px-4 sm:grid-cols-[0.92fr_1fr] sm:gap-4 sm:pl-8 sm:pr-1 sm:!pt-6 sm:!pb-0">
            <div className="pt-1 sm:border-r sm:border-[#dce5e1] sm:pr-4 sm:pt-2.5">
              <p className="mb-2 text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-[#0b7169]">
                Waarom een interesselijst?
              </p>
              <p className="max-w-[340px] text-xs leading-5 text-[#52657a]">
                De belangstelling voor de Premie Collector Signaaldienst AEX is groot. Daarom werken wij met een interesselijst.
              </p>
              <div className="mt-5 space-y-4 sm:mt-6 sm:space-y-3.5">
                {benefits.map((benefit) => (
                  <article key={benefit.title} className="flex items-start gap-3">
                    <BenefitIcon name={benefit.icon} />
                    <div className="pt-1">
                      <h2 className="font-serif text-sm font-semibold text-[#102746] sm:text-base">
                        {benefit.title}
                      </h2>
                      <p className="mt-1 max-w-[235px] text-xs leading-[1.45] text-[#52657a]">
                        {benefit.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <WaitlistForm />
          </div>
        </section>

        <section className="bg-[#faf9f5]">
          <div className="mx-auto max-w-[1440px] px-4 sm:pl-6 sm:pr-1">
            <div className="rounded-md bg-[#e7efea] px-4 py-5 sm:px-6 sm:py-5.5">
              <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-[#0b7169]">
                Wat gebeurt er daarna?
              </p>
              <div className="grid gap-5 sm:grid-cols-4 sm:gap-3">
                {steps.map((step, index) => (
                  <article
                    key={step.title}
                    className="relative flex flex-col items-center text-center"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d2e8df] font-serif text-lg font-semibold text-[#168777]">
                      {index + 1}
                    </span>
                    <h2 className="mt-2 font-serif text-sm font-medium text-[#102746]">
                      {step.title}
                    </h2>
                    <p className="mt-1 max-w-[190px] text-xs leading-[1.45] text-[#52657a]">
                      {step.description}
                    </p>
                    {index < steps.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="absolute right-[-0.85rem] top-2 hidden text-lg leading-8 text-[#168777] sm:block"
                      >
                        →
                      </span>
                    )}
                  </article>
                ))}
              </div>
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
