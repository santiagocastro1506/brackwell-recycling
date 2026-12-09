import type { Metadata, Viewport } from "next";
import { Big_Shoulders, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brackwell Recycling · Commercial recycling in the Portland metro",
  description:
    "Commercial recycling collection, roll-off containers and a public drop-off yard in North Portland. Every load is weighed, and the monthly scale report is published.",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Brackwell Recycling",
    description:
      "Commercial recycling collection, roll-off containers and a public drop-off yard in North Portland.",
    images: ["/images/bales-on-pallets.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0d1412",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bigShoulders.variable} ${plexSans.variable} ${plexMono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
