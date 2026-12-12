import type { Metadata } from "next";
import { LandlordDashboard } from "@/components/landlord/landlord-dashboard";

export const metadata: Metadata = {
  title: "Landlord dashboard — Rentora",
  description:
    "Submit your rental homes for review and track whether each listing is in review or live on Rentora.",
};

export default function LandlordPage() {
  return <LandlordDashboard />;
}
