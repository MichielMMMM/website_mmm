import Link from "next/link";
import { InsightsDisclaimer } from "@/components/insights-page";
import { MarketingFooter, MarketingHeader } from "@/components/marketing-shell";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  path: "/inzichten/opties-schrijven",
  title:
    "Opties schrijven uitgelegd | Voordelen, risico's en voorbeelden | Double Digit Strategies",
  description:
    "Wat is opties schrijven en waarom ontvangen beleggers premie? Ontdek de voordelen, risico's en de rol van opties schrijven binnen een systematische strategie.",
});

const articleSections = [
  {
    title: "Wat betekent opties schrijven?",
    paragraphs: [
      "Opties schrijven betekent dat u een optie verkoopt en daarmee de positie van schrijver inneemt. U ontvangt bij het openen van de positie een premie van de koper. Daar staat een verplichting tegenover: als de optie wordt uitgeoefend, moet u volgens de contractvoorwaarden leveren of afnemen. De precieze verplichting hangt af van het type optie, de onderliggende waarde en de afwikkeling.",
      "Bij het kopen van een optie betaalt u premie voor een recht. Bij het schrijven ontvangt u premie, maar gaat u juist een verplichting aan. De premie is daarom geen rente of vergoeding zonder tegenprestatie. Het is de prijs die de koper betaalt voor het recht dat u als schrijver verleent. De ontvangen premie is bekend bij het openen van de positie; de uiteindelijke winst of het verlies niet.",
      "Een geschreven optie kan vóór de expiratiedatum worden teruggekocht om de positie te sluiten. De prijs van die optie kan intussen zijn gestegen of gedaald. Als u de positie laat doorlopen, kan de optie waardeloos aflopen of worden uitgeoefend. Contracten verschillen in looptijd, contractgrootte, uitoefenstijl en afwikkeling. Lees dus altijd de contractspecificaties en controleer hoe uw broker de positie verwerkt.",
      "Kijk bij opties schrijven daarom niet alleen naar de premie, maar ook naar uw verplichting als de markt ongunstig beweegt. Een geschreven call kan levering tegen de uitoefenprijs vereisen; bij een geschreven put kan de schrijver moeten kopen. Die verplichting bepaalt mede het risico."
    ],
  },
  {
    title: "Waarom ontvangt een belegger premie?",
    paragraphs: [
      "De koper van een optie betaalt premie omdat die een recht krijgt: bijvoorbeeld het recht om een waarde te kopen of te verkopen tegen een vooraf afgesproken prijs. De schrijver ontvangt die premie omdat die het corresponderende risico en de verplichting op zich neemt. De optiepremie is daarmee de marktprijs van een contract, geen vaste vergoeding voor het aanhouden van geld.",
      "De premie wordt beïnvloed door de koers ten opzichte van de uitoefenprijs, de resterende looptijd, verwachte beweeglijkheid (volatiliteit), rente en vraag en aanbod. Bij grotere verwachte koersbewegingen kan een optie duurder zijn. Een hogere premie voor de schrijver kan samengaan met meer onzekerheid en risico.",
      "De tijdswaarde van een optie neemt doorgaans af wanneer de expiratiedatum dichterbij komt, als andere factoren gelijk blijven. Een schrijver kan daarvan profiteren als de optieprijs daalt. Maar andere factoren veranderen tegelijk: een forse koersbeweging of hogere volatiliteit kan de optiewaarde juist laten stijgen. Tijd die verstrijkt is dus geen garantie dat een positie winst oplevert.",
      "De ontvangen premie is bovendien niet hetzelfde als gerealiseerde winst. Om een geschreven optie vóór expiratie te sluiten, kan het nodig zijn de optie terug te kopen voor meer dan de ontvangen premie. Kosten, bied-laatverschillen en eventuele aanpassingen beïnvloeden het resultaat. Alleen naar de openingspremie kijken geeft daarom geen volledig beeld van de positie."
    ],
  },
  {
    title: "Wat zijn de voordelen van opties schrijven?",
    paragraphs: [
      "Een reden waarom beleggers opties schrijven, is dat een positie een vooraf ontvangen premie oplevert. Afhankelijk van de gekozen strategie kan de schrijver proberen te profiteren wanneer de onderliggende waarde binnen bepaalde grenzen blijft of wanneer tijdswaarde afneemt. Dat kan een rol spelen in een bredere portefeuille of een vooraf gedefinieerd plan. Het resultaat blijft afhankelijk van wat de markt vervolgens doet.",
      "Opties zijn flexibel: calls en puts kunnen verschillende verwachtingen en doelen weerspiegelen. Een gedekte call kan bijvoorbeeld worden overwogen door iemand die de aandelen al bezit en bereid is ze eventueel tegen een afgesproken prijs te verkopen. Bij een cash secured put houdt een belegger voldoende geld beschikbaar om aandelen te kunnen kopen als die wordt toegewezen. Beide strategieën hebben eigen kenmerken en passen niet automatisch bij iedere portefeuille.",
      "Een ander mogelijk voordeel is dat het rendement van een positie vooraf in scenario’s kan worden doorgerekend. De ontvangen premie, uitoefenprijs en expiratiedatum zijn contractuele gegevens. Daarmee kan een belegger onder meer het break-evenniveau en de mogelijke uitkomsten bij verschillende koersen in kaart brengen. Een berekening is echter afhankelijk van aannames en zegt niet welke uitkomst zich zal voordoen.",
      "Vooraf limieten vastleggen voor positiegrootte, looptijd, onderliggende waarde en verlies kan discipline ondersteunen. Die structuur ontstaat niet vanzelf: zonder plan kan premie najagen leiden tot te grote posities of risico’s die pas zichtbaar worden bij een sterke marktbeweging."
    ],
  },
  {
    title: "Wat zijn de risico's?",
    paragraphs: [
      "Premie ontvangen is niet hetzelfde als risicoloos rendement. Bij een geschreven optie is de premie doorgaans de maximale opbrengst van die specifieke optie, terwijl het verlies veel groter kan zijn. Een ongedekte call kan bij een sterk stijgende onderliggende waarde in theorie een onbeperkt verlies geven. Een geschreven put kan verlies opleveren wanneer de waarde sterk daalt; bij een aandeel kan de schrijver bijvoorbeeld verplicht worden het tegen de uitoefenprijs te kopen terwijl de marktprijs veel lager ligt.",
      "Een gedekte call beperkt het risico niet tot nul: het aandeel kan in waarde dalen. De aandelenpositie kan verliezen die groter zijn dan de ontvangen premie. De premie biedt slechts een gedeeltelijke buffer. Bovendien kan een sterke stijging betekenen dat de aandelen tegen de uitoefenprijs worden verkocht, waardoor u niet volledig meedoet aan verdere koerswinst. De gekozen uitoefenprijs en looptijd beïnvloeden beide kanten van de afweging.",
      "Ook een cash secured put is niet risicoloos. Het gereserveerde geld kan helpen om de mogelijke aankoopverplichting te financieren, maar voorkomt niet dat de gekochte aandelen na toewijzing verder dalen. De premie verlaagt de effectieve aankoopprijs slechts met het bedrag dat daadwerkelijk is ontvangen, vóór kosten en eventuele belastingen. Als de schrijver de aandelen niet werkelijk wil of kan bezitten, past de strategie mogelijk niet bij het doel.",
      "Let ook op marginvereisten, liquiditeit, bied-laatspreads, uitvoering en expiratie. Indexopties kunnen anders worden afgewikkeld dan aandelenopties; contractgrootte en uitoefenstijl verschillen per product. Een broker kan posities sluiten bij onvoldoende dekking. Beoordeel daarom het volledige verliesprofiel, niet alleen de premie."
    ],
  },
  {
    title: "Wat is een gedekte call?",
    paragraphs: [
      "Bij een gedekte call bezit de belegger de onderliggende aandelen en schrijft die een calloptie op die aandelen. De aandelen vormen de dekking voor de mogelijke leveringsverplichting. Hoeveel aandelen nodig zijn, hangt af van de contractgrootte van de optie; controleer die altijd bij de beurs of broker. De term gedekt betekent niet dat de positie tegen koersverlies is beschermd.",
      "Stel dat een belegger 100 aandelen bezit en één callcontract betrekking heeft op 100 aandelen. De belegger schrijft een call met een uitoefenprijs boven de huidige koers en ontvangt daarvoor premie. Blijft de koers bij expiratie onder de uitoefenprijs, dan kan de optie zonder waarde aflopen en blijven de aandelen in bezit. De ontvangen premie blijft dan, vóór kosten, bij de schrijver. Daalt het aandeel sterk, dan kan het verlies op de aandelen echter veel groter zijn dan die premie.",
      "Stijgt de koers boven de uitoefenprijs, dan kan de call worden uitgeoefend. De schrijver kan de aandelen moeten leveren tegen de afgesproken prijs. De opbrengst bestaat dan uit de ontvangen premie en de koerswinst tot aan de uitoefenprijs, maar verdere koersstijging gaat mogelijk aan de belegger voorbij. Een gedekte call is dus vooral een afweging tussen premie ontvangen, aandelenrisico blijven dragen en potentiële opwaartse winst beperken.",
      "Een gedekte call wordt soms gezien als extra inkomen op aandelen die al in bezit zijn, maar de aandelen blijven blootgesteld aan dalingen. Bepaal vooraf of u ze tegen de uitoefenprijs wilt verkopen en ook zonder optie wilt aanhouden."
    ],
  },
  {
    title: "Wat is een cash secured put?",
    paragraphs: [
      "Bij een cash secured put schrijft de belegger een putoptie en houdt die voldoende geld apart om de onderliggende aandelen tegen de uitoefenprijs te kunnen kopen als de optie wordt uitgeoefend. De ontvangen premie verlaagt de effectieve aankoopprijs, maar neemt het risico van een koersdaling na aankoop niet weg. Het beschikbare geld moet aansluiten op de contractgrootte en de mogelijke verplichting.",
      "Een vereenvoudigd voorbeeld: een aandeel noteert € 50. Een belegger schrijft een put met uitoefenprijs € 45 en ontvangt € 1 premie per aandeel. Als de optie wordt uitgeoefend, kan de belegger de aandelen voor € 45 per stuk moeten kopen. Rekening houdend met de ontvangen premie ligt het break-evenniveau vóór kosten op € 44. Daalt het aandeel verder, dan kan de positie verlies opleveren; de premie biedt slechts een beperkte buffer. Dit rekenvoorbeeld houdt geen rekening met contractmultipliers, transactiekosten of belasting.",
      "Blijft de koers boven de uitoefenprijs en loopt de optie zonder waarde af, dan behoudt de schrijver de premie en wordt de aankoop niet uitgevoerd. Dat is geen zekerheid: de koers kan snel veranderen en de schrijver kan de positie vóór expiratie willen of moeten sluiten. Als de put wordt uitgeoefend, bezit de belegger na afloop de aandelen en loopt die daarna het gewone koersrisico van die aandelen.",
      "Cash secured betekent dat gereserveerd geld de mogelijke aankoop kan financieren, niet dat de belegging veilig is. Indexopties kunnen contant worden afgewikkeld in plaats van aandelen te leveren. Controleer daarom de productspecifieke voorwaarden."
    ],
  },
  {
    title: "Waarom een systematische aanpak belangrijk is",
    paragraphs: [
      "Speculatief handelen in opties schrijven draait vaak om een individuele verwachting: de koers zal waarschijnlijk niet boven een bepaald niveau komen, of de premie lijkt aantrekkelijk. Een systematische aanpak stelt andere vragen vóórdat een positie wordt geopend. Past het contract binnen vooraf bepaalde regels? Hoe groot is de positie ten opzichte van het beschikbare vermogen? Wat gebeurt er bij een scherpe stijging of daling, bij hogere volatiliteit en rond expiratie?",
      "Systematisch betekent niet dat opties schrijven automatisch verstandig of veilig wordt. Het betekent dat beslissingen volgens een herhaalbaar proces worden genomen en niet telkens op basis van emotie of een opvallende premie veranderen. Regels kunnen gaan over selectie, looptijd, spreiding, maximale blootstelling, aanpassingen en het sluiten van posities. Ze maken de gevolgen beter inzichtelijk, maar nemen marktrisico niet weg.",
      "Een discipline in uitvoering is net zo belangrijk als een strategie op papier. Een schrijver moet weten hoe een signaal wordt opgevolgd, welke order wordt geplaatst en hoe de positie wordt bewaakt. Bied-laatverschillen en transactiekosten tellen mee. Ook is het belangrijk om resultaten over voldoende transacties en verschillende marktomstandigheden te beoordelen, in plaats van conclusies te trekken uit één gunstige periode.",
      "Historische analyses kunnen regels onderzoeken, maar zijn geen voorspelling of garantie: markten en uitvoeringskwaliteit veranderen. Realistische doelstellingen vragen daarom om aandacht voor consistentie, uitvoerbaarheid, risico, verliesperiodes en kosten."
    ],
  },
  {
    title: "Hoe past Double Digit Strategies opties schrijven toe?",
    paragraphs: [
      "Double Digit Strategies benadert opties als onderdeel van een systematisch proces. Binnen Premie Collector – Signaaldienst staan opties op een index centraal. De insteek is niet om op iedere afzonderlijke premie te jagen, maar om posities binnen regels en met aandacht voor risico te beoordelen. Een systematische benadering kan helpen om keuzes herhaalbaar en uitvoerbaar te maken; zij kan verlies niet uitsluiten.",
      "Alle deelnemers ontvangen dezelfde optiesignalen; deze zijn niet afgestemd op iemands persoonlijke portefeuille of financiële situatie. U beoordeelt het signaal en voert een eventuele transactie zelf uit via uw eigen broker. Double Digit Strategies handelt niet namens deelnemers en beheert geen individuele portefeuilles. U houdt zelf de regie en moet nagaan of opties, de benodigde middelen en de mogelijke verliezen bij uw situatie passen.",
      "De filosofie achter Double Digit Strategies is om realistische doelstellingen na te streven en rendement steeds in verhouding tot risico te bekijken. Een ontvangen premie is geen bewijs van winst en een doelstelling is geen belofte. Er kunnen verliesperioden zijn en uitkomsten kunnen afwijken van verwachtingen. Historische resultaten bieden geen garantie voor de toekomst.",
      "Lees voor meer over Premie Collector de productinformatie en onze aanpak. Deze kennispagina is algemene uitleg, geen persoonlijk beleggingsadvies of aanbeveling voor een specifieke transactie."
    ],
  },
];

