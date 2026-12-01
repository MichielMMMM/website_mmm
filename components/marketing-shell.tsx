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
  { href: "/premie-collector-signaaldienst", label: "Premie Collector 1", page: "product" },
  { href: "/home-preview", label: "Premie Collector 2", page: "home" },
  { href: "/onze-aanpak", label: "Onze aanpak", page: "approach" },
  { href: "/hoe-het-werkt", label: "Hoe het werkt", page: "how-it-works" },
  { href: "/resultaten", label: "Resultaten", page: "results" },
  { href: "/over-ons", label: "Over ons", page: "about" },
  { href: "/faq", label: "FAQ", page: "faq" },
];

function BrandLockup({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className={`relative block shrink-0 overflow-hidden ${compact ? "h-10 w-10" : "h-12 w-12"}`}
      >
        <Image
          src="/logo/logo1.0.png"
          alt=""
          width={1536}
          height={1024}
          priority
          className={`absolute -top-1 max-w-none ${compact ? "-left-[2.13rem] h-[4.375rem] w-[6.5625rem]" : "-left-[2.56rem] h-[5.25rem] w-[7.875rem]"}`}
        />
      </span>
      <span className={`flex flex-col font-bold leading-[1.05] tracking-[0.015em] text-[#122746] ${compact ? "text-[0.76rem]" : "text-[0.86rem]"}`}>
        <span>DOUBLE DIGIT</span>
        <span className="mt-0.5 tracking-[0.11em] text-[#5b9990]">STRATEGIES</span>
      </span>
    </span>
  );
}

