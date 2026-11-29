import Image from "next/image";
import Link from "next/link";

type MarketingPage =
  | "home"
  | "product"
  | "approach"
  | "how-it-works"
  | "results"
  | "about"
  | "faq"
  | "signup"
  | "contact"
  | "privacy";

const navItems: { href: string; label: string; page: MarketingPage }[] = [
  { href: "/premie-collector-signaaldienst", label: "Premie Collector", page: "product" },
  { href: "/onze-aanpak", label: "Onze aanpak", page: "approach" },
  { href: "/hoe-het-werkt", label: "Hoe het werkt", page: "how-it-works" },
  { href: "/resultaten", label: "Resultaten", page: "results" },
  { href: "/over-ons", label: "Over ons", page: "about" },
  { href: "/faq", label: "FAQ", page: "faq" },
];

function BrandLockup() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span aria-hidden="true" className="relative block h-12 w-12 shrink-0 overflow-hidden">
        <Image
          src="/logo/logo1.0.png"
          alt=""
          width={1536}
          height={1024}
          priority
          className="absolute -left-[2.56rem] -top-1 h-[5.25rem] w-[7.875rem] max-w-none"
        />
      </span>
      <span className="flex flex-col text-[0.86rem] font-bold leading-[1.05] tracking-[0.015em] text-[#122746]">
        <span>DOUBLE DIGIT</span>
        <span className="mt-0.5 tracking-[0.11em] text-[#5b9990]">STRATEGIES</span>
      </span>
    </span>
  );
}

function NavigationLinks({ current, mobile = false }: { current: MarketingPage; mobile?: boolean }) {
  return (
    <nav
      aria-label={mobile ? "Mobiele navigatie" : "Hoofdnavigatie"}
      className={mobile ? "grid gap-1" : "hidden items-center gap-4 lg:flex xl:gap-5"}
    >
      {navItems.map((item) => {
        const active = item.page === current;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`${mobile ? "rounded-md px-3 py-2.5" : ""} text-sm font-medium transition hover:text-[#5b9990] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24475a] ${
              active ? "text-[#5b9990]" : "text-[#283c58]"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
      {mobile && (
        <Link
          href="/aanmelden"
          aria-current={current === "signup" ? "page" : undefined}
          className={`rounded-md px-3 py-2.5 text-sm font-semibold transition hover:text-[#4b877f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24475a] ${
            current === "signup" ? "text-[#5b9990]" : "text-[#283c58]"
          }`}
        >
          Aanmelden
        </Link>
      )}
    </nav>
  );
}

export function MarketingHeader({ current }: { current: MarketingPage }) {
  return (
    <header className="border-b border-[#e6e9e7] bg-white">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-1 px-3 py-3 sm:gap-5 sm:px-8 lg:px-[5.2%]">
        <Link href="/" aria-label="Double Digit Strategies – home" className="shrink-0">
          <span className="flex flex-col items-start">
            <BrandLockup />
            <span className="ml-[3.1rem] mt-0.5 hidden text-[0.62rem] tracking-[0.015em] text-[#718095] sm:block">
              Systematische beleggingssignalen
            </span>
          </span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-3">
          <NavigationLinks current={current} />
          <Link
            href="/aanmelden"
            aria-current={current === "signup" ? "page" : undefined}
            className="inline-flex shrink-0 items-center justify-center rounded-md bg-[#5b9990] px-2.5 py-2 text-[0.68rem] font-semibold text-white transition hover:bg-[#4b877f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24475a] sm:px-5 sm:py-2.5 sm:text-xs"
          >
            Aanmelden
          </Link>
          <details className="relative lg:hidden">
            <summary
              aria-label="Menu openen"
              className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-md border border-[#d6e0dd] text-[#203a57] marker:content-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24475a] sm:h-10 sm:w-10"
            >
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-5 w-5">
                <path d="M3 5.5h14M3 10h14M3 14.5h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </summary>
            <div className="absolute right-0 top-full z-50 mt-2 w-56 rounded-lg border border-[#dce5e1] bg-white p-2 shadow-lg">
              <NavigationLinks current={current} mobile />
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

export function MarketingFooter() {
  return (
    <footer className="border-t border-[#e5e9e7] bg-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 py-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-[5.2%]">
        <div className="flex items-center gap-4">
          <BrandLockup />
          <p className="hidden max-w-sm border-l border-[#d5dfdc] pl-5 text-[0.68rem] leading-5 text-[#718095] lg:block">
            Premie Collector – Signaaldienst: signalen voor opties op de AEX, zelf uit te voeren op uw eigen rekening.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#6b7b90]">
          <Link href="/premie-collector-signaaldienst" className="transition hover:text-[#172b48]">Premie Collector</Link>
          <Link href="/onze-aanpak" className="transition hover:text-[#172b48]">Onze aanpak</Link>
          <Link href="/hoe-het-werkt" className="transition hover:text-[#172b48]">Hoe het werkt</Link>
          <Link href="/resultaten" className="transition hover:text-[#172b48]">Resultaten</Link>
          <Link href="/over-ons" className="transition hover:text-[#172b48]">Over ons</Link>
          <Link href="/faq" className="transition hover:text-[#172b48]">FAQ</Link>
          <Link href="/aanmelden" className="transition hover:text-[#172b48]">Aanmelden</Link>
          <Link href="/contact" className="transition hover:text-[#172b48]">Contact</Link>
          <Link href="/algemene-voorwaarden" className="transition hover:text-[#172b48]">Algemene voorwaarden</Link>
          <Link href="/privacyverklaring" className="transition hover:text-[#172b48]">Privacy</Link>
          <span className="text-[0.68rem] text-[#8894a3]">© 2026 Double Digit Strategies</span>
        </div>
      </div>
    </footer>
  );
}
