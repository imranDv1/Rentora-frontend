import type { Metadata } from "next";
import { ProfileEditor } from "@/components/profile/profile-editor";

export const metadata: Metadata = {
  title: "Your profile — Rentora",
  description:
    "Update your photo, name, bio, and contact details so landlords and renters know who they are working with.",
};

export default function ProfilePage() {
  return <ProfileEditor />;
}
