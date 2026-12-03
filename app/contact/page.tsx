import Link from "next/link";
import { MarketingFooter, MarketingHeader } from "@/components/marketing-shell";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  path: "/contact",
  title: "Contact | Double Digit Strategies",
  description: "Neem contact op met Double Digit Strategies voor vragen over Premie Collector – Signaaldienst.",
});

export default function ContactPage() {
  return (
    <div className="marketing-content min-h-screen bg-white text-[#172b48]">
      <MarketingHeader current="contact" />
      <main>
        <section className="bg-[#eaf1f3]">
          <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-[5.2%] lg:py-20">
            <p className="mb-4 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
              Contact
            </p>
            <h1 className="max-w-[720px] font-serif text-[2.8rem] font-medium leading-[1.02] tracking-[-0.04em] text-[#102746] sm:text-6xl">
              Plan een vrijblijvende kennismaking.
            </h1>
            <p className="mt-5 max-w-[680px] text-[0.98rem] leading-7 text-[#344a64] sm:text-lg sm:leading-8">
              Wij luisteren eerst naar uw situatie en geven uitleg over Premie Collector – Signaaldienst,
              zonder een persoonlijke beleggingsaanbeveling te geven.
            </p>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 lg:px-[5.2%] lg:py-20">
            <div>
              <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                We helpen u graag verder
              </p>
              <h2 className="font-serif text-3xl font-medium leading-tight text-[#102746]">
                Neem contact op
              </h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-[#52657a]">
                Heeft u een vraag over de Signaaldienst of wilt u kennismaken? Stuur ons een bericht of neem rechtstreeks contact op.
              </p>
              <div className="mt-7 space-y-4 rounded-lg border border-[#dce5e1] bg-[#f7f8f5] p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#718095]">E-mail</p>
                  <a
                    href="mailto:hello@makemoremoney.nl"
                    className="mt-1 inline-block text-sm font-medium text-[#24475a] underline decoration-[#91b2ac] underline-offset-4 hover:text-[#4b877f]"
                  >
                    hello@makemoremoney.nl
                  </a>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#718095]">Telefoon</p>
                  <a
                    href="tel:+31205550148"
                    className="mt-1 inline-block text-sm font-medium text-[#24475a] hover:text-[#4b877f]"
                  >
                    +31 (0)20 555 0148
                  </a>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#718095]">Locatie</p>
                  <p className="mt-1 text-sm text-[#52657a]">Amsterdam, Nederland</p>
                </div>
              </div>
            </div>

            <form className="rounded-lg border border-[#dce5e1] bg-white p-5 sm:p-7">
              <h2 className="font-serif text-2xl font-medium text-[#102746]">Stuur ons een bericht</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-[#344a64]">Naam</label>
                  <input
                    id="contact-name"
                    autoComplete="name"
                    className="w-full rounded-md border border-[#cbd5d1] bg-white px-4 py-3 text-sm text-[#172b48] outline-none placeholder:text-[#8995a2] focus-visible:ring-2 focus-visible:ring-[#5b9990]"
                    placeholder="Uw naam"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-[#344a64]">E-mail</label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    className="w-full rounded-md border border-[#cbd5d1] bg-white px-4 py-3 text-sm text-[#172b48] outline-none placeholder:text-[#8995a2] focus-visible:ring-2 focus-visible:ring-[#5b9990]"
                    placeholder="naam@voorbeeld.nl"
                  />
                </div>
              </div>
              <div className="mt-5">
                <label htmlFor="contact-phone" className="mb-2 block text-sm font-medium text-[#344a64]">Telefoonnummer (optioneel)</label>
                <input
                  id="contact-phone"
                  type="tel"
                  autoComplete="tel"
                  className="w-full rounded-md border border-[#cbd5d1] bg-white px-4 py-3 text-sm text-[#172b48] outline-none placeholder:text-[#8995a2] focus-visible:ring-2 focus-visible:ring-[#5b9990]"
                  placeholder="06 12345678"
                />
              </div>
              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-[#344a64]">Vraag of toelichting</label>
                <textarea
                  id="contact-message"
                  className="min-h-32 w-full rounded-md border border-[#cbd5d1] bg-white px-4 py-3 text-sm text-[#172b48] outline-none placeholder:text-[#8995a2] focus-visible:ring-2 focus-visible:ring-[#5b9990]"
                  placeholder="Vertel kort wat je wilt bespreken..."
                />
              </div>
              <label htmlFor="contact-privacy" className="mt-5 flex items-start gap-3 text-sm leading-6 text-[#52657a]">
                <input
                  id="contact-privacy"
                  type="checkbox"
                  className="mt-1 h-4 w-4 shrink-0 accent-[#5b9990] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24475a]"
                />
                <span>Ik ga akkoord met de privacyverklaring.</span>
              </label>
              <p className="mt-2 text-xs leading-5 text-[#718095]">
                <Link href="/privacyverklaring" className="underline decoration-[#91b2ac] underline-offset-4 hover:text-[#4b877f]">
                  Lees de privacyverklaring.
                </Link>
              </p>
              <button
                type="submit"
                className="mt-6 inline-flex items-center justify-center rounded-md bg-[#5b9990] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4b877f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24475a]"
              >
                Verstuur bericht
              </button>
            </form>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
