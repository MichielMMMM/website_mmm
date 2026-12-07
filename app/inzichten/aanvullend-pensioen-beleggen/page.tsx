import { InsightsPage } from "@/components/insights-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  path: "/inzichten/aanvullend-pensioen-beleggen",
  title:
    "Aanvullend pensioen beleggen: vermogen opbouwen voor later | DDS",
  description:
    "Wilt u aanvullend vermogen voor later opbouwen? Lees hoe looptijd, risico, spreiding en een systematische aanpak samenhangen.",
});

const sections = [
  {
    title: "Wat betekent aanvullend pensioen opbouwen?",
    paragraphs: [
      "Naast formele pensioenvoorzieningen kan iemand sparen of beleggen om vrij vermogen voor later op te bouwen. Premie Collector moet worden gezien als een mogelijke aanvullende beleggingsstrategie voor vrij vermogen.",
    ],
  },
  {
    title: "Begin met inzicht in uw bestaande pensioen",
    paragraphs: [
      "Breng eerst AOW en opgebouwde pensioenen in kaart. Bepaal welk inkomen later nodig is, wanneer het aanvullende vermogen beschikbaar moet zijn en welke verplichtingen waarschijnlijk blijven bestaan.",
    ],
  },
  {
    title: "Sparen of beleggen voor later?",
    paragraphs: [
      "Sparen biedt doorgaans meer stabiliteit en directe beschikbaarheid. Bij beleggen kan de waarde tussentijds dalen. Double Digit Strategies kiest juist voor systematische strategieën die erop zijn gericht om ieder jaar structureel minimaal 10% rendement te realiseren. Dit is een doelstelling en geen garantie. Een buffer kan daarnaast beschikbaar blijven voor onverwachte uitgaven.",
    ],
  },
  {
    title: "Looptijd en risico horen bij elkaar",
    paragraphs: [
      "Bij een lange horizon is er meer tijd om na een tegenvallende periode te herstellen. Naarmate het moment waarop het geld nodig is dichterbij komt, wordt het belangrijker opnieuw te beoordelen hoeveel risico passend is.",
    ],
  },
  {
    title: "Waarom spreiding belangrijk is",
    paragraphs: [
      "Aanvullend vermogen hoeft niet afhankelijk te zijn van één rekening, markt of strategie. Premie Collector gebruikt opties op een index en heeft daarmee een specifieke rol binnen een breder vermogen.",
    ],
  },
  {
    title: "Welke aanvullende rol kan Premie Collector spelen?",
    paragraphs: [
      "Premie Collector is ontwikkeld als systematische optiestrategie op een index. Het doel is om ieder jaar structureel minimaal 10% rendement te realiseren, ook onder uiteenlopende marktomstandigheden. Historische backtests ondersteunen de strategie binnen de onderzochte periode en aannames, maar bieden geen garantie.",
    ],
  },
];

export default function AanvullendPensioenBeleggenPage() {
  return (
    <InsightsPage
      heroLabel="INZICHTEN · AANVULLEND PENSIOEN"
      h1="Aanvullend pensioen beleggen: vermogen opbouwen voor later"
      introduction="Voor veel mensen bestaat het inkomen na pensionering uit meerdere onderdelen. De AOW vormt de basis, vaak aangevuld met pensioen via een werkgever. Toch kan er aanleiding zijn daarnaast zelf vermogen voor later op te bouwen."
      sections={sections}
      disclaimer="optionsGoal"
      links={[
        { label: "Stabiel rendement beleggen", href: "/inzichten/stabiel-rendement-beleggen" },
        { label: "Systematisch beleggen", href: "/inzichten/systematisch-beleggen" },
        { label: "Beheerd beleggen versus zelf beleggen", href: "/inzichten/beheerd-beleggen-versus-zelf-beleggen" },
        { label: "Risicobeheer bij beleggen", href: "/inzichten/risicobeheer-bij-beleggen" },
      ]}
      ctaLinks={[
        { label: "Onze aanpak", href: "/onze-aanpak" },
      ]}
    />
  );
}
