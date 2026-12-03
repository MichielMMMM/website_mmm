import MarketingHomePage from "./%5Fhome/page";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  path: "/",
  title: "Double Digit Strategies | Systematische beleggingsstrategieën",
  description:
    "Double Digit Strategies ontwikkelt beleggingsstrategieën die zijn ontworpen om structureel dubbelcijferige rendementen te realiseren.",
});

export default function HomePage() {
  return <MarketingHomePage />;
}
