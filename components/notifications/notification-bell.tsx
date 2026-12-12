"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import { fetchNotifications } from "@/lib/api";
import { cn } from "@/lib/utils";

export function NotificationBell() {
  const pathname = usePathname();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    let active = true;

    void (async () => {
      try {
        const data = await fetchNotifications();
        if (active) setUnreadCount(data.unreadCount);
      } catch {
        if (active) setUnreadCount(0);
      }
    })();

    return () => {
      active = false;
    };
  }, [pathname]);

  return (
    <Link
      href="/notifications"
      aria-label={`Notifications (${unreadCount} unread)`}
      className={cn(
        "relative inline-flex size-10 items-center justify-center rounded-full text-ink/65 transition hover:bg-ink/5 hover:text-ink",
      )}
    >
      <Bell className="size-[18px]" strokeWidth={1.7} />
      {unreadCount > 0 && (
        <span
          aria-hidden="true"
          className="absolute right-1 top-1 flex size-[17px] items-center justify-center rounded-full bg-brand text-[9px] font-bold text-white"
        >
          {unreadCount > 9 ? "9+" : unreadCount}
        </span>
      )}
    </Link>
  );
}
