import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Belt from "@/components/Belt";
import Reveal from "@/components/Reveal";
import Lookup from "@/components/Lookup";
import Services from "@/components/Services";
import Process from "@/components/Process";
import ScaleReport from "@/components/ScaleReport";
import Customers from "@/components/Customers";
import Yard from "@/components/Yard";
import Faq from "@/components/Faq";
import PickupForm from "@/components/PickupForm";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main">
        <Hero />
        <Belt />
        <Lookup />
        <Services />
        <Process />
        <ScaleReport />
        <Customers />
        <Yard />
        <Faq />
        <PickupForm />
      </main>

      <Footer />
      <Reveal />
    </>
  );
}