export default function OptiesSchrijvenPage() {
  return (
    <div className="marketing-content min-h-screen bg-white text-[#172b48]">
      <MarketingHeader current="faq" />
      <main>
        <section className="bg-[#eaf1f3]">
          <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-[5.2%] lg:py-20">
            <p className="mb-4 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
              Inzichten · Optiestrategieën
            </p>
            <h1 className="max-w-3xl font-serif text-[2.8rem] font-medium leading-[1.02] tracking-[-0.04em] text-[#102746] sm:text-6xl">
              Opties schrijven uitgelegd
            </h1>
            <p className="mt-5 max-w-3xl text-[0.98rem] leading-7 text-[#344a64] sm:text-lg sm:leading-8">
              Wat betekent het om opties te schrijven, waarom ontvangt de
              schrijver premie en welke verplichtingen horen daarbij? Deze
              kennispagina legt de werking en risico&apos;s uit aan de hand van
              bekende voorbeelden.
            </p>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-[5.2%] lg:py-16">
            <aside className="mb-10 max-w-[880px] border-l-2 border-[#5b9990] bg-[#f7f8f5] px-5 py-5 sm:px-7">
              <h2 className="font-serif text-xl font-medium text-[#102746]">
                De kern
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#52657a]">
                Een optieschrijver ontvangt premie en neemt een verplichting
                op zich. De premie is geen risicoloos rendement: bij een
                ongunstige koersbeweging kan het verlies veel groter zijn dan
                de ontvangen premie. Begrijp daarom de volledige positie,
                inclusief contractvoorwaarden, dekking en mogelijke verliezen.
              </p>
            </aside>

            <article className="max-w-[880px] space-y-10 sm:space-y-12">
              {articleSections.map(({ title, paragraphs }, index) => (
                <section key={title} aria-labelledby={`section-${index}`}>
                  <h2
                    id={`section-${index}`}
                    className="font-serif text-2xl font-medium leading-tight text-[#102746] sm:text-3xl"
                  >
                    {title}
                  </h2>
                  <div className="mt-4 space-y-4 text-sm leading-7 text-[#52657a] sm:text-base sm:leading-8">
                    {paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </article>
            <InsightsDisclaimer variant="options" />
          </div>
        </section>

        <section className="bg-[#f7f8f5]">
          <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-12 lg:px-[5.2%]">
            <div className="rounded-lg border border-[#dce5e1] bg-white px-5 py-6 sm:px-8 sm:py-8">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
                Meer over onze werkwijze
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-[#102746]">
                Systematisch beleggen met aandacht voor risico
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#52657a]">
                Bekijk hoe Double Digit Strategies naar beleggen kijkt, lees
                over Premie Collector of meld u aan voor meer informatie.
              </p>
              <nav
                aria-label="Meer over Double Digit Strategies"
                className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-[#24475a]"
              >
                <Link
                  href="/inzichten/wat-is-een-call-optie"
                  className="underline decoration-[#91b2ac] underline-offset-4 hover:text-[#4b877f]"
                >
                  Wat is een calloptie? <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/inzichten/wat-is-een-putoptie"
                  className="underline decoration-[#91b2ac] underline-offset-4 hover:text-[#4b877f]"
                >
                  Wat is een putoptie? <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/inzichten/risicobeheer-bij-beleggen"
                  className="underline decoration-[#91b2ac] underline-offset-4 hover:text-[#4b877f]"
                >
                  Risicobeheer bij beleggen <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/inzichten/systematisch-beleggen"
                  className="underline decoration-[#91b2ac] underline-offset-4 hover:text-[#4b877f]"
                >
                  Systematisch beleggen <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/onze-aanpak"
                  className="underline decoration-[#91b2ac] underline-offset-4 hover:text-[#4b877f]"
                >
                  Onze Aanpak <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/aanmelden"
                  className="underline decoration-[#91b2ac] underline-offset-4 hover:text-[#4b877f]"
                >
                  Aanmelden <span aria-hidden="true">→</span>
                </Link>
              </nav>
            </div>
          </div>
        </section>
      </main>
      <MarketingFooter />
    </div>
  );
}
