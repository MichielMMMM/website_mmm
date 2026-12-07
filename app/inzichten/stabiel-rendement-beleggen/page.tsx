import { InsightsPage } from "@/components/insights-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  path: "/inzichten/stabiel-rendement-beleggen",
  title:
    "Stabiel rendement beleggen: consistentie boven uitschieters | DDS",
  description:
    "Wat betekent stabiel rendement bij beleggen? Lees waarom consistentie, risicobeheer en uitvoerbaarheid belangrijker kunnen zijn dan incidentele piekjaren.",
});

const sections = [
  {
    title: "Het doel van Premie Collector",
    paragraphs: [
      "Het doel van Premie Collector is om in uiteenlopende marktomstandigheden structureel rendement te realiseren, ook in mindere beursjaren. Uit uitgebreide historische backtests blijkt dat de strategie dit binnen de onderzochte periode en uitgangspunten heeft kunnen realiseren. De kern is niet uitsluitend afhankelijk zijn van een stijgende beurs, maar streven naar rendement in stijgende, dalende en zijwaartse markten.",
    ],
  },
  {
    title: "Wat betekent stabiel rendement?",
    paragraphs: [
      "Een stabieler rendementsprofiel begint niet bij een vast percentage, maar bij de manier waarop rendement tot stand komt. Vooraf moet duidelijk zijn wanneer posities worden geopend, hoeveel risico wordt genomen, wanneer wordt ingegrepen en hoe kosten en resultaten worden meegenomen.",
    ],
  },
  {
    title: "Waarom het hoogste rendement niet altijd het beste rendement is",
    paragraphs: [
      "Een hoog rendement moet worden beoordeeld in samenhang met het genomen risico. Wie uitsluitend naar het eindpercentage kijkt, ziet niet hoeveel tussentijdse terugval, onzekerheid of concentratie nodig was.",
    ],
  },
  {
    title: "Grote verliezen wegen zwaarder dan veel beleggers denken",
    paragraphs: [
      "Na een daling van 20% is 25% herstel nodig. Na een verlies van 50% is een stijging van 100% nodig. Het beperken van grote terugvallen is daarom een essentieel onderdeel van vermogensgroei.",
    ],
  },
  {
    title: "De kracht van consistentie en een herhaalbaar proces",
    paragraphs: [
      "Een goede strategie moet niet alleen op papier werken. De aanpak moet ook uitvoerbaar zijn wanneer markten onrustig zijn. Vooraf bepaalde regels beperken de invloed van emotie en kunnen bijdragen aan betere resultaten.",
    ],
  },
  {
    title: "Rendement, risico en uitvoerbaarheid horen bij elkaar",
    paragraphs: [
      "Een theoretisch resultaat is pas relevant wanneer transacties tijdig en tegen realistische prijzen kunnen worden uitgevoerd. Abonnementskosten, brokerkosten en afwijkingen tussen een modelsignaal en de eigen transactie beïnvloeden het resultaat.",
    ],
  },
  {
    title: "De visie van Double Digit Strategies",
    paragraphs: [
      "DDS kiest bewust voor consistentie boven uitschieters. Het doel van de strategieën is om ieder jaar structureel minimaal 10% rendement te realiseren, in plaats van een gemiddelde over meerdere jaren na te streven. Dit is een doelstelling en geen garantie.",
    ],
  },
];

export default function StabielRendementBeleggenPage() {
  return (
    <InsightsPage
      heroLabel="INZICHTEN · STABIEL RENDEMENT"
      h1="Stabiel rendement beleggen: waarom consistentie belangrijker is dan piekjaren"
      introduction="Wie naar beleggingsresultaten kijkt, ziet vaak vooral de hoogste percentages. Een uitzonderlijk goed jaar trekt aandacht. Toch zegt één piekjaar weinig over de kwaliteit van een aanpak. Voor veel beleggers is vooral belangrijk of een strategie begrijpelijk, beheersbaar en op langere termijn uitvoerbaar blijft."
      sections={sections}
      disclaimer="optionsGoal"
      links={[
        { label: "Systematisch beleggen", href: "/inzichten/systematisch-beleggen" },
        { label: "Risicobeheer bij beleggen", href: "/inzichten/risicobeheer-bij-beleggen" },
      ]}
      ctaLinks={[
        { label: "Onze aanpak", href: "/onze-aanpak" },
        { label: "Aanmelden", href: "/aanmelden" },
      ]}
    />
  );
}
