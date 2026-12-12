"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import {
  ArrowUpRight,
  Bell,
  Building2,
  Heart,
  LayoutDashboard,
  LogIn,
  Menu,
  Search,
  X,
} from "lucide-react";
import { NotificationBell } from "@/components/notifications/notification-bell";
import { BrandLogo } from "@/components/brand-logo";
import { useRentora } from "@/components/providers/rentora-context";
import { authClient } from "@/lib/auth-client";
import { cn, initialsFor } from "@/lib/utils";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Explore Houses", href: "/properties" },
  { label: "About Us", href: "#why-rentora" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { savedCount, setSavedOpen } = useRentora();
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const isAdmin =
    (user as { role?: string | null } | undefined)?.role === "admin";
  const isLandlord =
    (user as { role?: string | null } | undefined)?.role === "landlord" ||
    isAdmin;
  const firstName = user?.name?.split(" ")[0] ?? "Account";
  const userInitials = initialsFor(user?.name, user?.email);

  const isHome = pathname === "/";
  const transparent = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const sectionHref = (hash: string) => (isHome ? hash : `/${hash}`);

  function focusSearch() {
    setMenuOpen(false);
    if (!isHome) {
      router.push("/#hero-search");
      return;
    }
    document
      .getElementById("hero-search")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => {
      document.getElementById("hero-location")?.focus({ preventScroll: true });
    }, 480);
  }

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          transparent
            ? "bg-transparent"
            : "border-b border-border/70 bg-background/85 shadow-[0_1px_0_rgba(24,33,28,0.03)] backdrop-blur-xl supports-[backdrop-filter]:bg-background/75",
        )}
      >
        <div
          className={cn(
            "shell flex items-center justify-between gap-5 transition-[height] duration-500",
            scrolled ? "h-[72px]" : "h-[88px]",
          )}
        >
          <Link
            href="/"
            className="rounded-lg outline-offset-4"
            aria-label="Rentora home"
          >
            <BrandLogo variant={transparent ? "light" : "dark"} />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href === "#home" ? "/" : sectionHref(item.href)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors",
                  transparent
                    ? "text-white/75 hover:bg-white/10 hover:text-white"
                    : "text-ink/65 hover:bg-ink/[0.045] hover:text-ink",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-1.5">
            <button
              type="button"
              onClick={focusSearch}
              aria-label="Search homes"
              className={cn(
                "inline-flex size-10 items-center justify-center rounded-full transition-colors",
                transparent
                  ? "text-white/85 hover:bg-white/10 hover:text-white"
                  : "text-ink/65 hover:bg-ink/5 hover:text-ink",
              )}
            >
              <Search className="size-[18px]" strokeWidth={1.7} />
            </button>

            <button
              type="button"
              onClick={() => setSavedOpen(true)}
              aria-label={`Saved homes (${savedCount})`}
              className={cn(
                "relative inline-flex size-10 items-center justify-center rounded-full transition-colors",
                transparent
                  ? "text-white/85 hover:bg-white/10 hover:text-white"
                  : "text-ink/65 hover:bg-ink/5 hover:text-ink",
              )}
            >
              <Heart className="size-[18px]" strokeWidth={1.7} />
              {savedCount > 0 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute right-1 top-1 flex size-[17px] items-center justify-center rounded-full bg-brand text-[9px] font-bold text-white",
                    transparent && "ring-2 ring-white/20",
                  )}
                >
                  {savedCount}
                </span>
              )}
            </button>

            <span
              aria-hidden="true"
              className={cn(
                "mx-1 hidden h-5 w-px sm:block",
                transparent ? "bg-white/20" : "bg-border",
              )}
            />

            {user ? (
              <>
                <NotificationBell />
                {isLandlord && (
                  <Link
                    href="/landlord"
                    aria-label="Open landlord dashboard"
                    className={cn(
                      "hidden h-10 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold transition-colors sm:inline-flex",
                      transparent
                        ? "text-white/85 hover:bg-white/10 hover:text-white"
                        : "text-ink/70 hover:bg-ink/5 hover:text-ink",
                    )}
                  >
                    <Building2 className="size-3.5" strokeWidth={1.8} />
                    My homes
                  </Link>
                )}
                {isAdmin && (
                  <Link
                    href="/admin"
                    aria-label="Open admin dashboard"
                    className={cn(
                      "hidden h-10 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold transition-colors sm:inline-flex",
                      transparent
                        ? "text-white/85 hover:bg-white/10 hover:text-white"
                        : "text-ink/70 hover:bg-ink/5 hover:text-ink",
                    )}
                  >
                    <LayoutDashboard className="size-3.5" strokeWidth={1.8} />
                    Admin
                  </Link>
                )}

                <Link
                  href="/account"
                  aria-label={`Open account for ${user.name}`}
                  className={cn(
                    "hidden h-10 items-center gap-2 rounded-full pl-1.5 pr-3.5 text-[13px] font-semibold transition-colors sm:inline-flex",
                    transparent
                      ? "text-white/85 hover:bg-white/10 hover:text-white"
                      : "text-ink/75 hover:bg-ink/5 hover:text-ink",
                  )}
                >
                  {user.image ? (
                    <Image
                      src={user.image}
                      alt={user.name || "Your profile photo"}
                      width={28}
                      height={28}
                      className="size-7 rounded-full object-cover"
                    />
                  ) : (
                    <span
                      className={cn(
                        "flex size-7 items-center justify-center rounded-full bg-brand-soft text-[10px] font-bold text-brand",
                        transparent && "bg-white/15 text-white",
                      )}
                    >
                      {userInitials}
                    </span>
                  )}
                  <span className="max-w-[7.5rem] truncate">{firstName}</span>
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className={cn(
                    "hidden h-10 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold transition-colors sm:inline-flex",
                    transparent
                      ? "text-white/85 hover:bg-white/10 hover:text-white"
                      : "text-ink/70 hover:bg-ink/5 hover:text-ink",
                  )}
                >
                  <LogIn className="size-3.5 sm:hidden" strokeWidth={1.8} />
                  Log in
                </Link>

                <Link
                  href="/signup"
                  className={cn(
                    "hidden h-10 items-center gap-1.5 rounded-full bg-brand px-5 text-[13px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(11,66,52,0.9)] transition-all hover:bg-brand-deep active:scale-[0.98] sm:inline-flex",
                    transparent && "ring-1 ring-white/20",
                  )}
                >
                  Sign Up
                  <ArrowUpRight className="size-3.5" strokeWidth={2} />
                </Link>
              </>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className={cn(
                "ml-0.5 inline-flex size-10 items-center justify-center rounded-full transition-colors lg:hidden",
                transparent
                  ? "text-white hover:bg-white/10"
                  : "text-ink hover:bg-ink/5",
              )}
            >
              <Menu className="size-5" strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </header>

      <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
        <Dialog.Portal>
          <Dialog.Backdrop
            className={cn(
              "fixed inset-0 z-[60] bg-ink/45 backdrop-blur-sm transition-opacity duration-300",
              "data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
            )}
          />
          <Dialog.Popup
            className={cn(
              "fixed inset-0 z-[61] flex flex-col overflow-y-auto bg-background outline-none",
              "transition duration-300 ease-out",
              "data-[starting-style]:translate-y-4 data-[starting-style]:opacity-0 data-[ending-style]:translate-y-4 data-[ending-style]:opacity-0",
            )}
          >
            <Dialog.Title className="sr-only">Site navigation</Dialog.Title>

            <div className="shell flex h-[88px] shrink-0 items-center justify-between">
              <Link href="/" onClick={() => setMenuOpen(false)}>
                <BrandLogo />
              </Link>
              <Dialog.Close
                aria-label="Close menu"
                className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-paper text-ink transition hover:bg-[#fffef8]"
              >
                <X className="size-5" strokeWidth={1.7} />
              </Dialog.Close>
            </div>

            <div className="shell flex flex-1 flex-col pb-10 pt-2">
              <nav aria-label="Mobile" className="flex flex-col">
                {navigation.map((item, index) => (
                  <Link
                    key={item.label}
                    href={item.href === "#home" ? "/" : sectionHref(item.href)}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-center justify-between border-b border-border/80 py-5"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="text-[10px] font-semibold tracking-[0.18em] text-muted-foreground">
                        0{index + 1}
                      </span>
                      <span className=" text-[2rem] leading-none tracking-[-0.02em] text-ink transition-colors group-hover:text-brand">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="size-5 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                      strokeWidth={1.6}
                    />
                  </Link>
                ))}
              </nav>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setSavedOpen(true);
                  }}
                  className="flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-paper text-sm font-semibold text-ink"
                >
                  <Heart className="size-4" strokeWidth={1.8} />
                  Saved homes
                  <span className="rounded-full bg-brand-soft px-1.5 py-0.5 text-[10px] font-bold text-brand">
                    {savedCount}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={focusSearch}
                  className="flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-paper text-sm font-semibold text-ink"
                >
                  <Search className="size-4" strokeWidth={1.8} />
                  Search
                </button>
                {user ? (
                  <>
                    <Link
                      href="/notifications"
                      onClick={() => setMenuOpen(false)}
                      className="col-span-2 flex h-12 items-center justify-center gap-2.5 rounded-full border border-border bg-paper px-4 text-sm font-semibold text-ink"
                    >
                      <Bell className="size-4" strokeWidth={1.8} />
                      Notifications
                    </Link>
                    {isLandlord && (
                      <Link
                        href="/landlord"
                        onClick={() => setMenuOpen(false)}
                        className="col-span-2 flex h-12 items-center justify-center gap-2.5 rounded-full border border-border bg-paper px-4 text-sm font-semibold text-ink"
                      >
                        <Building2 className="size-4" strokeWidth={1.8} />
                        Landlord dashboard
                      </Link>
                    )}
                    {isAdmin && (
                      <Link
                        href="/admin"
                        onClick={() => setMenuOpen(false)}
                        className="col-span-2 flex h-12 items-center justify-center gap-2.5 rounded-full border border-border bg-paper px-4 text-sm font-semibold text-ink"
                      >
                        <LayoutDashboard className="size-4" strokeWidth={1.8} />
                        Admin dashboard
                      </Link>
                    )}
                    <Link
                      href="/account"
                      onClick={() => setMenuOpen(false)}
                      className="col-span-2 flex h-12 items-center justify-center gap-2.5 rounded-full bg-brand px-4 text-sm font-semibold text-white"
                    >
                      <span className="flex size-6 items-center justify-center rounded-full bg-white/15 text-[10px] font-bold text-white">
                        {userInitials}
                      </span>
                      <span className="max-w-[14rem] truncate">
                        {firstName}&apos;s account
                      </span>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={() => setMenuOpen(false)}
                      className="flex h-12 items-center justify-center rounded-full border border-border bg-paper text-sm font-semibold text-ink"
                    >
                      Log in
                    </Link>
                    <Link
                      href="/signup"
                      onClick={() => setMenuOpen(false)}
                      className="flex h-12 items-center justify-center gap-1.5 rounded-full bg-brand text-sm font-semibold text-white"
                    >
                      Sign Up
                      <ArrowUpRight className="size-4" strokeWidth={2} />
                    </Link>
                  </>
                )}
              </div>

              <div className="mt-auto pt-10">
                <p className="text-[11px] leading-relaxed tracking-wide text-muted-foreground">
                  Curated rental homes across the United States.
                  <br />
                  Verified in person. Managed with care.
                </p>
              </div>
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
