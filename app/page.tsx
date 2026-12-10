import CallToAction from "@/components/CallToAction";
import Customers from "@/components/Customers";
import Hero from "@/components/Hero";
import Lookup from "@/components/Lookup";
import Process from "@/components/Process";
import ScaleReport from "@/components/ScaleReport";
import Services from "@/components/Services";
import YardStrip from "@/components/YardStrip";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Lookup />
      <Services />
      <Process />
      <ScaleReport />
      <Customers />
      <YardStrip />
      <CallToAction />
    </>
  );
}
