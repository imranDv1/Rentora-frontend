"use client";

import { useEffect, useMemo, useState } from "react";
import { ExternalLink, LocateFixed, MapPin, Navigation, Route } from "lucide-react";
import { cn } from "@/lib/utils";

interface PropertyLocationMapsProps {
  name: string;
  address: string;
  lat: number;
  lng: number;
}

type GeoState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ready"; lat: number; lng: number }
  | { status: "denied"; message: string };

function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const toRad = (v: number) => (v * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

function formatDistance(km: number) {
  if (km < 1) return `${Math.round(km * 1000)} m away`;
  return `${km.toFixed(km < 10 ? 1 : 0)} km away`;
}

export function PropertyLocationMaps({
  name,
  address,
  lat,
  lng,
}: PropertyLocationMapsProps) {
  const [geo, setGeo] = useState<GeoState>({ status: "idle" });

  const mapSrc = useMemo(() => {
    if (geo.status === "ready") {
      return `https://www.google.com/maps?saddr=${geo.lat},${geo.lng}&daddr=${lat},${lng}&output=embed`;
    }
    return `https://www.google.com/maps?q=${lat},${lng}&z=14&output=embed`;
  }, [geo, lat, lng]);

  const distance = useMemo(() => {
    if (geo.status !== "ready") return null;
    return distanceKm({ lat: geo.lat, lng: geo.lng }, { lat, lng });
  }, [geo, lat, lng]);

  function requestLocation() {
    if (!("geolocation" in navigator)) {
      setGeo({ status: "denied", message: "Geolocation is not supported by your browser." });
      return;
    }
    setGeo({ status: "loading" });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeo({
          status: "ready",
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      (err) => {
        const message =
          err.code === err.PERMISSION_DENIED
            ? "Location access was denied. Allow location access in your browser settings, then try again."
            : "Couldn't get your location. Please try again.";
        setGeo({ status: "denied", message });
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 120000 },
    );
  }

  useEffect(() => {
    let cancelled = false;
    if (!("permissions" in navigator) || !navigator.permissions?.query) return;
    navigator.permissions
      .query({ name: "geolocation" as PermissionName })
      .then((result) => {
        if (cancelled) return;
        if (result.state === "granted") {
          requestLocation();
        }
      })
      .catch(() => {
        // Permissions API not supported for geolocation in this browser; ignore.
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const directionsUrl =
    geo.status === "ready"
      ? `https://www.google.com/maps/dir/?api=1&origin=${geo.lat},${geo.lng}&destination=${lat},${lng}`
      : `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand">
            Location
          </p>
          <h3 className="mt-2  text-[1.8rem] leading-tight text-ink">
            See where you&apos;ll be
          </h3>
          <p className="mt-2 flex items-center gap-1.5 text-[12.5px] text-muted-foreground">
            <MapPin className="size-3.5 shrink-0 text-brand" strokeWidth={1.8} />
            {address}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {distance && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/15 bg-brand-soft px-3 py-1.5 text-[11px] font-semibold text-brand">
              <Route className="size-3.5" strokeWidth={1.8} />
              {formatDistance(distance)}
            </span>
          )}
          <a
            href={directionsUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-paper px-3 py-1.5 text-[11px] font-semibold text-ink"
          >
            <Navigation className="size-3.5" strokeWidth={1.8} />
            {geo.status === "ready" ? "Open directions" : "Open in Maps"}
            <ExternalLink className="size-3" strokeWidth={1.8} />
          </a>
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-[22px] border border-border/90 bg-[#e9e5db] shadow-[0_2px_10px_-6px_rgba(24,33,28,0.12)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 bg-paper/80 px-4 py-3 backdrop-blur">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex size-7 items-center justify-center rounded-full bg-brand-soft text-brand">
              <MapPin className="size-3.5" strokeWidth={1.8} />
            </span>
            <div>
              <p className="text-[12px] font-semibold text-ink">
                {geo.status === "ready" ? "Home & your location" : "Home location"}
              </p>
              <p className="text-[10px] text-muted-foreground">
                {geo.status === "ready"
                  ? `Showing the route between you and ${name}`
                  : name}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {geo.status !== "ready" && (
              <button
                type="button"
                onClick={requestLocation}
                disabled={geo.status === "loading"}
                className={cn(
                  "inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[11px] font-semibold transition-colors",
                  geo.status === "loading"
                    ? "bg-zinc-100 text-muted-foreground"
                    : "bg-ink text-white",
                )}
              >
                <LocateFixed
                  className={cn("size-3.5", geo.status === "loading" && "animate-pulse")}
                  strokeWidth={1.8}
                />
                {geo.status === "loading" ? "Locating..." : "Show my location"}
              </button>
            )}
            {geo.status === "ready" && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1.5 text-[10px] font-semibold text-brand">
                <span className="size-1.5 rounded-full bg-brand" />
                Your location is on the map
              </span>
            )}
          </div>
        </div>

        <div className="relative h-[340px] sm:h-[420px]">
          <iframe
            title={geo.status === "ready" ? `Map showing your location and ${name}` : `Map showing ${name}`}
            src={mapSrc}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        {geo.status === "denied" && (
          <div className="border-t border-border/70 bg-paper/70 px-4 py-3 text-[11px] text-muted-foreground">
            <span className="font-medium text-ink">Couldn&apos;t show your location.</span>{" "}
            {geo.message}
          </div>
        )}
      </div>

      <p className="mt-3 text-[10px] text-muted-foreground">
        Map data © Google. Your location is used only in your browser to show the route and is never stored.
      </p>
    </div>
  );
}
