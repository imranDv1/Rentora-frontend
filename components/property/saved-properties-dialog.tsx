"use client";

import Image from "next/image";
import Link from "next/link";
import { Dialog } from "@base-ui/react/dialog";
import { ArrowRight, Heart, MapPin, X } from "lucide-react";
import { useRentora } from "@/components/providers/rentora-context";
import { formatPrice } from "@/lib/properties";
import { cn } from "@/lib/utils";

export function SavedPropertiesDialog() {
  const {
    savedOpen,
    setSavedOpen,
    savedIds,
    savedCount,
    toggleSaved,
    properties,
  } = useRentora();

  const saved = properties.filter((property) => savedIds.includes(property.id));

  return (
    <Dialog.Root open={savedOpen} onOpenChange={setSavedOpen}>
      <Dialog.Portal>
        <Dialog.Backdrop
          className={cn(
            "fixed inset-0 z-[84] bg-ink/55 backdrop-blur-[3px] transition-opacity duration-300",
            "data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
          )}
        />
        <Dialog.Popup
          className={cn(
            "fixed inset-y-0 right-0 z-[85] flex h-full w-full max-w-[440px] flex-col bg-background outline-none",
            "shadow-[-30px_0_80px_-30px_rgba(4,12,8,0.5)] transition-transform duration-300 ease-out",
            "data-[starting-style]:translate-x-full data-[ending-style]:translate-x-full",
          )}
        >
          <div className="flex items-start justify-between border-b border-border/80 px-6 py-6">
            <div>
              <Dialog.Title className="flex items-center gap-2  text-[2rem] leading-none text-ink">
                Saved homes
                <span className="rounded-full bg-brand-soft px-2 py-0.5 font-sans text-[11px] font-bold text-brand">
                  {savedCount}
                </span>
              </Dialog.Title>
              <p className="mt-2 text-[11.5px] leading-relaxed text-muted-foreground">
                A shortlist for your next chapter. Kept here for when
                you&apos;re ready.
              </p>
            </div>
            <Dialog.Close
              aria-label="Close saved homes"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-paper text-ink/65 transition hover:bg-[#fffef8] hover:text-ink"
            >
              <X className="size-4" strokeWidth={1.8} />
            </Dialog.Close>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-5">
            {saved.length > 0 ? (
              <ul className="space-y-3">
                {saved.map((property) => (
                  <li
                    key={property.id}
                    className="relative flex gap-3.5 rounded-[18px] border border-border/80 bg-paper p-3"
                  >
                    <div className="relative size-[86px] shrink-0 overflow-hidden rounded-[12px] bg-zinc-200">
                      <Image
                        src={property.images[0]}
                        alt={property.title}
                        fill
                        quality={70}
                        sizes="86px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1 pr-6">
                      <p className="truncate text-[13.5px] font-semibold tracking-[-0.01em] text-ink">
                        {property.title}
                      </p>
                      <p className="mt-1 flex items-center gap-1 truncate text-[10.5px] text-muted-foreground">
                        <MapPin className="size-3 shrink-0" strokeWidth={1.8} />
                        {property.location.city}, {property.location.state}
                      </p>
                      <p className="mt-2.5 text-[12px] font-bold text-ink">
                        {formatPrice(property.price)}
                        <span className="text-[9.5px] font-medium text-muted-foreground">
                          {" "}
                          / month
                        </span>
                      </p>
                      <p className="mt-1 text-[9.5px] text-muted-foreground">
                        {property.beds} beds · {property.baths} baths ·{" "}
                        {property.area} m²
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSaved(property.id)}
                      aria-label={`Remove ${property.title} from saved homes`}
                      className="absolute right-2.5 top-2.5 z-20 inline-flex size-7 items-center justify-center rounded-full bg-[#fffef8] text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
                    >
                      <X className="size-3" strokeWidth={2} />
                    </button>
                    <Link
                      href={`/properties/${property.id}`}
                      onClick={() => setSavedOpen(false)}
                      aria-label={`View ${property.title}`}
                      className="absolute inset-0 z-10 rounded-[18px] outline-none focus-visible:ring-2 focus-visible:ring-brand"
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-[22px] border border-dashed border-border bg-paper/60 px-6 py-16 text-center">
                <span className="inline-flex size-14 items-center justify-center rounded-full bg-[#fffef8] text-brand">
                  <Heart className="size-6" strokeWidth={1.6} />
                </span>
                <h3 className="mt-4  text-[1.7rem] text-ink">
                  Nothing saved yet
                </h3>
                <p className="mt-1.5 max-w-[16rem] text-[11.5px] leading-relaxed text-muted-foreground">
                  Tap the heart on any home to keep it close while you decide.
                </p>
                <Dialog.Close className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-brand px-5 text-[11.5px] font-semibold text-white transition-colors hover:bg-brand-deep">
                  Browse homes
                  <ArrowRight className="size-3.5" strokeWidth={2} />
                </Dialog.Close>
              </div>
            )}
          </div>

          <div className="border-t border-border/80 bg-[#fffef8]/40 px-5 py-4">
            <Link
              href="/properties"
              onClick={() => setSavedOpen(false)}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-ink/15 bg-paper text-[12px] font-semibold text-ink transition-colors hover:border-brand/30 hover:bg-brand-soft/50"
            >
              Explore the full collection
              <ArrowRight className="size-3.5" strokeWidth={2} />
            </Link>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
