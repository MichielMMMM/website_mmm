import { InsightsPage } from "@/components/insights-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  path: "/inzichten/wat-is-een-call-optie",
  title: "Wat is een calloptie? Werking, voorbeeld en risico | DDS",
  description:
    "Lees wat een calloptie is, hoe kopen en schrijven verschillen en welke kansen en risico’s een callpositie heeft.",
});

const sections = [
  {
    title: "Een call kopen",
    paragraphs: [
      "Wie een call koopt, verwacht doorgaans dat de onderliggende waarde voldoende stijgt binnen de looptijd. Het maximale verlies van de houder is in beginsel beperkt tot de betaalde premie plus kosten. Die volledige premie kan verloren gaan wanneer de koersstijging te klein is, te laat komt of uitblijft.",
    ],
  },
  {
    title: "Een call schrijven",
    paragraphs: [
      "Bij een gedekte call heeft de schrijver de aandelen al in bezit. Bij een ongedekte call zijn die aandelen niet aanwezig. Wanneer de koers sterk stijgt, kan het verlies van een ongedekt geschreven call theoretisch onbeperkt zijn.",
    ],
  },
  {
    title: "De belangrijkste begrippen",
    paragraphs: [
      "Elke call heeft een onderliggende waarde, uitoefenprijs, premie, contractgrootte en expiratiedatum. De premie bestaat uit intrinsieke waarde en tijdswaarde. Naarmate expiratie nadert, neemt de tijdswaarde doorgaans af.",
    ],
  },
  {
    title: "Rekenvoorbeeld",
    paragraphs: [
      "Fictief en vereenvoudigd voorbeeld.",
      "Aandeel X noteert €50. Een call met uitoefenprijs €50 kost €2 per aandeel. Bij een contractgrootte van 100 aandelen betaalt de houder €200. Staat het aandeel bij expiratie op €58, dan is de call €8 per aandeel waard en bedraagt het resultaat na premie €600 per contract. Op €48 loopt de call waardeloos af en verliest de houder €200.",
    ],
  },
  {
    title: "De plaats van calls binnen een strategie",
    paragraphs: [
      "Een losse call is nog geen strategie. De keuze voor kopen of schrijven, looptijd, uitoefenprijs en positiegrootte moet passen binnen vooraf bepaalde regels voor risico, uitvoering en evaluatie.",
    ],
  },
];

export default function WatIsEenCallOptiePage() {
  return (
    <InsightsPage
      heroLabel="INZICHTEN · CALLOPTIE"
      h1="Wat is een calloptie?"
      introduction="Een calloptie geeft de houder het recht, maar niet de verplichting, om een onderliggende waarde tegen een vooraf afgesproken prijs te kopen. Voor dit recht betaalt de houder een premie aan de schrijver. De schrijver ontvangt de premie en neemt een mogelijke leveringsverplichting op zich."
      sections={sections}
      disclaimer="callOption"
      links={[
        { label: "Wat zijn opties?", href: "/inzichten/wat-zijn-opties" },
        { label: "Beleggen in opties", href: "/inzichten/beleggen-in-opties" },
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
