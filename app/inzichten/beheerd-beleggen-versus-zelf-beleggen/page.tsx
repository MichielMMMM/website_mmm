import { InsightsPage } from "@/components/insights-page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  path: "/inzichten/beheerd-beleggen-versus-zelf-beleggen",
  title:
    "Beheerd beleggen versus zelf beleggen: gemak of controle? | DDS",
  description:
    "Beheerd beleggen of zelf beleggen? Vergelijk gemak, controle, tijd en kosten en ontdek hoe een signaaldienst daartussen past.",
});

const sections = [
  {
    title: "Zelf beleggen: maximale vrijheid, volledige verantwoordelijkheid",
    paragraphs: [
      "Zelf beleggen geeft maximale vrijheid. U kiest de markt, strategie, timing en omvang van iedere transactie. De keerzijde is dat alle keuzes, controles en aanpassingen ook bij u liggen.",
    ],
  },
  {
    title: "Beheerd beleggen: meer gemak, minder directe controle",
    paragraphs: [
      "Wie kiest voor beheerd beleggen, besteedt een groot deel van het dagelijkse werk uit. Dat kan rust geven. Daar staat tegenover dat u minder directe invloed heeft op afzonderlijke transacties.",
    ],
  },
  {
    title: "Een signaaldienst als praktische tussenvorm",
    paragraphs: [
      "Een signaaldienst combineert structuur met eigen controle. U hoeft niet dagelijks zelf naar nieuwe transacties te zoeken, maar volgt een vaste strategie met vooraf bepaalde momenten en regels. U houdt de eigen brokerrekening en voert de gemelde positie zelf uit.",
    ],
  },
  {
    title: "Hoe Premie Collector werkt",
    paragraphs: [
      "Premie Collector is ontwikkeld voor beleggers die zo weinig mogelijk tijd aan beleggen willen besteden en op zoek zijn naar een systematische aanpak met de voordelen van vaste regels, structuur en discipline. Op een vast moment in de week wordt een melding verstuurd met de positie die volgens de strategie moet worden ingenomen. Het exacte moment hangt af van de gekozen signaaldienst. Wanneer er aanleiding is om een positie tussentijds te sluiten, wordt dit direct gecommuniceerd. Een tussentijdse sluiting is eerder uitzondering dan regel. U voert de gemelde transactie zelf uit via uw eigen broker en behoudt daarmee controle over uw rekening.",
      "Premie Collector is een signaaldienst en geen vermogensbeheer of persoonlijke adviesdienst. Deelnemers houden hun eigen rekening en beslissen zelf over uitvoering.",
    ],
  },
  {
    title: "Een jarenlang ontwikkelde en gebackteste strategie",
    paragraphs: [
      "Premie Collector vormt een duidelijke tussenvorm: meer structuur en minder dagelijks uitzoekwerk dan volledig zelf beleggen, maar meer controle dan wanneer de uitvoering volledig wordt uitbesteed. De signalen volgen geen losse inschattingen, maar een strategie die jarenlang is ontwikkeld en uitgebreid is gebacktest. Dat biedt naar onze overtuiging een sterkere basis voor succes dan steeds opnieuw handelen op basis van nieuws, gevoel of het sentiment van de dag. Backtestresultaten en resultaten uit het verleden bieden geen garantie voor toekomstige resultaten.",
    ],
  },
];

export default function BeheerdBeleggenVersusZelfBeleggenPage() {
  return (
    <InsightsPage
      heroLabel="INZICHTEN · BEHEERD OF ZELF BELEGGEN"
      h1="Beheerd beleggen versus zelf beleggen: gemak of controle?"
      introduction="Wie wil beleggen, krijgt al snel te maken met een belangrijke keuze: doet u alles zelf of laat u een ander de beslissingen nemen? Zelf beleggen biedt vrijheid en directe controle. Beheerd beleggen kan tijd en dagelijkse beslisdruk besparen. Voor veel beleggers ligt de aantrekkelijkste oplossing ergens tussen die twee uitersten."
      sections={sections}
      disclaimer="backtest"
      links={[
        { label: "Systematisch beleggen", href: "/inzichten/systematisch-beleggen" },
        { label: "Aanvullend pensioen beleggen", href: "/inzichten/aanvullend-pensioen-beleggen" },
        { label: "Risicobeheer bij beleggen", href: "/inzichten/risicobeheer-bij-beleggen" },
      ]}
      ctaLinks={[
        { label: "Aanmelden", href: "/aanmelden" },
      ]}
    />
  );
}
