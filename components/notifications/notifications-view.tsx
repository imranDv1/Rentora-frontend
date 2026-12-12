"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  Bell,
  Building2,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  Loader2,
  Trash2,
} from "lucide-react";
import {
  fetchNotifications,
  markAllNotificationsRead,
  markNotificationRead,
  type RentoraNotification,
} from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

function iconFor(type: RentoraNotification["type"]) {
  if (type === "property_approved") {
    return (
      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
        <CheckCircle2 className="size-4" strokeWidth={1.8} />
      </span>
    );
  }
  if (type === "property_removed") {
    return (
      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <Trash2 className="size-4" strokeWidth={1.8} />
      </span>
    );
  }
  if (type === "request_status") {
    return (
      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
        <CalendarCheck className="size-4" strokeWidth={1.8} />
      </span>
    );
  }
  return (
    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[#fffef8] text-brand">
      <Building2 className="size-4" strokeWidth={1.8} />
    </span>
  );
}

export function NotificationsView() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [notifications, setNotifications] = useState<RentoraNotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [markingAll, setMarkingAll] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchNotifications();
      setNotifications(data.notifications);
    } catch {
      setError("Could not load your notifications. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isPending) return;
    if (!session?.user) {
      router.replace("/login?next=/notifications");
      return;
    }
    void (async () => {
      await load();
    })();
  }, [isPending, session?.user, router, load]);

  async function handleMarkAll() {
    setMarkingAll(true);
    try {
      await markAllNotificationsRead();
      await load();
    } catch {
      setError("Could not mark notifications as read.");
    } finally {
      setMarkingAll(false);
    }
  }

  async function handleOpen(item: RentoraNotification) {
    if (!item.readAt) {
      setNotifications((current) =>
        current.map((entry) =>
          entry.id === item.id
            ? { ...entry, readAt: new Date().toISOString() }
            : entry,
        ),
      );
      await markNotificationRead(item.id).catch(() => undefined);
    }

    if (
      (item.type === "property_approved" || item.type === "request_status") &&
      item.propertyId
    ) {
      router.push(`/properties/${item.propertyId}`);
    } else if (item.type === "property_submitted") {
      router.push("/admin");
    } else {
      router.push("/landlord");
    }
  }

  const unreadCount = notifications.filter((item) => !item.readAt).length;

  if (isPending || (!session?.user && !error)) {
    return (
      <section className="pb-20 pt-32 sm:pt-36">
        <div className="shell">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            <Loader2
              className="size-4 animate-spin text-brand"
              strokeWidth={2}
            />
            Loading notifications
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="pb-20 pt-32 sm:pt-36">
      <div className="shell max-w-3xl">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground"
        >
          <Link href="/" className="transition-colors hover:text-brand">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink">Notifications</span>
        </nav>

        <div className="mt-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-brand">Inbox</p>
            <h1 className="mt-3 text-[clamp(2.4rem,5vw,3.6rem)] leading-[0.98] tracking-[-0.03em] text-ink">
              Notifications<span className="text-brand">.</span>
            </h1>
            <p className="mt-3 text-[13px] text-muted-foreground">
              Updates about your homes and submissions.
              {unreadCount > 0 && (
                <span className="font-semibold text-ink">
                  {" "}
                  {unreadCount} unread.
                </span>
              )}
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={() => void handleMarkAll()}
              disabled={markingAll}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border bg-paper px-4 text-[12px] font-semibold text-ink transition hover:border-brand/30 disabled:opacity-60"
            >
              {markingAll ? (
                <Loader2 className="size-3.5 animate-spin" strokeWidth={2} />
              ) : (
                <Check className="size-3.5" strokeWidth={2} />
              )}
              Mark all read
            </button>
          )}
        </div>

        {error && (
          <p
            role="alert"
            className="mt-6 rounded-[12px] border border-destructive/20 bg-destructive/5 px-3 py-2 text-[11px] text-destructive"
          >
            {error}
          </p>
        )}

        <div className="mt-8">
          {loading && notifications.length === 0 ? (
            <div className="space-y-3">
              {[0, 1, 2].map((item) => (
                <div
                  key={item}
                  className="h-[88px] animate-pulse rounded-[18px] border border-border/60 bg-muted/40"
                />
              ))}
            </div>
          ) : notifications.length === 0 ? (
            <div className="flex flex-col items-center rounded-[22px] border border-dashed border-border bg-paper/60 px-6 py-16 text-center">
              <span className="inline-flex size-14 items-center justify-center rounded-full bg-[#fffef8] text-brand">
                <Bell className="size-6" strokeWidth={1.6} />
              </span>
              <h2 className="mt-4 text-[1.7rem] text-ink">All caught up</h2>
              <p className="mt-1.5 max-w-[18rem] text-[11.5px] leading-relaxed text-muted-foreground">
                When a submitted home is accepted or removed, you&apos;ll see it
                here — and in your email.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {notifications.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => void handleOpen(item)}
                    className={cn(
                      "flex w-full items-start gap-3.5 rounded-[18px] border p-4 text-left transition",
                      item.readAt
                        ? "border-border/80 bg-paper hover:border-brand/30"
                        : "border-brand/25 bg-brand-soft/40 hover:border-brand/40",
                    )}
                  >
                    {iconFor(item.type)}
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="text-[13.5px] font-semibold text-ink">
                          {item.title}
                        </span>
                        {!item.readAt && (
                          <span className="rounded-full bg-brand px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-white">
                            New
                          </span>
                        )}
                      </span>
                      <span className="mt-1 block text-[12px] leading-relaxed text-muted-foreground">
                        {item.message}
                      </span>
                      <span className="mt-2 flex items-center gap-1 text-[10.5px] text-muted-foreground">
                        <Clock className="size-3" strokeWidth={1.8} />
                        {new Date(item.createdAt).toLocaleString("en-US", {
                          month: "short",
                          day: "numeric",
                          hour: "numeric",
                          minute: "2-digit",
                        })}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
