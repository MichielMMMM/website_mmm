import { InsightsPage } from "@/components/insights-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  path: "/inzichten/wat-is-een-putoptie",
  title: "Wat is een putoptie? Werking, voorbeeld en risico | DDS",
  description:
    "Lees wat een putoptie is, hoe kopen en schrijven verschillen en hoe puts kunnen worden gebruikt bij daling of bescherming.",
});

const sections = [
  {
    title: "Een put kopen",
    paragraphs: [
      "De houder van een put heeft doorgaans baat bij een daling onder de uitoefenprijs. Wie de onderliggende aandelen bezit, kan een put gebruiken als tijdelijke bescherming. Die bescherming kost premie en geldt alleen gedurende de looptijd.",
    ],
  },
  {
    title: "Een put schrijven",
    paragraphs: [
      "De schrijver ontvangt premie en accepteert een mogelijke koopverplichting. Daalt de marktprijs fors onder de uitoefenprijs, dan kan de schrijver moeten kopen voor aanzienlijk meer dan de actuele marktwaarde.",
    ],
  },
  {
    title: "Rekenvoorbeeld",
    paragraphs: [
      "Fictief en vereenvoudigd voorbeeld.",
      "Aandeel X noteert €50. Een put met uitoefenprijs €50 kost €1,50 per aandeel. Bij een koers van €44 is de put €6 waard en bedraagt het resultaat na premie €450 per contract. Op €53 loopt de put waardeloos af. Bij een koers van €42 is de put €8 waard en bedraagt het resultaat na premie €650 per contract voor de houder en -€650 voor de schrijver.",
    ],
  },
  {
    title: "Intrinsieke waarde en tijdswaarde",
    paragraphs: [
      "Bij een put is de intrinsieke waarde het positieve verschil tussen de uitoefenprijs en de actuele koers. De tijdswaarde is het deel van de premie boven de intrinsieke waarde en neemt doorgaans af naarmate expiratie dichterbij komt.",
    ],
  },
  {
    title: "De plaats van puts binnen een strategie",
    paragraphs: [
      "Puts kunnen worden gebruikt voor bescherming, een visie op daling of premie-inkomen. Uitoefenprijs, looptijd en positiegrootte bepalen samen het risicoprofiel.",
    ],
  },
];

export default function WatIsEenPutoptiePage() {
  return (
    <InsightsPage
      heroLabel="INZICHTEN · PUTOPTIE"
      h1="Wat is een putoptie?"
      introduction="Een putoptie geeft de houder het recht, maar niet de verplichting, om een onderliggende waarde tegen een vooraf afgesproken prijs te verkopen. De schrijver ontvangt premie en kan verplicht worden de onderliggende waarde tegen de uitoefenprijs te kopen."
      sections={sections}
      disclaimer="putOption"
      links={[
        { label: "Wat zijn opties?", href: "/inzichten/wat-zijn-opties" },
        { label: "Beleggen in opties", href: "/inzichten/beleggen-in-opties" },
        { label: "Risicobeheer bij beleggen", href: "/inzichten/risicobeheer-bij-beleggen" },
        { label: "Systematisch beleggen", href: "/inzichten/systematisch-beleggen" },
      ]}
      ctaLinks={[
        { label: "Onze aanpak", href: "/onze-aanpak" },
        { label: "Aanmelden", href: "/aanmelden" },
      ]}
    />
  );
}
