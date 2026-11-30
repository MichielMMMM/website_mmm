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
  assert.doesNotMatch(html, /Streven naar 10% tot 14% gemiddeld rendement per jaar/);

  const preview = await page("home-preview.html");
  assert.match(preview, /Double Digit Strategies \| Realistische dubbelcijferige rendementen/);
  assert.match(preview, /<meta name="robots" content="noindex, nofollow"/);
  assert.match(preview, /Realistisch dubbelcijferig rendement\./);
  assert.match(preview, /10% tot 14% rendement per jaar/);
  assert.match(preview, /afbeeldingen\/bur\.png/);
  assert.match(preview, /Eén positie per week/);
  assert.match(preview, /Interesselijst/);
  assert.match(preview, /bg-\[#e7efea\]/);
  assert.match(preview, /<a\b[^>]*href="\/premie-collector-signaaldienst"[^>]*>Premie Collector 1<\/a>/);
  assert.match(preview, /<a\b[^>]*href="\/home-preview"[^>]*>Premie Collector 2<\/a>/);
  assert.match(preview, /<a\b(?=[^>]*href="\/home-preview")(?=[^>]*aria-current="page")[^>]*>Premie Collector 2<\/a>/);
  assert.match(preview, /<main class="mx-auto max-w-\[1280px\] px-4 sm:px-8 lg:px-16">/);
  assert.match(preview, /md:grid-cols-\[minmax\(0,33fr\)_minmax\(0,37fr\)_minmax\(0,30fr\)\]/);
  assert.match(preview, /pt-6 pb-3 md:grid-cols-/);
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
  assert.match(product, /Streven naar 10% tot 14% gemiddeld rendement per jaar/);
  assert.match(product, /De abonnementsprijs wordt binnenkort bekendgemaakt/);
  assert.doesNotMatch(product, /Duidelijke orderinformatie|Positie volgen/);
  assert.match(approach, /Het doel is niet om iedere marktomstandigheid winstgevend af te sluiten, maar om voor het langetermijnrendement niet afhankelijk te willen zijn van uitsluitend stijgende beurskoersen/);
  assert.match(approach, /De principes achter Double Digit Strategies/);
  assert.match(approach, /vooraf vastgelegde regels/i);
  assert.match(howItWorks, /Een keer in de week ontvangt u een e-mail/);
  assert.match(howItWorks, /1 keer per week een positie/);
  assert.match(howItWorks, /SMS en e-mail bij de start van een positie/);
  assert.doesNotMatch(howItWorks, /Illustratief voorbeeld|Praktisch voorbereid|Geen vaste tijdsduur/);
  assert.match(results, /Er worden op dit moment geen numerieke resultaten getoond/);
  assert.match(results, /Maximale drawdown/);
  assert.match(results, /Transactiekosten/);
  assert.match(about, /Over Double Digit Strategies/);
  assert.doesNotMatch(about, /Over DDS/);
  assert.match(faq, /Wat betekent margin\?/);
  assertTwoColumnSection(product, "Wat is Premie Collector?", "Wat maakt onze aanpak anders?");
  assertTwoColumnSection(approach, "Een dubbelcijferige doelstelling is al ambitieus", "Rendement staat nooit los van risico");
  assert.doesNotMatch(results, /premie-collector-plus-versus-aex-2025/);
  for (const html of [product, approach, howItWorks, results, about, faq]) {
    assert.doesNotMatch(html, /Premie Collector Plus|Volgsysteem|watchlist/i);
  }
});

test("signup page exposes validated interest fields and a privacy link", async () => {
  const html = await page("aanmelden.html");
  for (const field of [
    "Naam",
    "E-mailadres",
    "Hoeveel ervaring heeft u met opties?",
    "Welk bedrag zou u ongeveer willen inzetten?",
    "Wat is uw belangrijkste doel?",
    "Lees de privacyverklaring.",
  ]) {
    assert.ok(html.includes(field), `Missing signup field or notice: ${field}`);
  }
  assert.match(html, /href="\/privacyverklaring"/);
  assert.match(html, /Zet mij op de interesselijst/);
  assert.match(html, /beperkt aantal deelnemers toe/);
  assert.match(html, /garandeert geen plaats/);
  assert.match(html, /op volgorde van binnenkomst/);
});

test("privacy and signup pages use the current contact email", async () => {
  const [privacy, signup] = await Promise.all([
    page("privacyverklaring.html"),
    page("aanmelden.html"),
  ]);
  for (const html of [privacy, signup]) {
    assert.match(html, /info@doubledigitstrategies\.nl/);
    assert.doesNotMatch(html, /hello@makemoremoney\.nl/);
  }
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
    "/_home /home-preview 308",
    "/_home/ /home-preview 308",
  ]) {
    assert.ok(redirects.includes(rule), `Missing redirect: ${rule}`);
  }
});
