"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, SearchX, SlidersHorizontal, X } from "lucide-react";
import { PropertyCard } from "@/components/property/property-card";
import { Reveal } from "@/components/motion/reveal";
import { useRentora } from "@/components/providers/rentora-context";
import {
  emptySearch,
  matchesFilters,
  priceRangeLabel,
  type SearchEventDetail,
  type SearchFilters,
} from "@/lib/search";
import { cn } from "@/lib/utils";

const typeFilters = ["All", "House", "Villa", "Apartment"] as const;

export function FeaturedHouses() {
  const { properties } = useRentora();
  const [filters, setFilters] = useState<SearchFilters>(emptySearch);

  useEffect(() => {
    function handleSearch(event: Event) {
      const customEvent = event as CustomEvent<SearchEventDetail>;
      setFilters(customEvent.detail);
    }

    function handleCategory(event: Event) {
      const customEvent = event as CustomEvent<{ type: string }>;
      setFilters({ ...emptySearch, type: customEvent.detail.type });
    }

    window.addEventListener("rentora:search", handleSearch);
    window.addEventListener("rentora:category", handleCategory);

    return () => {
      window.removeEventListener("rentora:search", handleSearch);
      window.removeEventListener("rentora:category", handleCategory);
    };
  }, []);

  const visible = useMemo(
    () => properties.filter((property) => matchesFilters(property, filters)),
    [properties, filters],
  );

  const hasActiveFilters =
    filters.type !== "any" ||
    filters.location.trim().length > 0 ||
    filters.price !== "any";

  function resetFilters() {
    setFilters(emptySearch);
  }

  return (
    <section id="featured" className="relative py-24 sm:py-28 lg:py-32">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-end lg:gap-16">
          <Reveal>
            <p className=" text-brand">Featured residences</p>
            <h2 className="mt-5 max-w-[13ch]  text-[clamp(2.75rem,5.4vw,4.6rem)] leading-[0.98] text-ink">
              Discover your <span className=" text-brand">next home</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:pb-2">
            <p className="max-w-sm text-[14px] leading-[1.8] text-muted-foreground">
              Homes we would happily live in ourselves — inspected in person,
              photographed honestly, and ready for their next chapter.
            </p>
            <Link
              href="/properties"
              className="group mt-5 inline-flex items-center gap-2 border-b border-ink/20 pb-1 text-[12px] font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              View all properties
              <ArrowRight
                className="size-3.5 transition-transform duration-300 "
                strokeWidth={1.9}
              />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-b border-border/80 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="no-scrollbar -mx-1 flex items-center gap-1 overflow-x-auto rounded-full bg-[#F5F7FA]p-1.5"
            role="group"
            aria-label="Filter by property type"
          >
            {typeFilters.map((type) => {
              const active =
                type === "All" ? filters.type === "any" : filters.type === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() =>
                    setFilters((current) => ({
                      ...current,
                      type: type === "All" ? "any" : type,
                    }))
                  }
                  aria-pressed={active}
                  className={cn(
                    "shrink-0 rounded-full px-4 py-2 text-[12px] font-semibold transition-all duration-300",
                    active
                      ? "bg-paper text-ink shadow-[0_2px_8px_-2px_rgba(18,33,26,0.18)]"
                      : "text-muted-foreground hover:text-ink",
                  )}
                >
                  {type === "All" ? "All homes" : type}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
            <SlidersHorizontal className="size-3.5" strokeWidth={1.7} />
            <span>
              <span className="font-semibold text-ink">{visible.length}</span>{" "}
              {visible.length === 1 ? "residence" : "residences"}
            </span>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {hasActiveFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap items-center gap-2 pt-4">
                {filters.location.trim() && (
                  <FilterChip label={`“${filters.location.trim()}”`} />
                )}
                {filters.type !== "any" && <FilterChip label={filters.type} />}
                {filters.price !== "any" && (
                  <FilterChip label={priceRangeLabel(filters.price)} />
                )}
                {filters.moveIn && (
                  <FilterChip
                    label={`Move-in ${new Date(
                      `${filters.moveIn}T12:00:00`,
                    ).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}`}
                  />
                )}
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-semibold text-brand transition-colors hover:bg-brand-soft"
                >
                  <X className="size-3" strokeWidth={2} />
                  Clear all
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {visible.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {visible.map((property, index) => (
              <Reveal
                key={property.id}
                delay={Math.min(index * 0.07, 0.35)}
                className="h-full"
              >
                <PropertyCard property={property} />
              </Reveal>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 flex flex-col items-center justify-center rounded-[28px] border border-dashed border-border bg-paper px-6 py-20 text-center"
          >
            <span className="inline-flex size-14 items-center justify-center rounded-full bg-[#F5F7FA] text-brand">
              <SearchX className="size-6" strokeWidth={1.6} />
            </span>
            <h3 className="mt-5  text-3xl text-ink">
              Nothing quite matches — yet.
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Try a broader location, a different property type, or a wider
              monthly budget.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-brand px-5 text-[12px] font-semibold text-white transition-colors hover:bg-brand-deep"
            >
              Reset search
              <ArrowRight className="size-3.5" strokeWidth={2} />
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}

function FilterChip({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-border bg-paper px-3 py-1.5 text-[11px] font-medium text-ink/75">
      {label}
    </span>
  );
}
