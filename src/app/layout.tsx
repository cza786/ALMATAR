import type { Metadata } from "next";
import { Montserrat, Inter, Oswald } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://almatar-oilfield.com"),
  title: "ALMATAR — Integrated Oilfield & Projects Management | Syria",
  description: "ALMATAR provides specialized onshore oilfield services in Syria (Damascus & Qamishli), including coiled tubing, nitrogen pumping, stimulation, well intervention, slickline, drilling, wellhead maintenance, and construction logistics.",
  keywords: [
    "ALMATAR",
    "ALMATAR Integrated Oilfield",
    "Oilfield Services Syria",
    "Damascus Oilfield Services",
    "Qamishli Oilfield Services",
    "Coiled Tubing Syria",
    "Nitrogen Pumping Syria",
    "Well Intervention Syria",
    "Slickline Services Syria",
    "Drilling and Workover Syria",
    "Wellhead Maintenance Syria",
    "SYR OPCO Services",
    "Onshore Oilfield Syria"
  ],
  authors: [{ name: "ALMATAR Integrated Oilfield & Projects Management" }],
  openGraph: {
    title: "ALMATAR — Integrated Oilfield & Projects Management",
    description: "Leading specialized onshore oilfield services provider in Syria (Damascus / Qamishli). Coiled tubing, nitrogen pumping, stimulation, wellhead & slickline services.",
    url: "https://almatar-oilfield.com",
    siteName: "ALMATAR Oilfield Services",
    images: [
      {
        url: "/images/hero-oilfield-sunset.jpg",
        width: 1200,
        height: 630,
        alt: "ALMATAR Oilfield Services Operations in Syria",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "ALMATAR Integrated Oilfield & Projects Management",
    "url": "https://almatar-oilfield.com",
    "logo": "https://almatar-oilfield.com/images/hero-oilfield-sunset.jpg",
    "description": "ALMATAR provides specialized onshore oilfield services in Syria (Damascus & Qamishli), including coiled tubing, nitrogen pumping, stimulation, well intervention, slickline, drilling, and project management.",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "SY",
      "addressLocality": "Damascus / Qamishli"
    },
    "telephone": ["+96352426915", "+963939822415", "+963931407723"],
    "sameAs": []
  };

  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${inter.variable} ${oswald.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-white text-[#0a0a0a] font-inter antialiased min-h-screen flex flex-col overflow-x-hidden pt-24">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
