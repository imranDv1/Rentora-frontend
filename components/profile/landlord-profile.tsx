"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarDays,
  Loader2,
  Mail,
  MapPin,
  Phone,
  SearchX,
} from "lucide-react";
import { fetchPublicLandlord, type PublicLandlordResponse } from "@/lib/api";
import { PropertyCard } from "@/components/property/property-card";
import { initialsFor } from "@/lib/utils";

export function LandlordProfileView({ id }: { id: string }) {
  const [data, setData] = useState<PublicLandlordResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let active = true;

    void (async () => {
      setLoading(true);
      try {
        const result = await fetchPublicLandlord(id);
        if (active) {
          setData(result);
          setMissing(false);
        }
      } catch {
        if (active) {
          setData(null);
          setMissing(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <section className="pb-20 pt-32 sm:pt-36">
        <div className="shell">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            <Loader2
              className="size-4 animate-spin text-brand"
              strokeWidth={2}
            />
            Loading this landlord
          </div>
          <div className="mt-6 animate-pulse space-y-4">
            <div className="h-48 rounded-[26px] bg-muted/60" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((item) => (
                <div
                  key={item}
                  className="h-[360px] rounded-[24px] bg-muted/50"
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (missing || !data) {
    return (
      <section className="pb-20 pt-32 sm:pt-36">
        <div className="shell">
          <div className="mx-auto max-w-lg rounded-[26px] border border-dashed border-border bg-paper px-6 py-16 text-center">
            <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-[#fffef8] text-brand">
              <SearchX className="size-6" strokeWidth={1.6} />
            </span>
            <h1 className="mt-5 text-[2rem] leading-tight text-ink">
              This profile isn&apos;t available.
            </h1>
            <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
              The landlord may have removed their listings, or the link may be
              out of date.
            </p>
            <Link
              href="/properties"
              className="mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-brand px-5 text-[12px] font-semibold text-white transition-colors hover:bg-brand-deep"
            >
              Explore homes
              <ArrowRight className="size-3.5" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const { landlord, properties, stats } = data;
  const memberSince = new Date(landlord.createdAt).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <section className="relative overflow-hidden bg-[#fffef8] pb-10 pt-32 sm:pt-36">
        <div
          className="pointer-events-none absolute -right-32 -top-24 size-[28rem] rounded-full bg-brand/10 blur-[110px]"
          aria-hidden="true"
        />
        <div className="shell relative">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground"
          >
            <Link href="/" className="transition-colors hover:text-brand">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/properties"
              className="transition-colors hover:text-brand"
            >
              Properties
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">{landlord.name}</span>
          </nav>

          <div className="mt-7 flex flex-col gap-6 sm:flex-row sm:items-center">
            {landlord.image ? (
              <Image
                src={landlord.image}
                alt={landlord.name}
                width={112}
                height={112}
                className="size-24 rounded-full object-cover ring-4 ring-paper sm:size-28"
              />
            ) : (
              <span className="flex size-24 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[26px] font-bold text-brand ring-4 ring-paper sm:size-28">
                {initialsFor(landlord.name, landlord.email)}
              </span>
            )}

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-brand">
                  {landlord.role === "admin" ? "Rentora team" : "Landlord"}
                </p>
                {landlord.verified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-soft px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-brand">
                    <BadgeCheck className="size-3" strokeWidth={2} />
                    Verified
                  </span>
                )}
              </div>
              <h1 className="mt-2 text-[clamp(2.2rem,5vw,3.8rem)] leading-[0.98] tracking-[-0.03em] text-ink">
                {landlord.name}
              </h1>
              {landlord.bio && (
                <p className="mt-3 max-w-2xl text-[13px] leading-[1.8] text-muted-foreground">
                  {landlord.bio}
                </p>
              )}
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted-foreground">
                {landlord.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-3.5" strokeWidth={1.8} />
                    {landlord.location}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="size-3.5" strokeWidth={1.8} />
                  Member since {memberSince}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="size-3.5" strokeWidth={1.8} />
                  {stats.published} {stats.published === 1 ? "home" : "homes"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12">
        <div className="shell">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-[1.8rem] leading-tight text-ink">
                    Homes by {landlord.name.split(" ")[0]}
                  </h2>
                  <p className="mt-1 text-[11.5px] text-muted-foreground">
                    Live listings managed by this landlord.
                  </p>
                </div>
                <Link
                  href="/properties"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-paper px-4 text-[11px] font-semibold text-ink transition hover:text-brand"
                >
                  <ArrowLeft className="size-3.5" strokeWidth={1.8} />
                  All homes
                </Link>
              </div>

              {properties.length === 0 ? (
                <div className="mt-6 rounded-[22px] border border-dashed border-border bg-paper px-6 py-14 text-center">
                  <p className="text-[14px] font-semibold text-ink">
                    No live homes yet
                  </p>
                  <p className="mt-1 text-[11.5px] text-muted-foreground">
                    This landlord doesn&apos;t have any published listings right
                    now.
                  </p>
                </div>
              ) : (
                <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {properties.map((property) => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </div>
              )}
            </div>

            <aside className="lg:pt-12">
              <div className="rounded-[22px] border border-border/80 bg-paper p-5 sm:p-6 lg:sticky lg:top-24">
                <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  Contact
                </p>
                <div className="mt-3 space-y-2.5 text-[11.5px] text-muted-foreground">
                  <a
                    href={`mailto:${landlord.email}`}
                    className="flex items-center gap-2 transition-colors hover:text-brand"
                  >
                    <Mail className="size-3.5 shrink-0" strokeWidth={1.8} />
                    <span className="truncate">{landlord.email}</span>
                  </a>
                  {landlord.phone && (
                    <a
                      href={`tel:${landlord.phone}`}
                      className="flex items-center gap-2 transition-colors hover:text-brand"
                    >
                      <Phone className="size-3.5 shrink-0" strokeWidth={1.8} />
                      {landlord.phone}
                    </a>
                  )}
                </div>
                <p className="mt-4 border-t border-border/70 pt-4 text-[10.5px] leading-relaxed text-muted-foreground">
                  Message the landlord from any home page to request a viewing.
                  Your request stays private between you and the landlord.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
