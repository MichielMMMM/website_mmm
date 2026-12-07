import Link from "next/link";
import { InsightsDisclaimer } from "@/components/insights-page";
import { MarketingFooter, MarketingHeader } from "@/components/marketing-shell";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  path: "/inzichten/wat-zijn-opties",
  title: "Wat zijn opties? Uitleg over call- en putopties | DDS",
  description:
    "Wat zijn opties en hoe werken call- en putopties? Lees hoe een optiecontract werkt, waarom beleggers opties gebruiken en welke risico's erbij horen.",
});

const articleSections = [
  {
    title: "Hoe werkt een optie?",
    paragraphs: [
      "Een optie is een beursgenoteerd contract met een vooraf bepaalde looptijd en voorwaarden. Het contract geeft de koper het recht om een onderliggende waarde — bijvoorbeeld een aandeel of index — voor een afgesproken prijs te kopen of te verkopen. Die afgesproken prijs heet de uitoefenprijs of strike. De datum waarop het contract afloopt heet de expiratiedatum.",
      "Voor dat recht betaalt de koper een premie aan de verkoper van de optie. De premie is de prijs van de optie en verandert voortdurend. De waarde wordt onder meer beïnvloed door de koers van de onderliggende waarde, de resterende looptijd, de uitoefenprijs, de verwachte beweeglijkheid van de markt en de rente. Een optieprijs is dus niet alleen een voorspelling van de richting van de markt.",
      "Een optiecontract vertegenwoordigt meestal een vast aantal eenheden van de onderliggende waarde. Controleer daarom altijd de contractspecificaties: de contractgrootte, de manier van afwikkelen en de laatste handelsdag verschillen per product. Sommige opties geven recht op levering van de onderliggende waarde; andere worden bij uitoefening in geld afgerekend. Ook kan de uitoefenstijl verschillen. Bij een Amerikaanse optie kan uitoefening doorgaans eerder plaatsvinden, terwijl een Europese optie in principe alleen op de expiratiedatum kan worden uitgeoefend.",
      "Een optie kan intrinsieke waarde hebben als uitoefening op dat moment voordeel zou opleveren. De rest van de prijs bestaat uit tijdswaarde: de mogelijkheid dat de markt tijdens de resterende looptijd nog gunstig beweegt. Naarmate de expiratiedatum nadert, neemt die tijdswaarde doorgaans af. De uiteindelijke waarde hangt af van de contractvoorwaarden en de markt op dat moment.",
      "Wie een optie koopt, kan het recht uitoefenen, de optie vóór expiratie verkopen of het contract laten aflopen. Wie een optie schrijft (verkoopt), neemt juist de verplichting op zich om aan de contractvoorwaarden te voldoen als de optie wordt uitgeoefend. Dat verschil tussen een recht en een verplichting is essentieel om te begrijpen hoe opties werken."
    ],
  },
  {
    title: "Wat is een calloptie?",
    paragraphs: [
      "Een calloptie geeft de koper het recht om de onderliggende waarde tegen de afgesproken uitoefenprijs te kopen. Een belegger die een call koopt, verwacht vaak dat de koers stijgt voordat de optie afloopt. Dat is echter geen garantie op winst: de koers kan wel stijgen, maar onvoldoende of te laat om de betaalde premie en eventuele transactiekosten terug te verdienen.",
      "Stel dat een aandeel op € 50 noteert en iemand een call koopt met een uitoefenprijs van € 55. Als de koers bij expiratie onder € 55 staat, heeft deze call op dat moment geen intrinsieke waarde. De koper kan dan de betaalde premie verliezen. Staat de koers boven € 55, dan kan de optie intrinsieke waarde hebben. Voor een positief totaalresultaat moet de waarde bovendien voldoende zijn om ook de betaalde premie en kosten te dekken. Dit vereenvoudigde voorbeeld laat de werking zien, niet wat een belegger zou moeten doen.",
      "Een call kan ook worden verkocht in plaats van gekocht. De schrijver ontvangt dan de premie, maar gaat een verplichting aan. Bij een ongedekte short call kan het verlies in theorie zeer groot zijn als de onderliggende waarde sterk stijgt. Een combinatie van opties of een gedekte positie heeft andere kenmerken, maar is niet automatisch risicoloos. De precieze uitkomst hangt af van de volledige positie en de contractvoorwaarden."
    ],
  },
  {
    title: "Wat is een putoptie?",
    paragraphs: [
      "Een putoptie geeft de koper het recht om de onderliggende waarde tegen de afgesproken uitoefenprijs te verkopen. Een belegger kan een put gebruiken wanneer die een daling verwacht, maar ook als onderdeel van een strategie om een bestaande positie gedeeltelijk tegen koersverlies te beschermen. Een put kost een premie; bescherming is dus niet gratis en kan aflopen zonder waarde.",
      "Neem een aandeel dat € 50 waard is. Een put met een uitoefenprijs van € 45 geeft de koper het recht om volgens de contractvoorwaarden voor € 45 te verkopen. Daalt de koers onder die prijs, dan kan de put intrinsieke waarde krijgen. De koper moet de betaalde premie en kosten nog wel terugverdienen voordat er sprake is van een positief nettoresultaat. Blijft de koers boven de uitoefenprijs, dan kan de put bij expiratie waardeloos aflopen en gaat de premie verloren.",
      "Ook een put kan worden geschreven. De verkoper ontvangt de premie en kan verplicht worden de onderliggende waarde tegen de uitoefenprijs te kopen. Als de markt sterk daalt, kan dat tot een aanzienlijk verlies leiden. Een put schrijven is dus niet simpelweg een manier om premie te ontvangen; de verplichting, benodigde dekking en mogelijke verliezen horen bij dezelfde afweging."
    ],
  },
  {
    title: "Waarom gebruiken beleggers opties?",
    paragraphs: [
      "Opties zijn flexibel inzetbaar. Beleggers kunnen ermee inspelen op een verwachte koersbeweging, een bestaande positie tijdelijk beschermen of verschillende contracten combineren tot een strategie. Afhankelijk van de gekozen positie kan een optie een begrensd verlies hebben, maar andere optieposities kunnen juist omvangrijke verplichtingen en verliezen meebrengen. De naam van een strategie zegt op zichzelf dus weinig over het risico.",
      "Een andere reden is hefboomwerking. Met een relatief beperkte premie kan een belegger blootstelling krijgen aan een grotere onderliggende waarde. Daardoor kan een kleine beweging in de onderliggende markt procentueel een veel grotere invloed hebben op de waarde van de optie. Hefboomwerking vergroot mogelijke winsten én verliezen. Een relatief lage instapprijs betekent niet dat de kans op verlies klein is.",
      "Sommige beleggers gebruiken opties om premie-inkomsten na te streven door opties te verkopen. De ontvangen premie is de maximale opbrengst van die specifieke verkochte optie als deze zonder waarde afloopt, maar dat zegt niets over het potentiële verlies dat tegenover de premie staat. De positie kan verlieslatend worden als de markt ongunstig beweegt. Kosten, bied-laatverschillen, marginvereisten en eventuele aanpassingen zijn onderdeel van het resultaat.",
      "Opties kunnen dus verschillende doelen dienen, maar vereisen inzicht in de contracten én in de totale positie. Het is belangrijk om vooraf te weten wat er gebeurt bij verschillende koersbewegingen, rond expiratie en wanneer de markt snel beweegt."
    ],
  },
  {
    title: "Wat zijn de risico's van opties?",
    paragraphs: [
      "Opties zijn complexe financiële instrumenten en kunnen leiden tot verlies van de volledige inleg of tot verplichtingen die groter zijn dan de ontvangen premie. Bij gekochte opties is de betaalde premie doorgaans het maximale verlies op die losse optie, exclusief kosten. De optie kan echter volledig waardeloos aflopen. Bij geschreven opties kan het risico veel groter zijn; een ongedekte call kan bijvoorbeeld een in theorie onbeperkt verlies opleveren. De risico’s van combinaties hangen af van alle onderdelen samen.",
      "Tijd werkt niet voor iedere positie hetzelfde. De tijdswaarde van een optie neemt meestal af naarmate expiratie dichterbij komt. Een koper kan daardoor waarde verliezen terwijl de koers nauwelijks verandert. Ook kan een verandering in verwachte volatiliteit de optieprijs beïnvloeden, zelfs als de onderliggende koers in de verwachte richting beweegt. Een goede voorspelling van de richting is daarom niet automatisch voldoende voor een goed resultaat.",
      "Verder bestaan er uitvoeringsrisico’s. Opties kunnen minder liquide zijn dan de onderliggende waarde, waardoor het verschil tussen de bied- en laatprijs groot kan zijn. Een order kan anders worden uitgevoerd dan verwacht. Marginvereisten kunnen veranderen en een broker kan een positie sluiten als onvoldoende dekking aanwezig is. Rond expiratie kunnen uitoefening, afwikkeling en transacties vlak voor het einde van de handelsdag extra aandacht vragen.",
      "Ook verliezen kunnen zich opstapelen. Meerdere kleine posities of aanpassingen kunnen samen een groter risico vormen dan op het eerste gezicht zichtbaar is. Houd rekening met transactiekosten, belastingen, beschikbare liquiditeit en de mogelijkheid dat u niet op het gewenste moment kunt handelen. Beleg uitsluitend met geld dat u kunt missen en begrijp vooraf welk verlies bij de volledige positie mogelijk is."
    ],
  },
  {
    title: "Waarom een systematische aanpak belangrijk is",
    paragraphs: [
      "Opties nodigen uit tot snelle beslissingen: een koers beweegt, een premie verandert en een opvallende kans lijkt zich aan te dienen. Juist daarom helpt het om vooraf vast te leggen waarom een positie wordt ingenomen, hoe groot die mag zijn, wanneer er wordt aangepast en wanneer er wordt gestopt. Een plan maakt risico niet ongedaan, maar helpt voorkomen dat beslissingen uitsluitend door enthousiasme, angst of een recente koersbeweging worden gestuurd.",
      "Een systematische aanpak vertaalt uitgangspunten naar concrete regels en een herhaalbaar proces. Daarbij horen niet alleen instapcriteria, maar ook positiegrootte, scenario’s, risicolimieten en de manier waarop resultaten worden bijgehouden. Door beslissingen consequent te documenteren, kunnen resultaten beter worden beoordeeld dan op basis van een paar opvallende transacties. Ook wordt duidelijker of een uitkomst kwam door het proces of door toeval.",
      "Discipline betekent niet dat iedere periode positief is. Markten veranderen en een strategie kan verliesperioden kennen, minder goed werken of aanpassing vragen. Daarom zijn realistische verwachtingen belangrijk. Een hoge rendementsdoelstelling is niet vanzelf aantrekkelijk als daar een onevenredig groot risico tegenover staat. Rendement moet altijd worden beoordeeld in verhouding tot verliezen, schommelingen, kosten en de praktische mogelijkheid om de aanpak vol te houden.",
      "Historische analyses en backtests kunnen inzicht geven in hoe regels onder eerdere marktomstandigheden zouden hebben gewerkt. Ze kunnen de kwaliteit van de data, aannames en uitvoering echter niet volledig garanderen en voorspellen de toekomst niet. Een systematisch proces is geen belofte van winst; het biedt vooral structuur om beslissingen, risico en resultaten zorgvuldiger te benaderen."
    ],
  },
  {
    title: "Hoe gebruikt Double Digit Strategies opties?",
    paragraphs: [
      "Double Digit Strategies ontwikkelt systematische beleggingsstrategieën waarin opties worden gebruikt volgens vooraf bepaalde regels. Premie Collector – Signaaldienst richt zich op opties op een index. Deelnemers ontvangen algemene signalen en voeren transacties zelf uit via hun eigen broker. Double Digit Strategies handelt niet namens deelnemers, beheert geen individuele portefeuilles en geeft geen persoonlijk advies op basis van iemands financiële situatie.",
      "De insteek is niet om de volgende marktbeweging perfect te voorspellen of het hoogst mogelijke rendement na te jagen. De nadruk ligt op een herhaalbaar proces, discipline en een realistische verhouding tussen rendement en risico. Een rendementsdoelstelling is nadrukkelijk geen garantie. Resultaten kunnen tegenvallen, er kunnen verliezen optreden en resultaten uit het verleden bieden geen garantie voor de toekomst.",
      "Wie overweegt met opties te beleggen, doet er goed aan eerst de werking van de contracten, mogelijke verliezen en eigen financiële draagkracht te begrijpen. Lees de contractspecificaties en informatie van uw broker zorgvuldig en bepaal zelf of een product en strategie bij uw situatie passen. De informatie op deze pagina is algemeen en educatief, en vormt geen beleggingsadvies of aanbeveling om een specifieke transactie aan te gaan."
    ],
  },
];

