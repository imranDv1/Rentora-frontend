import type { Metadata } from "next";
import { NotificationsView } from "@/components/notifications/notifications-view";

export const metadata: Metadata = {
  title: "Notifications — Rentora",
  description:
    "See updates about your submitted homes and Rentora account in one place.",
};

export default function NotificationsPage() {
  return <NotificationsView />;
}
