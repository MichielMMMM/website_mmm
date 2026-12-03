import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Double Digit Strategies | Premie Collector – Signaaldienst",
  description: "Systematische signalen voor opties op de AEX. U voert transacties zelf uit via uw eigen beleggingsrekening.",
  applicationName: "Double Digit Strategies",
  authors: [{ name: "Double Digit Strategies" }],
  creator: "Double Digit Strategies",
  publisher: "Double Digit Strategies",
  category: "finance",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Double Digit Strategies",
    description: "Systematische beleggingsstrategieën voor opties op de AEX.",
    url: siteUrl,
    siteName: "Double Digit Strategies",
    locale: "nl_NL",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Double Digit Strategies",
    description: "Systematische beleggingsstrategieën voor opties op de AEX.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Double Digit Strategies",
    url: siteUrl,
    description:
      "Ontwikkelt systematische beleggingsstrategieën en de Premie Collector Signaaldienst AEX.",
  };

  return (
    <html
      lang="nl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
