import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { test } from "node:test";

const root = process.cwd();
const output = path.join(root, "out");
const page = (name) => readFile(path.join(output, name), "utf8");
const stylesheet = async () => {
  const directory = path.join(output, "_next", "static", "chunks");
  const files = (await readdir(directory)).filter((name) => name.endsWith(".css"));
  assert.ok(files.length, "Expected exported CSS bundles");
  return (await Promise.all(files.map((name) => readFile(path.join(directory, name), "utf8")))).join("\n");
};
const scripts = async () => {
  const directory = path.join(output, "_next", "static", "chunks");
  const files = (await readdir(directory)).filter((name) => name.endsWith(".js"));
  assert.ok(files.length, "Expected exported JavaScript bundles");
  return (await Promise.all(files.map((name) => readFile(path.join(directory, name), "utf8")))).join("\n");
};

function assertTwoColumnSection(html, firstHeading, secondHeading) {
  const firstHeadingIndex = html.indexOf(firstHeading);
  assert.ok(firstHeadingIndex >= 0, `Missing heading: ${firstHeading}`);
  const sectionStart = html.lastIndexOf("<section", firstHeadingIndex);
  const sectionEnd = html.indexOf("</section>", firstHeadingIndex);
  const section = html.slice(sectionStart, sectionEnd);

  assert.ok(section.includes(secondHeading), `Expected both headings in one section: ${firstHeading}, ${secondHeading}`);
  assert.match(section, /lg:grid-cols-2/);
  assert.match(section, /lg:border-l/);
}

test("all marketing routes are exported with their page metadata", async () => {
  const pages = await Promise.all([
    page("index.html"),
    page("_home.html"),
    page("premie-collector-signaaldienst.html"),
    page("onze-aanpak.html"),
    page("hoe-het-werkt.html"),
    page("resultaten.html"),
    page("over-ons.html"),
    page("faq.html"),
    page("aanmelden.html"),
    page("privacyverklaring.html"),
    page("contact.html"),
  ]);
  for (const html of pages) assert.match(html, /<title>[^<]+<\/title>/);
});

test("marketing sections export compact responsive spacing without changing the hero or key figures", async () => {
  const [html, css] = await Promise.all([
    page("premie-collector-signaaldienst.html"),
    stylesheet(),
  ]);
  assert.match(html, /class="marketing-content/);

  const rules = [...css.matchAll(/\.marketing-content main>section:not\(:first-child\):not\(\[aria-label=Kerngegevens\]\)>div:first-child\{padding-block:([^}]+)\}/g)];
  assert.deepEqual(rules.map((rule) => rule[1]), ["1rem", "1.25rem", "1.5rem"]);
});

