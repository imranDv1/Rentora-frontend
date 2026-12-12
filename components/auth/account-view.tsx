"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Bell,
  Building2,
  CheckCircle2,
  Heart,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { becomeLandlord } from "@/lib/api";
import { useRentora } from "@/components/providers/rentora-context";
import { authClient } from "@/lib/auth-client";
import { initialsFor } from "@/lib/utils";

export function AccountView() {
  const router = useRouter();
  const { savedCount, setSavedOpen } = useRentora();
  const { data: session, isPending, refetch } = authClient.useSession();
  const [signingOut, setSigningOut] = useState(false);
  const [becomingLandlord, setBecomingLandlord] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const user = session?.user;
  const role = (user as { role?: string | null } | undefined)?.role ?? "user";
  const isAdmin = role === "admin";
  const isLandlord = role === "landlord" || isAdmin;
  const roleLabel =
    role === "admin" ? "Admin" : role === "landlord" ? "Landlord" : "Renter";

  useEffect(() => {
    if (!isPending && !user) {
      router.replace("/login?next=/account");
    }
  }, [isPending, user, router]);

  async function handleBecomeLandlord() {
    setError(null);
    setBecomingLandlord(true);
    try {
      await becomeLandlord();
      await refetch();
      router.push("/landlord");
    } catch {
      setBecomingLandlord(false);
      setError("Could not switch your account to landlord. Please try again.");
    }
  }

  async function handleSignOut() {
    setError(null);
    setSigningOut(true);

    const { error: signOutError } = await authClient.signOut();

    if (signOutError) {
      setSigningOut(false);
      setError("Could not sign out. Please try again.");
      return;
    }

    await refetch();
    router.replace("/");
    router.refresh();
  }

  if (isPending || !user) {
    return (
      <section className="pb-20 pt-32 sm:pt-36">
        <div className="shell">
          <div className="animate-pulse rounded-[26px] border border-border/80 bg-paper p-8">
            <div className="size-16 rounded-full bg-muted" />
            <div className="mt-6 h-9 w-56 rounded-xl bg-muted" />
            <div className="mt-3 h-3 w-72 rounded-full bg-muted/70" />
            <div className="mt-8 h-24 w-full rounded-2xl bg-muted/60" />
          </div>
          <p className="mt-4 text-center text-[11.5px] text-muted-foreground">
            {isPending ? "Loading your account…" : "Taking you to sign in…"}
          </p>
        </div>
      </section>
    );
  }

  const firstName = user.name?.split(" ")[0] ?? "there";
  const joined = new Date(user.createdAt).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <section className="relative overflow-hidden bg-[#fffef8] pb-12 pt-32 sm:pt-36">
        <div
          className="pointer-events-none absolute -right-32 -top-24 size-[32rem] rounded-full bg-brand/10 blur-[110px]"
          aria-hidden="true"
        />
        <div className="shell relative">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground"
          >
            <Link href="/" className="transition-colors hover:text-brand">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">Account</span>
          </nav>

          <div className="mt-7">
            <p className="text-brand">Your account</p>
            <h1 className="mt-4 text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.95] tracking-[-0.03em] text-ink">
              Hey, {firstName}
              <span className="text-brand">.</span>
            </h1>
            <p className="mt-4 max-w-lg text-[13.5px] leading-[1.8] text-muted-foreground">
              Your saved homes, viewing requests, and account details — all in
              one calm place.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="shell grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <div className="rounded-[26px] border border-border/80 bg-paper p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-5">
              <div className="flex items-center gap-4">
                {user.image ? (
                  <Image
                    src={user.image}
                    alt={user.name || "Your profile photo"}
                    width={64}
                    height={64}
                    className="size-16 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[17px] font-bold text-brand">
                    {initialsFor(user.name, user.email)}
                  </span>
                )}
                <div>
                  <h2 className="text-[1.75rem] leading-tight tracking-[-0.02em] text-ink">
                    {user.name || "Rentora member"}
                  </h2>
                  <p className="mt-1 flex items-center gap-1.5 text-[12px] text-muted-foreground">
                    <Mail className="size-3.5" strokeWidth={1.8} />
                    {user.email}
                  </p>
                </div>
              </div>

              {user.emailVerified ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-brand">
                  <CheckCircle2 className="size-3.5" strokeWidth={2} />
                  Verified
                </span>
              ) : null}
            </div>

            <dl className="mt-8 grid gap-4 border-t border-border/80 pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-[9px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
                  Member since
                </dt>
                <dd className="mt-1.5 text-[13px] font-semibold text-ink">
                  {joined}
                </dd>
              </div>
              <div>
                <dt className="text-[9px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
                  Account type
                </dt>
                <dd className="mt-1.5 text-[13px] font-semibold text-ink">
                  {roleLabel}
                </dd>
              </div>
              <div>
                <dt className="text-[9px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
                  Sign-in method
                </dt>
                <dd className="mt-1.5 text-[13px] font-semibold text-ink">
                  Email code or Google
                </dd>
              </div>
            </dl>

            {error && (
              <p
                role="alert"
                className="mt-6 rounded-[12px] border border-destructive/20 bg-destructive/5 px-3 py-2 text-[11px] text-destructive"
              >
                {error}
              </p>
            )}

            <div className="mt-8 grid gap-3 sm:grid-cols-2 [&>*]:w-full">
              <button
                type="button"
                onClick={() => setSavedOpen(true)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand px-5 text-[12px] font-semibold text-white transition-colors hover:bg-brand-deep"
              >
                <Heart className="size-4" strokeWidth={1.8} />
                View saved homes
                {savedCount > 0 && (
                  <span className="rounded-full bg-white/15 px-1.5 py-0.5 text-[10px] font-bold">
                    {savedCount}
                  </span>
                )}
              </button>
              {isLandlord ? (
                <Link
                  href="/landlord"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-brand/25 bg-brand-soft px-5 text-[12px] font-semibold text-brand transition-colors hover:bg-brand/10"
                >
                  <Building2 className="size-4" strokeWidth={1.8} />
                  Landlord dashboard
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => void handleBecomeLandlord()}
                  disabled={becomingLandlord}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-brand/25 bg-brand-soft px-5 text-[12px] font-semibold text-brand transition-colors hover:bg-brand/10 disabled:opacity-60"
                >
                  {becomingLandlord ? (
                    <Loader2
                      className="size-3.5 animate-spin"
                      strokeWidth={2}
                    />
                  ) : (
                    <Building2 className="size-4" strokeWidth={1.8} />
                  )}
                  {becomingLandlord ? "Switching" : "List a home"}
                </button>
              )}
              <Link
                href="/profile"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-paper px-5 text-[12px] font-semibold text-ink/70 transition-colors hover:bg-[#fffef8]"
              >
                <UserRound className="size-4" strokeWidth={1.8} />
                Edit profile
              </Link>
              <Link
                href="/notifications"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-paper px-5 text-[12px] font-semibold text-ink/70 transition-colors hover:bg-[#fffef8]"
              >
                <Bell className="size-4" strokeWidth={1.8} />
                Notifications
              </Link>
              {isAdmin && (
                <Link
                  href="/admin"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-brand/25 bg-brand-soft px-5 text-[12px] font-semibold text-brand transition-colors hover:bg-brand/10"
                >
                  <LayoutDashboard className="size-4" strokeWidth={1.8} />
                  Admin dashboard
                </Link>
              )}
              <button
                type="button"
                onClick={handleSignOut}
                disabled={signingOut}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-paper px-5 text-[12px] font-semibold text-ink/70 transition-colors hover:bg-[#fffef8] disabled:opacity-60"
              >
                {signingOut ? (
                  <Loader2 className="size-3.5 animate-spin" strokeWidth={2} />
                ) : (
                  <LogOut className="size-3.5" strokeWidth={1.8} />
                )}
                {signingOut ? "Signing out" : "Sign out"}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <Link
              href="/properties"
              className="group rounded-[22px] border border-border/80 bg-[#fffef8]/60 p-6 transition-colors hover:border-brand/30 hover:bg-brand-soft/40"
            >
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-brand-soft text-brand">
                <Sparkles className="size-4" strokeWidth={1.8} />
              </span>
              <p className="mt-4 text-[15px] font-semibold text-ink">
                Ready for your next place?
              </p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
                Browse the full collection of verified rental homes.
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-brand">
                Explore homes
                <ArrowRight
                  className="size-3.5 transition-transform group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </span>
            </Link>

            <div className="rounded-[22px] border border-border/80 bg-paper p-6">
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-[#fffef8] text-brand">
                <ShieldCheck className="size-4" strokeWidth={1.8} />
              </span>
              <p className="mt-4 text-[13px] font-semibold text-ink">
                Secure by default
              </p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
                Rentora never stores passwords. Sign-in codes expire in five
                minutes, and your session stays tied to this device.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
