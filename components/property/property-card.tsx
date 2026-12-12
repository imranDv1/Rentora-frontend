"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Bath,
  BedDouble,
  Heart,
  MapPin,
  Ruler,
  Star,
} from "lucide-react";
import { useRentora } from "@/components/providers/rentora-context";
import { formatPrice, type Property } from "@/lib/properties";
import { cn } from "@/lib/utils";

export function PropertyCard({ property }: { property: Property }) {
  const { toggleSaved, isSaved } = useRentora();
  const saved = isSaved(property.id);

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-[24px] border border-border/80 bg-paper shadow-[0_2px_10px_-4px_rgba(24,33,28,0.08)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-zinc-200">
        <Image
          src={property.images[0]}
          alt={`${property.title} in ${property.location.city}`}
          fill
          quality={82}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/5"
          aria-hidden="true"
        />

        <div className="pointer-events-none absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-white/25 bg-white/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.15em] text-ink shadow-sm backdrop-blur-md">
            {property.type}
          </span>
          {property.featured && (
            <span className="rounded-full border border-white/15 bg-ink/35 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.13em] text-white/90 backdrop-blur-md">
              Featured
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleSaved(property.id)}
          aria-label={
            saved
              ? `Remove ${property.title} from saved homes`
              : `Save ${property.title}`
          }
          aria-pressed={saved}
          className={cn(
            "absolute right-3.5 top-3.5 z-20 inline-flex size-9 items-center justify-center rounded-full border shadow-sm backdrop-blur-md",
            saved
              ? "border-brand/20 bg-white text-brand"
              : "border-white/30 bg-white/85 text-ink/60",
          )}
        >
          <Heart
            className="size-[15px]"
            strokeWidth={1.8}
            fill={saved ? "currentColor" : "none"}
          />
        </button>

        <div className="pointer-events-none absolute inset-x-3.5 bottom-3.5 flex items-end justify-between gap-2">
          <span className="inline-flex items-baseline gap-1 rounded-full bg-white/95 px-3 py-1.5 text-[14px] font-bold tracking-[-0.01em] text-ink shadow-sm backdrop-blur">
            {formatPrice(property.price)}
            <span className="text-[10px] font-medium text-muted-foreground">
              /mo
            </span>
          </span>
          {property.tag && (
            <span className="rounded-full border border-white/20 bg-ink/40 px-2.5 py-1 text-[9px] font-semibold tracking-[0.05em] text-white/90 backdrop-blur-md">
              {property.tag}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[18px] font-semibold leading-snug tracking-[-0.02em] text-ink">
            {property.title}
          </h3>
          <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full bg-[#fffef8]px-2 py-1 text-[11px] font-semibold text-ink">
            <Star
              className="size-3 fill-gold text-gold"
              strokeWidth={1}
              aria-hidden="true"
            />
            {property.rating.toFixed(1)}
          </span>
        </div>

        <p className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-muted-foreground">
          <MapPin className="size-3.5 shrink-0" strokeWidth={1.7} />
          {property.location.neighborhood}, {property.location.city}
          <span className="text-muted-foreground/50">·</span>
          <span className="text-muted-foreground/80">
            {property.reviews} reviews
          </span>
        </p>

        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border/70 pt-4 text-[11.5px] font-medium text-ink/70">
          <span className="inline-flex items-center gap-1.5">
            <BedDouble className="size-3.5 text-brand/80" strokeWidth={1.7} />
            {property.beds} beds
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Bath className="size-3.5 text-brand/80" strokeWidth={1.7} />
            {property.baths} baths
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Ruler className="size-3.5 text-brand/80" strokeWidth={1.7} />
            {property.area} m²
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3.5">
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-brand">
            <BadgeCheck className="size-3.5" strokeWidth={1.8} />
            Verified listing
          </span>
          <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-ink">
            View details
            <ArrowUpRight className="size-3.5" strokeWidth={2} />
          </span>
        </div>
      </div>

      <Link
        href={`/properties/${property.id}`}
        aria-label={`View details for ${property.title}`}
        className="absolute inset-0 z-10 rounded-[24px] outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
      />
    </article>
  );
}
