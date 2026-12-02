import type { Metadata } from "next";
import Image from "next/image";
import { ContactEmailButton } from "@/components/contact-email-button";

export const metadata: Metadata = {
  title: "Website in ontwikkeling | Double Digit Strategies",
  description: "De website van Double Digit Strategies is momenteel in ontwikkeling.",
  robots: { index: false, follow: false },
};

export default function UnderConstructionPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#edf4f2] px-5 py-12 text-[#172b48]">
      <section className="w-full max-w-xl rounded-lg border border-[#dce5e1] bg-white px-7 py-10 text-center shadow-[0_16px_50px_rgba(23,43,72,0.06)] sm:px-10 sm:py-12">
        <Image
          src="/logo/logo1.0.png"
          alt="Double Digit Strategies"
          width={1536}
          height={1024}
          priority
          className="mx-auto h-16 w-24 object-contain"
        />
        <p className="mt-6 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-[#5b9990]">
          Binnenkort online
        </p>
        <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-[#102746] sm:text-5xl">
          Website in ontwikkeling
        </h1>
        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#52657a]">
          We werken aan de website van Double Digit Strategies. Binnenkort vindt u hier meer informatie over onze systematische beleggingsstrategieën.
        </p>
        <ContactEmailButton
          className="mt-7 inline-flex items-center justify-center rounded-md bg-[#5b9990] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4b877f]"
        >
          Neem contact op
        </ContactEmailButton>
      </section>
    </main>
  );
}
