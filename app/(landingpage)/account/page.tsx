import type { Metadata } from "next";
import { AccountView } from "@/components/auth/account-view";

export const metadata: Metadata = {
  title: "Your account — Rentora",
  description:
    "Manage your Rentora account, review saved homes, and keep your viewing requests in one place.",
};

export default function AccountPage() {
  return <AccountView />;
}
