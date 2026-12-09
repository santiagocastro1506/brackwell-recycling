import type { Metadata } from "next";
import CallToAction from "@/components/CallToAction";
import Lookup from "@/components/Lookup";
import MaterialList from "@/components/MaterialList";

export const metadata: Metadata = {
  title: "What we accept",
  description:
    "Search 27 materials to see whether Brackwell Recycling takes them, how to prepare them, and where else they should go.",
};

export default function AcceptedPage() {
  return (
    <>
      <Lookup page />
      <MaterialList />
      <CallToAction title="Have something that isn’t on the list? Ask before you load it." />
    </>
  );
}
