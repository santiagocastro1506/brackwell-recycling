import type { Metadata, Viewport } from "next";
import { Big_Shoulders, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import ScrollTop from "@/components/ScrollTop";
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

const description =
  "Commercial recycling collection, roll-off containers and a public drop-off yard in North Portland. Every load is weighed, and the monthly scale report is published.";

export const metadata: Metadata = {
  metadataBase: new URL("https://brackwell-recycling.vercel.app"),
  title: {
    default: "Brackwell Recycling · Commercial recycling in the Portland metro",
    template: "%s · Brackwell Recycling",
  },
  description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Brackwell Recycling",
    title: "Brackwell Recycling",
    description,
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
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
        <ScrollTop />
      </body>
    </html>
  );
}
