"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Bath,
  BedDouble,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock3,
  CookingPot,
  Dumbbell,
  Flame,
  Heart,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  PawPrint,
  Phone,
  Ruler,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Star,
  Sun,
  Trees,
  WashingMachine,
  Waves,
  Wifi,
  CarFront,
  House,
  type LucideIcon,
} from "lucide-react";
import { useRentora } from "@/components/providers/rentora-context";
import { PropertyLocationMaps } from "@/components/property/property-location-maps";
import { formatPrice, type Amenity, type Property } from "@/lib/properties";
import { cn } from "@/lib/utils";
import { createRentalRequest } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

const amenityIcons: Record<Amenity, LucideIcon> = {
  "Wi-Fi": Wifi,
  Parking: CarFront,
  Kitchen: CookingPot,
  "Air conditioning": Snowflake,
  Security: ShieldCheck,
  Pool: Waves,
  Gym: Dumbbell,
  Garden: Trees,
  Laundry: WashingMachine,
  Balcony: Sun,
  Fireplace: Flame,
  "Pet friendly": PawPrint,
};

export function PropertyDetails({ property }: { property: Property }) {
  const { toggleSaved, isSaved } = useRentora();
  const { data: session } = authClient.useSession();
  const [photoIndex, setPhotoIndex] = useState(0);
  const [requestSent, setRequestSent] = useState(false);
  const [requestId, setRequestId] = useState<string | null>(null);
  const [requestError, setRequestError] = useState("");
  const [submittingRequest, setSubmittingRequest] = useState(false);
  const [contacted, setContacted] = useState(false);
  const [moveIn, setMoveIn] = useState("");
  const [lease, setLease] = useState(property.availability.minLease);
  const [nameOverride, setNameOverride] = useState<string | null>(null);
  const [emailOverride, setEmailOverride] = useState<string | null>(null);
  const [phoneOverride, setPhoneOverride] = useState<string | null>(null);
  const name = nameOverride ?? session?.user?.name ?? "";
  const email = emailOverride ?? session?.user?.email ?? "";
  const phone =
    phoneOverride ??
    (session?.user as { phone?: string | null } | undefined)?.phone ??
    "";

  const shown = property;
  const saved = isSaved(shown.id);
  const images = shown.images;
  const landlordFirstName = shown.landlord.name.split(" ")[0];

  // Lease options must respect the property's minimum lease. Never offer a
  // shorter term than the landlord allows.
  const minLeaseMonths = (() => {
    const match = shown.availability.minLease.match(/(\d+)/);
    return match ? Number(match[1]) : 12;
  })();
  const leaseOptions = [
    "6 months",
    "12 months",
    "24 months",
    "36 months",
  ].filter((option) => {
    const months = Number(option.match(/(\d+)/)?.[1] ?? 0);
    return months >= minLeaseMonths;
  });
  if (!leaseOptions.includes(shown.availability.minLease)) {
    leaseOptions.unshift(shown.availability.minLease);
  }

  function cyclePhoto(direction: 1 | -1) {
    setPhotoIndex(
      (current) => (current + direction + images.length) % images.length,
    );
  }

  return (
    <div className="bg-background">
      <section className="border-b border-border/70 bg-zinc-200/50 pb-6 pt-28 sm:pt-32">
        <div className="shell">
          <div className="flex flex-wrap items-center justify-between gap-4">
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
              <span className="max-w-[220px] truncate text-ink sm:max-w-none">
                {shown.title}
              </span>
            </nav>

            <Link
              href="/properties"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-paper px-4 py-2 text-[11px] font-semibold text-ink transition-colors hover:border-brand/30 hover:text-brand"
            >
              <ArrowLeft className="size-3.5" strokeWidth={1.8} />
              Back to listings
            </Link>
          </div>

          <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] font-bold uppercase tracking-[0.16em] text-brand">
                {shown.location.neighborhood}, {shown.location.city}
                <span
                  className="h-1 w-1 rounded-full bg-sand"
                  aria-hidden="true"
                />
                <span className="text-muted-foreground">
                  {shown.availability.status}
                </span>
              </p>
              <h1 className="mt-3  text-[clamp(2.2rem,5vw,4rem)] leading-[0.98] tracking-[-0.025em] text-ink">
                {shown.title}
              </h1>
              <p className="mt-3 flex items-center gap-1.5 text-[13px] text-muted-foreground">
                <MapPin
                  className="size-3.5 shrink-0 text-brand"
                  strokeWidth={1.7}
                />
                {shown.location.address}
              </p>
            </div>

            <div className="flex items-center gap-4 sm:gap-6 lg:flex-col lg:items-end lg:gap-2">
              <div className="inline-flex items-center gap-1 rounded-full bg-paper px-3 py-1.5 text-[12px] font-semibold text-ink shadow-sm ring-1 ring-border/70">
                <Star
                  className="size-3.5 fill-gold text-gold"
                  strokeWidth={1}
                />
                {shown.rating.toFixed(1)}
                <span className="font-normal text-muted-foreground">
                  ({shown.reviews} reviews)
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground">
                Built {shown.yearBuilt}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="shell py-6 sm:py-8">
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_220px]">
          <div className="group relative aspect-[4/3] overflow-hidden rounded-[24px] bg-[#fffef8]sm:aspect-[16/10]">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={`${shown.id}-${photoIndex}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={images[photoIndex]}
                  alt={`${shown.title} – photo ${photoIndex + 1}`}
                  fill
                  priority
                  quality={85}
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10"
              aria-hidden="true"
            />

            <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/25 bg-white/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.15em] text-ink shadow-sm backdrop-blur">
                {shown.type}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-ink/35 px-2.5 py-1 text-[9px] font-semibold text-white/90 backdrop-blur">
                <BadgeCheck className="size-3" strokeWidth={2} />
                Verified
              </span>
            </div>

            <div className="absolute bottom-4 left-4 flex items-center gap-2">
              <span className="rounded-full border border-white/20 bg-ink/40 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur">
                {photoIndex + 1} / {images.length}
              </span>
            </div>

            <button
              type="button"
              onClick={() => toggleSaved(shown.id)}
              aria-label={saved ? "Remove from saved homes" : "Save this home"}
              aria-pressed={saved}
              className={cn(
                "absolute bottom-4 right-4 inline-flex size-10 items-center justify-center rounded-full border border-white/40 shadow-sm backdrop-blur transition hover:scale-105 active:scale-95",
                saved
                  ? "bg-white text-brand"
                  : "bg-white/85 text-ink/65 hover:bg-white hover:text-brand",
              )}
            >
              <Heart
                className="size-4"
                strokeWidth={1.8}
                fill={saved ? "currentColor" : "none"}
              />
            </button>

            <button
              type="button"
              onClick={() => cyclePhoto(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/85 text-ink shadow-sm backdrop-blur transition hover:scale-105 hover:bg-white active:scale-95 sm:flex"
            >
              <ChevronLeft className="size-[18px]" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={() => cyclePhoto(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/85 text-ink shadow-sm backdrop-blur transition hover:scale-105 hover:bg-white active:scale-95 sm:flex"
            >
              <ChevronRight className="size-[18px]" strokeWidth={1.8} />
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2 lg:grid-cols-1 lg:grid-rows-4">
            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setPhotoIndex(index)}
                aria-label={`View photo ${index + 1}`}
                aria-current={photoIndex === index}
                className={cn(
                  "relative aspect-[4/3] overflow-hidden rounded-[14px] border-2 transition-all duration-300 lg:aspect-auto",
                  photoIndex === index
                    ? "border-brand opacity-100"
                    : "border-transparent opacity-65 hover:opacity-100",
                )}
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  quality={65}
                  sizes="220px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-border/80 py-5 sm:grid-cols-4">
          <Spec icon={BedDouble} label="Bedrooms" value={`${shown.beds}`} />
          <Spec icon={Bath} label="Bathrooms" value={`${shown.baths}`} />
          <Spec icon={Ruler} label="Living area" value={`${shown.area} m²`} />
          <Spec icon={House} label="Property type" value={shown.type} />
        </div>
      </section>

      <section className="shell pb-16 lg:pb-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12">
          <div className="space-y-10">
            <section>
              <h2 className=" text-[1.8rem] leading-tight text-ink">
                About this home
              </h2>
              <p className="mt-3  text-[1.15rem] italic text-brand/90">
                {shown.tagline}
              </p>
              <div className="mt-4 space-y-4 text-[13.5px] leading-[1.85] text-muted-foreground">
                {shown.description.map((paragraph) => (
                  <p key={paragraph.slice(0, 30)}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-end justify-between gap-4">
                <h2 className=" text-[1.8rem] leading-tight text-ink">
                  What this home offers
                </h2>
                {shown.amenities.length > 0 && (
                  <span className="hidden text-[11px] text-muted-foreground sm:block">
                    {shown.amenities.length}{" "}
                    {shown.amenities.length === 1 ? "amenity" : "amenities"}
                  </span>
                )}
              </div>
              {shown.amenities.length > 0 ? (
                <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-1 sm:grid-cols-3">
                  {shown.amenities.map((amenity) => {
                    const Icon = amenityIcons[amenity];
                    return (
                      <div
                        key={amenity}
                        className="flex items-center gap-2.5 border-b border-border/60 py-3 text-[12.5px] font-medium text-ink/80"
                      >
                        <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                          <Icon className="size-3.5" strokeWidth={1.8} />
                        </span>
                        {amenity}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="mt-3 text-[13.5px] leading-[1.85] text-muted-foreground">
                  No amenities listed — this home may be unfurnished or empty.
                </p>
              )}
            </section>

            <section>
              <h2 className=" text-[1.8rem] leading-tight text-ink">
                Availability
              </h2>
              <div className="mt-4 rounded-[18px] border border-border/80 bg-zinc-200/60 p-5">
                <div className="grid gap-5 sm:grid-cols-3">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                      Available from
                    </p>
                    <p className="mt-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-ink">
                      <CalendarDays
                        className="size-3.5 text-brand"
                        strokeWidth={1.8}
                      />
                      {shown.availability.availableFrom}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                      Minimum lease
                    </p>
                    <p className="mt-1.5 text-[13px] font-semibold text-ink">
                      {shown.availability.minLease}
                    </p>
                  </div>
                </div>
                <p className="mt-4 flex items-center gap-1.5 border-t border-border/70 pt-3.5 text-[11px] text-muted-foreground">
                  <ShieldCheck
                    className="size-3.5 text-brand"
                    strokeWidth={1.8}
                  />
                  Availability confirmed with the owner in the last 48 hours.
                </p>
              </div>
            </section>

            <section>
              <PropertyLocationMaps
                name={shown.title}
                address={`${shown.location.address}, ${shown.location.city}, ${shown.location.state}`}
                lat={shown.location.lat}
                lng={shown.location.lng}
              />
            </section>
          </div>

          <aside>
            <div className="rounded-[24px] border border-border/80 bg-zinc-200/35 p-5 sm:p-6 lg:sticky lg:top-24">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                    Monthly rent
                  </p>
                  <p className="mt-1  text-[2.4rem] leading-none text-ink">
                    {formatPrice(shown.price)}
                    <span className="ml-1 font-sans text-[11px] font-medium tracking-normal text-muted-foreground">
                      / month
                    </span>
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-paper px-2.5 py-1 text-[11px] font-semibold text-ink shadow-sm">
                  <Star
                    className="size-3 fill-gold text-gold"
                    strokeWidth={1}
                  />
                  {shown.rating.toFixed(1)}
                </span>
              </div>

              <p className="mt-2 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <span className="size-1.5 rounded-full bg-brand" />
                {shown.availability.status} · min {shown.availability.minLease}
              </p>

              <div className="my-5 h-px bg-border/80" />

              {requestSent ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-2 text-center"
                >
                  <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-brand-soft text-brand">
                    <CheckCircle2 className="size-6" strokeWidth={1.7} />
                  </span>
                  <h4 className="mt-3  text-2xl text-ink">Request sent</h4>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-muted-foreground">
                    Your rental request for{" "}
                    <span className="font-semibold text-ink">
                      {shown.title}
                    </span>{" "}
                    was saved.
                    {landlordFirstName
                      ? ` ${landlordFirstName} can follow up ${shown.landlord.responseTime.toLowerCase()}.`
                      : ""}
                    {requestId && (
                      <>
                        {" "}
                        Reference{" "}
                        <span className="font-semibold text-ink">
                          #{requestId.slice(0, 8).toUpperCase()}
                        </span>
                        .
                      </>
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setRequestSent(false);
                      setRequestError("");
                    }}
                    className="mt-4 text-[11px] font-semibold text-brand underline underline-offset-4"
                  >
                    Send another request
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={async (event) => {
                    event.preventDefault();
                    setRequestError("");
                    setSubmittingRequest(true);
                    try {
                      const created = await createRentalRequest({
                        propertyId: shown.id,
                        name: name.trim(),
                        email: email.trim(),
                        phone: phone.trim() || undefined,
                        moveInDate: moveIn,
                        leaseLength: lease,
                      });
                      setRequestId(created.id);
                      setRequestSent(true);
                    } catch (error) {
                      setRequestError(
                        error instanceof Error
                          ? error.message
                          : "Could not send request.",
                      );
                    } finally {
                      setSubmittingRequest(false);
                    }
                  }}
                  className="space-y-3.5"
                >
                  <label className="block">
                    <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                      Full name
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(event) => setNameOverride(event.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 h-10 w-full rounded-[10px] border border-input bg-paper px-3 text-[12px] font-medium text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15"
                    />
                  </label>

                  <label className="block">
                    <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                      Email address
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(event) => setEmailOverride(event.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 h-10 w-full rounded-[10px] border border-input bg-paper px-3 text-[12px] font-medium text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15"
                    />
                  </label>

                  <label className="block">
                    <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                      Phone number (optional)
                    </span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(event) => setPhoneOverride(event.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="mt-1.5 h-10 w-full rounded-[10px] border border-input bg-paper px-3 text-[12px] font-medium text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15"
                    />
                  </label>

                  <label className="block">
                    <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                      Move-in date
                    </span>
                    <input
                      type="date"
                      required
                      value={moveIn}
                      onChange={(event) => setMoveIn(event.target.value)}
                      className="mt-1.5 h-10 w-full rounded-[10px] border border-input bg-paper px-3 text-[12px] font-medium text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15"
                    />
                  </label>

                  <label className="block">
                    <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                      Lease length
                    </span>
                    <select
                      value={lease}
                      onChange={(event) => setLease(event.target.value)}
                      className="mt-1.5 h-10 w-full cursor-pointer rounded-[10px] border border-input bg-paper px-3 text-[12px] font-medium text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15"
                    >
                      {leaseOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="rounded-[12px] border border-border/70 bg-paper/80 p-3.5 text-[11.5px]">
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span>Monthly rent</span>
                      <span className="font-medium text-ink">
                        {formatPrice(shown.price)}
                      </span>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between border-t border-border/70 pt-2.5">
                      <span className="font-semibold text-ink">
                        Due at move-in
                      </span>
                      <span className="font-bold text-ink">
                        {formatPrice(shown.price)}
                      </span>
                    </div>
                  </div>

                  {requestError && (
                    <p
                      className="rounded-[10px] border border-destructive/20 bg-destructive/5 px-3 py-2 text-[11px] text-destructive"
                      role="alert"
                    >
                      {requestError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submittingRequest}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand text-[12px] font-semibold text-white shadow-[0_14px_28px_-16px_rgba(11,66,52,0.9)] transition-colors hover:bg-brand-deep active:scale-[0.99] disabled:opacity-70"
                  >
                    {submittingRequest ? (
                      <Loader2
                        className="size-3.5 animate-spin"
                        strokeWidth={2}
                      />
                    ) : (
                      <ArrowRight className="size-3.5" strokeWidth={2} />
                    )}
                    {submittingRequest ? "Sending request" : "Request to rent"}
                  </button>

                  {contacted && (
                    <p
                      role="status"
                      className="flex items-start gap-1.5 rounded-lg bg-brand-soft/80 px-3 py-2 text-[10.5px] leading-relaxed text-brand"
                    >
                      <Check
                        className="mt-0.5 size-3 shrink-0"
                        strokeWidth={2.5}
                      />
                      Your note is on its way. {landlordFirstName} usually
                      replies {shown.landlord.responseTime.toLowerCase()}.
                    </p>
                  )}

                  <p className="flex items-center justify-center gap-1 pt-0.5 text-[9.5px] text-muted-foreground">
                    <ShieldCheck className="size-3" strokeWidth={1.9} />
                    No payment is taken today.
                  </p>
                </form>
              )}

              <div className="my-5 h-px bg-border/80" />

              <div className="flex items-center gap-3">
                <Image
                  src={shown.landlord.avatar || "/avatars/landlord-1.jpg"}
                  alt={shown.landlord.name}
                  width={44}
                  height={44}
                  className="size-11 rounded-full object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1 text-[12.5px] font-semibold text-ink">
                    {shown.landlord.name}
                    {shown.landlord.verified && (
                      <BadgeCheck
                        className="size-3.5 text-brand"
                        strokeWidth={2}
                      />
                    )}
                  </p>
                  <p className="text-[10.5px] text-muted-foreground">
                    {shown.landlord.verified ? "Verified host" : "Landlord"} ·
                    since {shown.landlord.since}
                  </p>
                </div>
                {shown.landlord.userId && (
                  <Link
                    href={`/landlords/${encodeURIComponent(shown.landlord.userId)}`}
                    className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full border border-border bg-paper px-2.5 text-[10px] font-semibold text-brand transition hover:border-brand/30"
                  >
                    Profile
                    <ArrowRight className="size-3" strokeWidth={2} />
                  </Link>
                )}
              </div>

              <div className="mt-3 space-y-1.5 border-t border-border/70 pt-3 text-[10.5px] text-muted-foreground">
                <p className="flex items-center gap-1.5">
                  <Clock3 className="size-3" strokeWidth={1.8} />
                  Responds {shown.landlord.responseTime.toLowerCase()}
                </p>
                <a
                  href={`tel:${shown.landlord.phone}`}
                  className="flex items-center gap-1.5 transition-colors hover:text-brand"
                >
                  <Phone className="size-3" strokeWidth={1.8} />
                  {shown.landlord.phone}
                </a>
                <a
                  href={`mailto:${shown.landlord.email}`}
                  className="flex items-center gap-1.5 transition-colors hover:text-brand"
                >
                  <Mail className="size-3" strokeWidth={1.8} />
                  {shown.landlord.email}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

function Spec({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[#fffef8]text-brand">
        <Icon className="size-4" strokeWidth={1.7} />
      </span>
      <div>
        <p className="text-[8.5px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
          {label}
        </p>
        <p className="text-[12.5px] font-semibold text-ink">{value}</p>
      </div>
    </div>
  );
}
