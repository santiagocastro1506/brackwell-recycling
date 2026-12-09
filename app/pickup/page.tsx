import type { Metadata } from "next";
import Faq from "@/components/Faq";
import PickupForm from "@/components/PickupForm";

export const metadata: Metadata = {
  title: "Request a pickup",
  description:
    "Tell Brackwell Recycling what you need collected and where. A route planner calls back within one working day with a container recommendation and a price.",
};

export default function PickupPage() {
  return (
    <>
      <PickupForm page />
      <Faq />
    </>
  );
}