function NavigationLinks({
  current,
  mobile = false,
  signupLabel = "Aanmelden",
}: {
  current: MarketingPage;
  mobile?: boolean;
  signupLabel?: string;
}) {
  const items = current === "home" || current === "approach" ||
    current === "about" || current === "signup"
    ? navItems
        .filter((item) => ["product", "approach", "about"].includes(item.page))
        .map((item) => item.page === "product" ? { ...item, label: "Premie Collector" } : item)
    : navItems;

  return (
    <nav
      aria-label={mobile ? "Mobiele navigatie" : "Hoofdnavigatie"}
      className={mobile ? "grid gap-1" : "hidden items-center gap-2 lg:flex xl:gap-5"}
    >
      {items.map((item) => {
        const active = item.page === current;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`${mobile ? "rounded-md px-3 py-2.5 text-sm" : "whitespace-nowrap text-xs xl:text-sm"} font-medium transition hover:text-[#5b9990] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24475a] ${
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
          {signupLabel}
        </Link>
      )}
    </nav>
  );
}

export function MarketingHeader({
  current,
  homeHref = "/",
  signupLabel = "Aanmelden",
  signupVariant = "solid",
  tagline = "Systematische beleggingssignalen",
  compact = false,
}: {
  current: MarketingPage;
  homeHref?: string;
  signupLabel?: string;
  signupVariant?: "solid" | "outline";
  tagline?: string;
  compact?: boolean;
}) {
  return (
    <header className="border-b border-[#e6e9e7] bg-white">
      <div className={`mx-auto flex max-w-[1440px] items-center justify-between gap-1 px-3 sm:gap-5 sm:px-8 lg:px-[5.2%] ${compact ? "py-1.5" : "py-3"}`}>
        <Link href={homeHref} aria-label="Double Digit Strategies – home" className="shrink-0">
          <span className="flex flex-col items-start">
            <BrandLockup compact={compact} />
            <span className={`mt-0.5 hidden tracking-[0.015em] text-[#718095] sm:block ${compact ? "ml-[2.6rem] text-[0.56rem]" : "ml-[3.1rem] text-[0.62rem]"}`}>
              {tagline}
            </span>
          </span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-3">
          <NavigationLinks current={current} signupLabel={signupLabel} />
          <Link
            href="/aanmelden"
            aria-current={current === "signup" ? "page" : undefined}
            className={`inline-flex shrink-0 items-center justify-center rounded-md py-2 font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#24475a] sm:px-5 sm:py-2.5 sm:text-xs ${
              current === "home" || current === "approach" || current === "about" ? "px-1 text-[0.54rem] sm:text-xs" : "px-2.5 text-[0.68rem]"
            } ${
              signupVariant === "outline"
                ? "border border-[#28604d] bg-transparent !text-[#28604d] hover:bg-[#edf2ed]"
                : "bg-[#5b9990] !text-white hover:bg-[#4b877f]"
            }`}
          >
            {current === "signup" ? (
              <>
                <span className="min-[360px]:hidden">Interesselijst</span>
                <span className="hidden min-[360px]:inline">{signupLabel}</span>
              </>
            ) : (
              signupLabel
            )}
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
              <NavigationLinks current={current} mobile signupLabel={signupLabel} />
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

export function MarketingFooter({
  disclaimer,
  compact = false,
  home = false,
}: {
  disclaimer?: string;
  compact?: boolean;
  home?: boolean;
}) {
  return (
    <footer className="border-t border-[#e5e9e7] bg-white">
      <div
        className={`mx-auto flex flex-col gap-5 md:flex-row md:items-center md:justify-between ${
          compact
            ? "max-w-[1440px] px-4 py-4 sm:px-8 lg:px-[5.2%]"
            : "max-w-[1440px] px-5 py-5 sm:px-8 lg:px-[5.2%]"
        }`}
      >
        <div className="flex items-center gap-4">
          {home ? (
            <div className="flex flex-col items-start">
              <BrandLockup compact={compact} />
              <span className="ml-[2.6rem] text-[0.56rem] tracking-[0.015em] text-[#718095]">
                Systematische beleggingsstrategieën
              </span>
            </div>
          ) : (
            <BrandLockup compact={compact} />
          )}
          {!compact && (
            <p className="hidden max-w-sm border-l border-[#d5dfdc] pl-5 text-[0.68rem] leading-5 text-[#718095] lg:block">
              Premie Collector – Signaaldienst: signalen voor opties op de AEX, zelf uit te voeren op uw eigen rekening.
            </p>
          )}
        </div>
        <div className={`flex flex-wrap items-center gap-y-2 text-[#6b7b90] ${compact ? "gap-x-4 text-[0.6rem]" : "gap-x-5 text-xs"}`}>
          {home ? (
            <>
              <Link href="/premie-collector-signaaldienst" className="transition hover:text-[#172b48]">Premie Collector</Link>
              <Link href="/onze-aanpak" className="transition hover:text-[#172b48]">Onze aanpak</Link>
              <Link href="/over-ons" className="transition hover:text-[#172b48]">Over ons</Link>
            </>
          ) : (
            <>
          <Link href="/premie-collector-signaaldienst" className="transition hover:text-[#172b48]">Premie Collector 1</Link>
          <Link href="/home-preview" className="transition hover:text-[#172b48]">Premie Collector 2</Link>
          <Link href="/onze-aanpak" className="transition hover:text-[#172b48]">Onze aanpak</Link>
          <Link href="/hoe-het-werkt" className="transition hover:text-[#172b48]">Hoe het werkt</Link>
          <Link href="/resultaten" className="transition hover:text-[#172b48]">Resultaten</Link>
          <Link href="/over-ons" className="transition hover:text-[#172b48]">Over ons</Link>
          <Link href="/faq" className="transition hover:text-[#172b48]">FAQ</Link>
          <Link href="/aanmelden" className="transition hover:text-[#172b48]">Aanmelden</Link>
          <Link href="/contact" className="transition hover:text-[#172b48]">Contact</Link>
          <Link href="/algemene-voorwaarden" className="transition hover:text-[#172b48]">Algemene voorwaarden</Link>
          <Link href="/privacyverklaring" className="transition hover:text-[#172b48]">Privacy</Link>
            </>
          )}
          <span className="text-[0.68rem] text-[#8894a3]">© 2026 Double Digit Strategies</span>
        </div>
      </div>
      {disclaimer && (
        <p className={`mx-auto max-w-[1440px] px-5 pb-3 text-center leading-5 text-[#718095] sm:px-8 lg:px-[5.2%] ${compact ? "text-[0.6rem]" : "text-[0.68rem]"}`}>
          {disclaimer}
        </p>
      )}
    </footer>
  );
}
