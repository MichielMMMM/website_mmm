import { InsightsPage } from "@/components/insights-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  path: "/inzichten/systematisch-beleggen",
  title: "Systematisch beleggen: regels boven voorspellingen | DDS",
  description:
    "Wat is systematisch beleggen? Lees hoe vaste regels, discipline, risicobeheer en evaluatie kunnen helpen consequenter beslissingen te nemen.",
});

const sections = [
  {
    title: "Wat is systematisch beleggen?",
    paragraphs: [
      "Systematisch beleggen is beleggen volgens vooraf beschreven uitgangspunten. Die regels bepalen wanneer een positie kan worden geopend, hoeveel risico wordt genomen, wanneer een positie wordt aangepast en wanneer zij wordt gesloten.",
    ],
  },
  {
    title: "Waarom emoties beleggingsbeslissingen kunnen verstoren",
    paragraphs: [
      "In onrustige perioden kan een belegger te vroeg sluiten, extra risico nemen of een eerder plan loslaten. Een vooraf bepaald proces kan deze reacties begrenzen.",
    ],
  },
  {
    title: "Van losse beslissingen naar een herhaalbaar proces",
    paragraphs: [
      "Een verzameling losse transacties is nog geen strategie. Een strategie ontstaat wanneer keuzes samenhangen en volgens dezelfde uitgangspunten worden uitgevoerd. Vooraf wordt getoetst, tijdens de positie worden grenzen gevolgd en achteraf wordt geëvalueerd.",
    ],
  },
  {
    title: "Welke onderdelen horen bij een beleggingssysteem?",
    paragraphs: [
      "Een bruikbaar systeem beschrijft doel, markt, instapvoorwaarden, positiegrootte, beheerregels, uitstapregels, uitzonderingen en evaluatie.",
    ],
  },
  {
    title: "De voordelen van vooraf vastgelegde regels",
    paragraphs: [
      "Vaste regels verminderen dagelijkse beslisdruk, beperken impulsieve wijzigingen, maken uitvoering vergelijkbaar en maken afwijkingen tussen theoretische en gerealiseerde resultaten zichtbaar.",
    ],
  },
  {
    title: "De beperkingen en risico's",
    paragraphs: [
      "Een systeem kan verkeerde aannames bevatten of minder goed werken wanneer marktgedrag verandert. Uitvoering kan afwijken door prijsverschillen, vertraging, kosten of een gemist signaal.",
    ],
  },
  {
    title: "Hoe Double Digit Strategies systematiek toepast",
    paragraphs: [
      "Premie Collector gebruikt opties op een index. Deelnemers ontvangen een signaal op het vaste moment van de gekozen signaaldienst en voeren de transactie zelf uit. Een eventuele tussentijdse sluiting wordt direct gecommuniceerd, maar is eerder uitzondering dan regel.",
    ],
  },
];

export default function SystematischBeleggenPage() {
  return (
    <InsightsPage
      heroLabel="INZICHTEN · SYSTEMATISCH BELEGGEN"
      h1="Systematisch beleggen: waarom regels belangrijker kunnen zijn dan voorspellingen"
      introduction="Beleggers worden dagelijks geconfronteerd met koersbewegingen, nieuwsberichten, analyses en uiteenlopende verwachtingen. Wanneer iedere keuze afhankelijk is van het sentiment van het moment, wordt het moeilijk om consequent te handelen."
      sections={sections}
      disclaimer="standard"
      links={[
        { label: "Stabiel rendement beleggen", href: "/inzichten/stabiel-rendement-beleggen" },
        { label: "Risicobeheer bij beleggen", href: "/inzichten/risicobeheer-bij-beleggen" },
        { label: "Opties schrijven uitgelegd", href: "/inzichten/opties-schrijven" },
        { label: "Wat is een calloptie?", href: "/inzichten/wat-is-een-call-optie" },
        { label: "Wat is een putoptie?", href: "/inzichten/wat-is-een-putoptie" },
      ]}
      ctaLinks={[
        { label: "Onze aanpak", href: "/onze-aanpak" },
        { label: "Aanmelden", href: "/aanmelden" },
      ]}
    />
  );
}
