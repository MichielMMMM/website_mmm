import { InsightsPage } from "@/components/insights-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  path: "/inzichten/risicobeheer-bij-beleggen",
  title:
    "Risicobeheer bij beleggen: rust en controle in uw strategie | DDS",
  description:
    "Ontdek hoe spreiding, positiegrootte, duidelijke regels en discipline helpen om risico’s bij beleggen beheersbaar te houden.",
});

const sections = [
  {
    title: "Wat is risicobeheer bij beleggen?",
    paragraphs: [
      "Risicobeheer is het geheel van afspraken waarmee u vooraf bepaalt hoeveel risico u neemt. Denk aan positiegrootte, spreiding, financiële ruimte, momenten waarop u ingrijpt en de manier waarop u resultaten evalueert.",
    ],
  },
  {
    title: "Waarom rendement begint bij verlies beheersen",
    paragraphs: [
      "Een groot verlies vraagt een nog grotere winst om het oorspronkelijke niveau terug te bereiken. Het beperken van grote terugvallen is daarom een belangrijk onderdeel van vermogensgroei.",
    ],
  },
  {
    title: "Positiegrootte en spreiding",
    paragraphs: [
      "Positiegrootte bepaalt hoeveel invloed één transactie op het eindresultaat heeft. Spreiding voorkomt dat het totale resultaat volledig afhankelijk is van één aandeel, markt of strategie.",
    ],
  },
  {
    title: "Vaste regels geven rust",
    paragraphs: [
      "Een systematische aanpak bepaalt wanneer een positie kan worden geopend, aangepast of gesloten. Dat vermindert de invloed van twijfel, enthousiasme en de neiging om na iedere koersbeweging van plan te veranderen.",
    ],
  },
  {
    title: "Margin en hefboom begrijpelijk houden",
    paragraphs: [
      "Opties maken het mogelijk om via premie of margin een grotere marktpositie aan te gaan. Dat kan efficiënt zijn, maar vraagt extra aandacht voor beschikbare ruimte en positiegrootte.",
    ],
  },
  {
    title: "Uitvoering en kosten horen bij het resultaat",
    paragraphs: [
      "De feitelijke uitvoeringsprijs, bied-laatverschillen, brokerkosten, abonnementskosten en gemiste signalen beïnvloeden het uiteindelijke resultaat.",
    ],
  },
  {
    title: "Risicobeheer binnen Premie Collector",
    paragraphs: [
      "Premie Collector werkt met vooraf bepaalde uitgangspunten voor opties op een index. De aanpak is erop gericht om ieder jaar structureel minimaal 10% rendement te realiseren, met aandacht voor positiegrootte, beschikbare margin, uitvoering en discipline. Dit is een doelstelling en geen garantie.",
    ],
  },
];

export default function RisicobeheerBijBeleggenPage() {
  return (
    <InsightsPage
      heroLabel="INZICHTEN · RISICOBEHEER"
      h1="Risicobeheer bij beleggen: rust en controle in uw strategie"
      introduction="Rendement krijgt vaak de meeste aandacht. Minstens zo belangrijk is wat er gebeurt wanneer markten tegenzitten. Goed risicobeheer helpt om onverwachte bewegingen op te vangen en vast te houden aan een plan."
      sections={sections}
      disclaimer="optionsGoal"
      links={[
        { label: "Stabiel rendement beleggen", href: "/inzichten/stabiel-rendement-beleggen" },
        { label: "Systematisch beleggen", href: "/inzichten/systematisch-beleggen" },
        { label: "Wat is een calloptie?", href: "/inzichten/wat-is-een-call-optie" },
        { label: "Wat is een putoptie?", href: "/inzichten/wat-is-een-putoptie" },
      ]}
      ctaLinks={[
        { label: "Onze aanpak", href: "/onze-aanpak" },
      ]}
    />
  );
}