export default function WatZijnOptiesPage() {
  return (
    <div className="marketing-content min-h-screen bg-white text-[#172b48]">
      <MarketingHeader current="faq" />
      <main>
        <section className="bg-[#eaf1f3]">
          <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-[5.2%] lg:py-20">
            <p className="mb-4 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
              Inzichten · Opties uitgelegd
            </p>
            <h1 className="max-w-3xl font-serif text-[2.8rem] font-medium leading-[1.02] tracking-[-0.04em] text-[#102746] sm:text-6xl">
              Wat zijn opties?
            </h1>
            <p className="mt-5 max-w-3xl text-[0.98rem] leading-7 text-[#344a64] sm:text-lg sm:leading-8">
              Een heldere uitleg over optiecontracten, callopties en putopties:
              hoe ze werken, waarom beleggers ze gebruiken en welke risico&apos;s
              erbij horen.
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-6 text-[#52657a]">
              Opties bieden veel mogelijkheden, maar zijn geen eenvoudige
              belegging. Begrijp eerst het recht of de verplichting die u
              aangaat, de looptijd en het mogelijke verlies.
            </p>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-[5.2%] lg:py-16">
            <aside className="mb-10 max-w-[880px] border-l-2 border-[#5b9990] bg-[#f7f8f5] px-5 py-5 sm:px-7">
              <h2 className="font-serif text-xl font-medium text-[#102746]">
                Opties in het kort
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#52657a]">
                Een optie is een contract met een looptijd en een afgesproken
                prijs. Een call geeft de koper een recht om te kopen; een put
                geeft een recht om te verkopen. De koper betaalt een premie.
                De verkoper ontvangt die premie, maar neemt een verplichting op
                zich. Afhankelijk van de positie kan het verlies beperkt zijn
                tot de premie of juist veel groter worden.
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
                Verder lezen
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-[#102746]">
                Ontdek de aanpak van Double Digit Strategies
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#52657a]">
                Lees hoe een systematisch proces eruitziet, bekijk Premie
                Collector – Signaaldienst of meld u aan voor meer informatie.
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
