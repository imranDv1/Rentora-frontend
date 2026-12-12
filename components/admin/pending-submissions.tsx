"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import {
  Bath,
  BedDouble,
  CalendarDays,
  Check,
  CheckCircle2,
  Eye,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  Ruler,
  Trash2,
  X,
} from "lucide-react";
import {
  deleteProperty,
  fetchAdminProperties,
  updateProperty,
} from "@/lib/api";
import { formatPrice, type Property } from "@/lib/properties";
import { cn } from "@/lib/utils";

function messageFromError(error: unknown, fallback: string) {
  return error instanceof Error && error.message ? error.message : fallback;
}

export function PendingSubmissions({ onChanged }: { onChanged?: () => void }) {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [actingId, setActingId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setProperties(await fetchAdminProperties());
    } catch (err) {
      setError(messageFromError(err, "Could not load submissions."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void (async () => {
      await load();
    })();
  }, [load]);

  function flash(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 4500);
  }

  const pending = properties.filter((property) => property.status === "pending");
  const selected = properties.find((property) => property.id === selectedId) ?? null;

  useEffect(() => {
    if (!selectedId) return;

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setSelectedId(null);
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedId]);

  async function handleAccept(property: Property) {
    setActingId(property.id);
    setError("");
    try {
      const updated = await updateProperty(property.id, { status: "published" });
      setProperties((current) =>
        current.map((item) => (item.id === updated.id ? updated : item)),
      );
      flash(`"${updated.title}" was accepted and is now live. The landlord was notified.`);
      onChanged?.();
      setSelectedId(null);
    } catch (err) {
      setError(messageFromError(err, "Could not accept this home."));
    } finally {
      setActingId(null);
    }
  }

  async function handleReject(property: Property) {
    if (
      !window.confirm(
        `Remove "${property.title}"? The landlord will get an email and an in-app notification.`,
      )
    ) {
      return;
    }

    setActingId(property.id);
    setError("");
    try {
      await deleteProperty(property.id);
      setProperties((current) => current.filter((item) => item.id !== property.id));
      flash(`"${property.title}" was removed. The landlord was notified.`);
      onChanged?.();
      setSelectedId(null);
    } catch (err) {
      setError(messageFromError(err, "Could not remove this home."));
    } finally {
      setActingId(null);
    }
  }

  return (
    <section className="mt-6 rounded-[24px] border border-border/80 bg-paper p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[1.7rem] leading-tight text-ink">Landlord submissions</h2>
          <p className="mt-1 text-[11.5px] text-muted-foreground">
            Homes landlords submitted for review. Accept to publish, or remove to reject — the landlord is notified either way.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {notice && (
            <p className="inline-flex items-center gap-1.5 rounded-full border border-brand/15 bg-brand-soft px-3 py-1.5 text-[11px] font-semibold text-brand">
              <CheckCircle2 className="size-3.5" strokeWidth={1.8} />
              {notice}
            </p>
          )}
          <button
            type="button"
            onClick={() => void load()}
            disabled={loading}
            aria-label="Refresh submissions"
            className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-paper text-ink/70 transition hover:text-brand disabled:opacity-50"
          >
            <RefreshCw className={cn("size-3.5", loading && "animate-spin")} strokeWidth={1.8} />
          </button>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-[10px] font-semibold text-amber-800">
            {pending.length} waiting
          </span>
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-[10px] border border-destructive/20 bg-destructive/5 px-3 py-2 text-[11px] text-destructive">
          {error}
        </p>
      )}

      {loading && pending.length === 0 ? (
        <div className="mt-6 space-y-3">
          {[0, 1].map((item) => (
            <div key={item} className="h-[112px] animate-pulse rounded-[18px] border border-border/60 bg-muted/40" />
          ))}
        </div>
      ) : pending.length === 0 ? (
        <div className="mt-6 rounded-[18px] border border-dashed border-border px-5 py-10 text-center">
          <p className="text-[13px] font-semibold text-ink">Nothing waiting for review</p>
          <p className="mt-1 text-[11.5px] text-muted-foreground">When a landlord submits a home, it will appear here.</p>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {pending.map((property) => (
            <article key={property.id} className="flex flex-col gap-4 rounded-[18px] border border-amber-200 bg-amber-50/40 p-3 sm:flex-row sm:items-center">
              <div className="relative h-[140px] w-full shrink-0 overflow-hidden rounded-[14px] bg-zinc-200 sm:h-[96px] sm:w-[132px]">
                <Image
                  src={property.images[0] ?? "/properties/alder-main.jpg"}
                  alt={property.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 132px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="truncate text-[14px] font-semibold text-ink">{property.title}</p>
                  <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-muted-foreground">{property.type}</span>
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-amber-800">Pending review</span>
                </div>
                <p className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
                  <MapPin className="size-3 shrink-0" strokeWidth={1.7} />
                  {property.location.neighborhood}, {property.location.city}
                </p>
                <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-muted-foreground">
                  <Mail className="size-3 shrink-0" strokeWidth={1.7} />
                  {property.landlord.name} · {property.landlord.email}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><BedDouble className="size-3.5 text-brand/80" strokeWidth={1.7} />{property.beds}</span>
                  <span className="inline-flex items-center gap-1"><Bath className="size-3.5 text-brand/80" strokeWidth={1.7} />{property.baths}</span>
                  <span className="inline-flex items-center gap-1"><Ruler className="size-3.5 text-brand/80" strokeWidth={1.7} />{property.area} m²</span>
                  <span className="font-semibold text-ink">{formatPrice(property.price)}/mo</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:self-center">
                <button
                  type="button"
                  onClick={() => setSelectedId(property.id)}
                  aria-label={`View details for ${property.title}`}
                  aria-haspopup="dialog"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-brand/20 bg-brand-soft px-3 text-[11px] font-semibold text-brand transition hover:border-brand/40"
                >
                  <Eye className="size-3.5" strokeWidth={1.8} />
                  View
                </button>
                <button
                  type="button"
                  onClick={() => void handleAccept(property)}
                  disabled={actingId === property.id}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-brand px-3.5 text-[11px] font-semibold text-white transition hover:bg-brand-deep disabled:opacity-60"
                >
                  {actingId === property.id ? <Loader2 className="size-3.5 animate-spin" strokeWidth={2} /> : <Check className="size-3.5" strokeWidth={2} />}
                  Accept
                </button>
                <button
                  type="button"
                  onClick={() => void handleReject(property)}
                  disabled={actingId === property.id}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-destructive/20 bg-destructive/5 px-3 text-[11px] font-semibold text-destructive disabled:opacity-50"
                >
                  <Trash2 className="size-3.5" strokeWidth={1.8} />
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-3 backdrop-blur-sm sm:items-center sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedId(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="submission-details-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-border bg-paper shadow-2xl"
          >
            <div className="relative aspect-[16/9] w-full bg-zinc-200">
              <Image
                src={selected.images[0] ?? "/properties/alder-main.jpg"}
                alt={selected.title}
                fill
                sizes="(max-width: 640px) 100vw, 672px"
                className="object-cover"
              />
              <span className="absolute left-4 top-4 rounded-full bg-amber-100 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-amber-800">
                Pending review
              </span>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                aria-label="Close details"
                className="absolute right-3 top-3 inline-flex size-8 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm transition hover:bg-white"
              >
                <X className="size-4" strokeWidth={2} />
              </button>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 id="submission-details-title" className="text-[1.6rem] leading-tight text-ink">
                    {selected.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
                    <MapPin className="size-3 shrink-0" strokeWidth={1.7} />
                    {selected.location.neighborhood}, {selected.location.city}
                    {selected.location.state ? `, ${selected.location.state}` : ""}
                  </p>
                  {selected.location.address && (
                    <p className="mt-0.5 text-[10.5px] text-muted-foreground">
                      {selected.location.address}
                    </p>
                  )}
                </div>
                <p className="text-[1.3rem] font-semibold text-ink">
                  {formatPrice(selected.price)}
                  <span className="text-[11px] font-normal text-muted-foreground">/mo</span>
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[
                  { label: "Beds", value: String(selected.beds) },
                  { label: "Baths", value: String(selected.baths) },
                  { label: "Area", value: `${selected.area} m²` },
                  { label: "Min lease", value: selected.availability.minLease },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[14px] border border-border/70 bg-background/60 px-3 py-2"
                  >
                    <p className="text-[8.5px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="mt-1 truncate text-[12px] font-semibold text-ink">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>

              {selected.amenities.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {selected.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="rounded-full border border-border bg-background px-2.5 py-1 text-[10px] font-medium text-muted-foreground"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-4 grid gap-4 border-t border-border/70 pt-4 sm:grid-cols-2">
                <div>
                  <p className="text-[8.5px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    About this home
                  </p>
                  <div className="mt-1.5 space-y-2 text-[11.5px] leading-relaxed text-muted-foreground">
                    {(selected.description.length > 0
                      ? selected.description
                      : [selected.tagline]
                    ).map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[8.5px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    Landlord
                  </p>
                  <div className="mt-1.5 space-y-1.5 text-[11.5px] text-muted-foreground">
                    <p className="font-semibold text-ink">{selected.landlord.name}</p>
                    <a
                      href={`mailto:${selected.landlord.email}`}
                      className="flex items-center gap-1.5 transition-colors hover:text-brand"
                    >
                      <Mail className="size-3.5 shrink-0" strokeWidth={1.7} />
                      <span className="truncate">{selected.landlord.email}</span>
                    </a>
                    {selected.landlord.phone && (
                      <a
                        href={`tel:${selected.landlord.phone}`}
                        className="flex items-center gap-1.5 transition-colors hover:text-brand"
                      >
                        <Phone className="size-3.5 shrink-0" strokeWidth={1.7} />
                        {selected.landlord.phone}
                      </a>
                    )}
                    <p className="flex items-center gap-1.5">
                      <CalendarDays className="size-3.5 shrink-0" strokeWidth={1.7} />
                      {selected.availability.status} · {selected.availability.minLease} minimum
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2.5 border-t border-border/70 pt-4 sm:flex-row">
                <button
                  type="button"
                  onClick={() => void handleAccept(selected)}
                  disabled={actingId === selected.id}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-brand px-3.5 text-[11.5px] font-semibold text-white transition hover:bg-brand-deep disabled:opacity-60"
                >
                  {actingId === selected.id ? (
                    <Loader2 className="size-3.5 animate-spin" strokeWidth={2} />
                  ) : (
                    <Check className="size-3.5" strokeWidth={2} />
                  )}
                  Accept and publish
                </button>
                <button
                  type="button"
                  onClick={() => void handleReject(selected)}
                  disabled={actingId === selected.id}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-destructive/20 bg-destructive/5 px-4 text-[11.5px] font-semibold text-destructive disabled:opacity-50"
                >
                  <Trash2 className="size-3.5" strokeWidth={1.8} />
                  Remove
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
