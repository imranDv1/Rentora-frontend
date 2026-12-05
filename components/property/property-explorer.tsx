"use client";

import { useMemo, useState, type FormEvent } from "react";
import { ArrowRight, Search, SlidersHorizontal, X } from "lucide-react";
import { PropertyCard } from "@/components/property/property-card";
import { useRentora } from "@/components/providers/rentora-context";
import {
  emptySearch,
  matchesFilters,
  priceOptions,
  propertyTypeOptions,
  type SearchFilters,
} from "@/lib/search";
import { cn } from "@/lib/utils";

type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

const typeFilters = ["All", "House", "Villa", "Apartment"] as const;

export function PropertyExplorer() {
  const { properties } = useRentora();
  const [filters, setFilters] = useState<SearchFilters>(emptySearch);
  const [sort, setSort] = useState<SortOption>("featured");

  const results = useMemo(() => {
    const filtered = properties.filter((property) =>
      matchesFilters(property, filters),
    );

    return [...filtered].sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        default:
          return Number(b.featured ?? false) - Number(a.featured ?? false);
      }
    });
  }, [properties, filters, sort]);

  const hasActiveFilters =
    filters.type !== "any" ||
    filters.location.trim().length > 0 ||
    filters.price !== "any";

  function update<K extends keyof SearchFilters>(
    key: K,
    value: SearchFilters[K],
  ) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    document
      .getElementById("collection-grid")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="rounded-[22px] border border-border/80 bg-paper p-2 shadow-[0_20px_50px_-40px_rgba(18,33,26,0.45)]"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[1.5fr_1fr_1fr_auto]">
          <label className="flex cursor-text items-center gap-3 rounded-[16px] px-4 py-3 transition-colors hover:bg-[#F5F7FA]/60 xl:border-r xl:border-border/70">
            <Search
              className="size-[17px] shrink-0 text-brand"
              strokeWidth={1.8}
            />
            <span className="min-w-0 flex-1">
              <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                Where
              </span>
              <input
                value={filters.location}
                onChange={(event) => update("location", event.target.value)}
                placeholder="City, neighbourhood, or ZIP"
                className="mt-1 w-full bg-transparent text-[13px] font-medium text-ink outline-none placeholder:font-normal placeholder:text-muted-foreground/75"
              />
            </span>
          </label>

          <label className="flex cursor-pointer items-center rounded-[16px] px-4 py-3 transition-colors hover:bg-[#F5F7FA]/60 xl:border-r xl:border-border/70">
            <span className="min-w-0 flex-1">
              <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                Property type
              </span>
              <select
                value={filters.type}
                onChange={(event) => update("type", event.target.value)}
                className="mt-1 w-full cursor-pointer bg-transparent text-[13px] font-medium text-ink outline-none"
                aria-label="Property type"
              >
                {propertyTypeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </span>
          </label>

          <label className="flex cursor-pointer items-center rounded-[16px] px-4 py-3 transition-colors hover:bg-[#F5F7FA]/60 xl:border-r xl:border-border/70">
            <span className="min-w-0 flex-1">
              <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                Monthly budget
              </span>
              <select
                value={filters.price}
                onChange={(event) =>
                  update("price", event.target.value as SearchFilters["price"])
                }
                className="mt-1 w-full cursor-pointer bg-transparent text-[13px] font-medium text-ink outline-none"
                aria-label="Price range"
              >
                {priceOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </span>
          </label>

          <div className="p-1 md:col-span-2 xl:col-span-1 xl:p-0 xl:pl-2">
            <button
              type="submit"
              className="inline-flex h-[54px] w-full items-center justify-center gap-2 rounded-[15px] bg-brand px-6 text-[12.5px] font-semibold text-white transition-colors hover:bg-brand-deep xl:w-auto xl:min-w-[124px]"
            >
              <Search className="size-4" strokeWidth={2} />
              Search
            </button>
          </div>
        </div>
      </form>

      <div className="mt-8 flex flex-col gap-4 border-b border-border/80 pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="no-scrollbar -mx-1 flex items-center gap-1 overflow-x-auto rounded-full bg-[#F5F7FA] p-1.5"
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
                onClick={() => update("type", type === "All" ? "any" : type)}
                aria-pressed={active}
                className={cn(
                  "shrink-0 rounded-full px-4 py-2 text-[12px] font-semibold transition-all",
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

        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <SlidersHorizontal className="size-3.5" strokeWidth={1.7} />
            <span className="font-semibold text-ink">
              {results.length}
            </span>{" "}
            {results.length === 1 ? "home" : "homes"}
          </span>
          <span className="hidden h-4 w-px bg-border sm:block" />
          <label className="flex items-center gap-2 text-[11px] text-muted-foreground">
            Sort by
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortOption)}
              className="cursor-pointer rounded-full border border-border bg-paper px-3 py-1.5 text-[11px] font-medium text-ink outline-none focus:border-brand"
              aria-label="Sort properties"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="rating">Highest rated</option>
            </select>
          </label>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 pt-4">
          {filters.location.trim() && (
            <span className="rounded-full border border-border bg-paper px-3 py-1.5 text-[11px] text-ink/75">
              &ldquo;{filters.location.trim()}&rdquo;
            </span>
          )}
          {filters.type !== "any" && (
            <span className="rounded-full border border-border bg-paper px-3 py-1.5 text-[11px] text-ink/75">
              {filters.type}
            </span>
          )}
          {filters.price !== "any" && (
            <span className="rounded-full border border-border bg-paper px-3 py-1.5 text-[11px] text-ink/75">
              {
                priceOptions.find((option) => option.value === filters.price)
                  ?.label
              }
            </span>
          )}
          <button
            type="button"
            onClick={() => setFilters(emptySearch)}
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-semibold text-brand transition-colors hover:bg-brand-soft"
          >
            <X className="size-3" strokeWidth={2} />
            Clear all
          </button>
        </div>
      )}

      <div id="collection-grid" className="mt-7 scroll-mt-28">
        {results.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {results.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-[28px] border border-dashed border-border bg-paper px-6 py-20 text-center">
            <span className="inline-flex size-14 items-center justify-center rounded-full bg-[#F5F7FA] text-brand">
              <Search className="size-6" strokeWidth={1.6} />
            </span>
            <h3 className="mt-5  text-3xl text-ink">
              No homes match that search.
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Try widening your budget or searching a nearby neighbourhood.
            </p>
            <button
              type="button"
              onClick={() => setFilters(emptySearch)}
              className="mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-brand px-5 text-[12px] font-semibold text-white transition-colors hover:bg-brand-deep"
            >
              Reset filters
              <ArrowRight className="size-3.5" strokeWidth={2} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