test("homepage is a concise overview and navigation follows the approved information architecture", async () => {
  const html = await page("index.html");
  assert.match(html, /Website in ontwikkeling/);
  assert.match(html, /<meta name="robots" content="noindex, nofollow"/);
  assert.doesNotMatch(html, /Dubbelcijferig rendement begint met een systematische aanpak/);
  assert.doesNotMatch(html, /Streven naar 10% tot 14% gemiddeld rendement per jaar/);

  const home = await page("_home.html");
  assert.match(home, /Dubbelcijferig rendement begint met een systematische aanpak/);
  assert.match(home, /Doelstelling/);
  assert.match(home, /12% - 16% per jaar/);
  assert.match(home, /<meta name="robots" content="noindex, nofollow"/);
  assert.match(home, /href="\/_home"/);
  assert.doesNotMatch(home, /Discipline|vandaag\.|Meer mogelijkheden|morgen\./);
  assert.match(home, /Premie Collector Signaaldienst AEX/);
  assert.match(home, /Eén positie per week/);
  assert.match(home, /interesselijst/i);
  assert.match(home, /bg-\[#e7efea\]/);
  assert.doesNotMatch(home, /href="\/(?:premie-collector-signaaldienst|hoe-het-werkt)"/);
  assert.doesNotMatch(home, /Premie Collector 2/);
});

test("marketing pages only link to the four public pages and the privacy notice", async () => {
  const pages = await Promise.all([
    page("_home.html"),
    page("onze-aanpak.html"),
    page("over-ons.html"),
    page("aanmelden.html"),
    page("premie-collector-signaaldienst.html"),
    page("hoe-het-werkt.html"),
    page("resultaten.html"),
    page("faq.html"),
    page("contact.html"),
    page("privacyverklaring.html"),
  ]);
  const allowedDestinations = new Set([
    "/_home",
    "/onze-aanpak",
    "/over-ons",
    "/aanmelden",
    "/privacyverklaring",
  ]);
  const destinations = pages.flatMap((html) =>
    [...html.matchAll(/<a\b[^>]*\bhref="(\/[^"]*)"/g)].map(([, href]) => href),
  );
  assert.ok(destinations.length, "Expected internal marketing links");
  for (const destination of destinations) {
    assert.ok(
      allowedDestinations.has(destination),
      `Unexpected internal marketing link: ${destination}`,
    );
  }
});

test("the shared header navigation is consistent and links the logo to the homepage", async () => {
  const pages = await Promise.all([
    page("_home.html"),
    page("onze-aanpak.html"),
    page("over-ons.html"),
    page("aanmelden.html"),
  ]);
  for (const html of pages) {
    const header = html.match(/<header\b[\s\S]*?<\/header>/)?.[0];
    assert.ok(header, "Expected a marketing header");
    assert.match(header, /aria-label="Double Digit Strategies – home"/);
    assert.match(header, /href="\/_home"/);
    assert.match(header, /Plaats op interesselijst/);

    const navs = [...header.matchAll(/<nav\b[\s\S]*?<\/nav>/g)].map(([nav]) => nav);
    assert.equal(navs.length, 2, "Expected desktop and mobile navigation");
    for (const nav of navs) {
      assert.match(nav, /href="\/_home">Home<\/a>/);
      assert.match(nav, /href="\/onze-aanpak"/);
      assert.match(nav, /href="\/over-ons"/);
      assert.ok(
        nav.indexOf('href="/_home"') < nav.indexOf('href="/onze-aanpak"'),
        "Home should appear before Onze aanpak",
      );
      assert.doesNotMatch(nav, /href="\/(?:premie-collector-signaaldienst|hoe-het-werkt|resultaten|faq)"/);
    }
  }
});

test("content depth is on its dedicated product, approach, how-it-works and results pages", async () => {
  const [product, approach, howItWorks, results, about, faq] = await Promise.all([
    page("premie-collector-signaaldienst.html"),
    page("onze-aanpak.html"),
    page("hoe-het-werkt.html"),
    page("resultaten.html"),
    page("over-ons.html"),
    page("faq.html"),
  ]);
  assert.match(product, /Premie Collector – Signaaldienst/);
  assert.match(product, /Streven naar 12% tot 16% gemiddeld rendement per jaar/);
  assert.match(product, /De abonnementsprijs wordt binnenkort bekendgemaakt/);
  assert.doesNotMatch(product, /Duidelijke orderinformatie|Positie volgen/);
  assert.match(approach, /Structureel boven spectaculair/);
  assert.match(approach, /Regels boven voorspellingen/);
  assert.match(approach, /vooraf vastgestelde regels/i);
  assert.match(howItWorks, /Eén keer per week ontvangt u een e-mail/);
  assert.match(howItWorks, /1 keer per week een positie/);
  assert.match(howItWorks, /SMS en e-mail bij de start van een positie/);
  assert.doesNotMatch(howItWorks, /Illustratief voorbeeld|Praktisch voorbereid|Geen vaste tijdsduur/);
  assert.match(results, /Er worden op dit moment geen numerieke resultaten getoond/);
  assert.match(results, /Maximale drawdown/);
  assert.match(results, /Transactiekosten/);
  assert.match(about, /Achter een sterke strategie staat een duidelijke overtuiging/);
  assert.doesNotMatch(about, /Over DDS/);
  assert.match(faq, /Wat betekent margin\?/);
  assert.match(product, /meer dan 20 jaar backtesting/);
  assert.match(product, /wanneer u stopt/);
  assert.match(product, /Een deel van het belegde vermogen/);
  assert.match(about, /Geen belofte van snelle rijkdom/);
  assert.match(faq, /gemiddeld rendement van 12% tot 16% per jaar/);
  assert.doesNotMatch(product, /10% tot 14%/);
  assertTwoColumnSection(product, "Wat is Premie Collector?", "Wat maakt onze aanpak anders?");
  assertTwoColumnSection(approach, "Structureel boven spectaculair", "Regels boven voorspellingen");
  assert.doesNotMatch(results, /premie-collector-plus-versus-aex-2025/);
  for (const html of [product, approach, howItWorks, results, about, faq]) {
    assert.doesNotMatch(html, /Premie Collector Plus|Volgsysteem|watchlist/i);
  }
});

test("signup page exposes validated interest fields and a privacy link", async () => {
  const html = await page("aanmelden.html");
  for (const field of [
    "Voornaam",
    "Achternaam",
    "E-mailadres",
    "Telefoonnummer (optioneel)",
    "Lees de privacyverklaring.",
  ]) {
    assert.ok(html.includes(field), `Missing signup field or notice: ${field}`);
  }
  assert.match(html, /href="\/privacyverklaring"/);
  assert.match(html, /Plaats op interesselijst/);
  assert.match(html, /Volgorde van binnenkomst/);
  assert.match(html, /U ontvangt als eerste informatie zodra de inschrijving wordt geopend/);
});

test("privacy page uses the current contact email and signup links to it", async () => {
  const [privacy, signup, underConstruction, bundles] = await Promise.all([
    page("privacyverklaring.html"),
    page("aanmelden.html"),
    page("index.html"),
    scripts(),
  ]);
  assert.match(privacy, /info \[at\] doubledigitstrategies \[dot\] com/);
  assert.doesNotMatch(privacy, /info@doubledigitstrategies\.(?:nl|com)/);
  assert.doesNotMatch(underConstruction, /info@doubledigitstrategies\.(?:nl|com)/);
  assert.doesNotMatch(privacy, /mailto:/);
  assert.doesNotMatch(underConstruction, /mailto:/);
  assert.doesNotMatch(bundles, /info@doubledigitstrategies\.(?:nl|com)/);
  assert.match(underConstruction, /Neem contact op/);
  assert.doesNotMatch(privacy, /hello@makemoremoney\.nl/);
  assert.match(signup, /href="\/privacyverklaring"/);
  assert.doesNotMatch(signup, /hello@makemoremoney\.nl/);
});

test("privacy page shows the current waitlist data practices and rights", async () => {
  const html = await page("privacyverklaring.html");
  assert.doesNotMatch(html, /Deze verklaring is een concept/);
  assert.doesNotMatch(html, /antwoorden over ervaring met opties|investeringscategorie/);
  for (const text of [
    "Wanneer u zich aanmeldt voor de interesselijst kunnen wij de volgende gegevens verwerken:",
    "voornaam",
    "achternaam",
    "e-mailadres",
    "telefoonnummer (indien opgegeven)",
    "Daarnaast registreren wij de datum en het tijdstip van uw aanmelding.",
    "Wij gebruiken deze gegevens uitsluitend om:",
    "uw aanmelding voor de interesselijst te verwerken;",
    "u te informeren wanneer de inschrijving voor de Premie Collector Signaaldienst AEX opent;",
    "contact met u op te nemen over uw aanmelding.",
    "Wij verkopen uw persoonsgegevens niet aan derden.",
    "Uw rechten",
    "Hoe lang bewaren wij uw gegevens?",
    "Beveiliging",
    "Wijzigingen",
    "Op deze pagina staat altijd de meest recente versie.",
  ]) {
    assert.ok(html.includes(text), `Missing privacy statement copy: ${text}`);
  }
});

test("privacy page uses the same compact footer as the approach page", async () => {
  const [privacy, approach] = await Promise.all([
    page("privacyverklaring.html"),
    page("onze-aanpak.html"),
  ]);
  const footerWithDisclaimer = (html) =>
    html.match(/<footer\b[\s\S]*?<\/footer>(?:<p\b[^>]*>[\s\S]*?<\/p>)?/)?.[0];

  assert.ok(footerWithDisclaimer(privacy), "Expected a privacy page footer");
  assert.equal(footerWithDisclaimer(privacy), footerWithDisclaimer(approach));
});

test("legacy marketing routes redirect to the current public pages", async () => {
  const redirects = await page("_redirects");
  for (const rule of [
    "/werkwijze /onze-aanpak 308",
    "/tarieven /premie-collector-signaaldienst 308",
    "/abonnement /aanmelden 308",
    "/dashboard /resultaten 308",
    "/mockup-home / 308",
    "/werk-in-voortgang / 308",
    "/home-preview / 308",
    "/home-preview/ / 308",
  ]) {
    assert.ok(redirects.includes(rule), `Missing redirect: ${rule}`);
  }
  assert.doesNotMatch(redirects, /\/_home\s/);
});
