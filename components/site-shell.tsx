import Link from "next/link";
import Image from "next/image";

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/premie-collector-signaaldienst", label: "Premie Collector" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ current }: { current?: string }) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo/logo1.0.png"
            alt="Double Digit Strategies"
            width={1536}
            height={1024}
            className="h-12 w-auto"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => {
            const active = current === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  active
                    ? "text-sm font-medium text-emerald-300"
                    : "text-sm text-slate-300 transition hover:text-white"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
        >
          Plan een gesprek
        </Link>
      </div>
    </header>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.26em] text-emerald-300">{eyebrow}</p>
      <h1 className="max-w-3xl text-4xl font-black tracking-tight text-white sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-300">{description}</p>
    </div>
  );
}

export function StatCard({
  value,
  label,
  detail,
}: {
  value: string;
  label: string;
  detail: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-[0_0_0_1px_rgba(148,163,184,0.08)]">
      <div className="text-2xl font-black text-white">{value}</div>
      <div className="mt-2 text-sm font-semibold text-emerald-300">{label}</div>
      <div className="mt-2 text-sm text-slate-400">{detail}</div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.5fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/logo/logo1.0.png"
              alt="Double Digit Strategies"
              width={1536}
              height={1024}
              className="h-14 w-auto"
            />
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-400">
            Transparant meeliften op een bewezen beleggingsaanpak voor particuliere beleggers die duurzame rendementen willen opbouwen.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">Navigatie</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">{item.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/algemene-voorwaarden" className="hover:text-white">Algemene voorwaarden</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li>hello@makemoremoney.nl</li>
            <li>+31 (0)20 555 0148</li>
            <li>Amsterdam, Nederland</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 text-sm text-slate-500 sm:px-6 lg:px-8">
          <span>© 2026 Double Digit Strategies</span>
          <span>Vastgoed, aandelen &amp; duurzame groei</span>
        </div>
      </div>
    </footer>
  );
}
