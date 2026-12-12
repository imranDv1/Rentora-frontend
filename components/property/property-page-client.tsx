"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, SearchX } from "lucide-react";
import { PropertyDetails } from "@/components/property/property-details";
import { fetchProperty } from "@/lib/api";
import type { Property } from "@/lib/properties";

type Props = {
  slug: string;
  initialProperty?: Property;
};

/**
 * The server page can prerender known seed slugs. This client layer refreshes
 * the listing from the API so admin edits appear immediately, and it also
 * resolves slugs created after the last build.
 */
export function PropertyPageClient({ slug, initialProperty }: Props) {
  const [property, setProperty] = useState<Property | undefined>(
    initialProperty,
  );
  const [loading, setLoading] = useState(!initialProperty);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const data = await fetchProperty(slug);
        if (active) {
          setProperty(data);
          setMissing(false);
        }
      } catch {
        if (active) setMissing(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, [slug]);

  if (property) {
    return <PropertyDetails property={property} />;
  }

  if (loading) {
    return (
      <section className="pb-20 pt-32 sm:pt-36">
        <div className="shell">
          <div className="animate-pulse overflow-hidden rounded-[26px] border border-border/80 bg-paper">
            <div className="aspect-[16/9] bg-muted" />
            <div className="p-6 sm:p-8">
              <div className="h-3 w-24 rounded-full bg-muted/70" />
              <div className="mt-4 h-10 w-2/3 rounded-xl bg-muted" />
              <div className="mt-3 h-3 w-1/2 rounded-full bg-muted/70" />
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                <div className="h-20 rounded-2xl bg-muted/60" />
                <div className="h-20 rounded-2xl bg-muted/60" />
                <div className="h-20 rounded-2xl bg-muted/60" />
              </div>
            </div>
          </div>
          <p className="mt-4 text-center text-[11.5px] text-muted-foreground">
            Loading this home…
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="pb-20 pt-32 sm:pt-36">
      <div className="shell">
        <div className="mx-auto max-w-lg rounded-[26px] border border-dashed border-border bg-paper px-6 py-16 text-center">
          <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-[#fffef8] text-brand">
            <SearchX className="size-6" strokeWidth={1.6} />
          </span>
          <h1 className="mt-5 text-[2rem] leading-tight text-ink">
            {missing ? "This home is no longer available." : "Home not found."}
          </h1>
          <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
            The listing may have been removed or the link may be out of date.
            Browse the current collection instead.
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
