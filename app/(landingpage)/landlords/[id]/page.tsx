import type { Metadata } from "next";
import { LandlordProfileView } from "@/components/profile/landlord-profile";

export const instant = false;

export const metadata: Metadata = {
  title: "Landlord profile — Rentora",
  description:
    "Meet the landlord behind the home and browse the other rentals they manage on Rentora.",
};

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function LandlordProfilePage({ params }: PageProps) {
  const { id } = await params;

  return <LandlordProfileView id={id} />;
}
