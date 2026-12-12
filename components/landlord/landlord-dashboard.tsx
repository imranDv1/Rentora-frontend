"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  Bath,
  BedDouble,
  Building2,
  CalendarDays,
  CheckCircle2,
  Eye,
  ImagePlus,
  Inbox,
  Loader2,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Plus,
  Ruler,
  Save,
  Send,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  becomeLandlord,
  deleteLandlordProperty,
  fetchLandlordProperties,
  fetchLandlordRequests,
  submitLandlordProperty,
  updateLandlordProperty,
  updateLandlordRequestStatus,
  uploadLandlordImage,
  type PropertyInput,
  type RentalRequest,
  type RentalRequestStatus,
} from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import {
  formatPrice,
  type Amenity,
  type Property,
  type PropertyType,
} from "@/lib/properties";
import { formatCoordinates, parseCoordinates } from "@/lib/coordinates";
import { cn, initialsFor } from "@/lib/utils";

type FormState = {
  title: string;
  type: PropertyType;
  tagline: string;
  tag: string;
  price: string;
  beds: string;
  baths: string;
  area: string;
  neighborhood: string;
  city: string;
  state: string;
  address: string;
  minLease: string;
  amenities: Amenity[];
  description: string;
  images: string[];
  landlordPhone: string;
  coordinates: string;
};

const amenityOptions: Amenity[] = [
  "Wi-Fi",
  "Parking",
  "Kitchen",
  "Air conditioning",
  "Security",
  "Pool",
  "Gym",
  "Garden",
  "Laundry",
  "Balcony",
  "Fireplace",
  "Pet friendly",
];

const minLeaseOptions = [
  "Month to month",
  "6 months",
  "12 months",
  "24 months",
];

const emptyForm: FormState = {
  title: "",
  type: "House",
  tagline: "",
  tag: "New",
  price: "",
  beds: "",
  baths: "",
  area: "",
  neighborhood: "",
  city: "",
  state: "United States",
  address: "",
  minLease: "12 months",
  amenities: [],
  description: "",
  images: [],
  landlordPhone: "",
  coordinates: "",
};

function formFromProperty(property: Property): FormState {
  const { lat, lng } = property.location;
  const hasCoords =
    Number.isFinite(lat) && Number.isFinite(lng) && !(lat === 0 && lng === 0);
  return {
    title: property.title,
    type: property.type,
    tagline: property.tagline,
    tag: property.tag ?? "",
    price: String(property.price),
    beds: String(property.beds),
    baths: String(property.baths),
    area: String(property.area),
    neighborhood: property.location.neighborhood,
    city: property.location.city,
    state: property.location.state,
    address: property.location.address,
    minLease: property.availability.minLease,
    amenities: property.amenities,
    description: property.description.join("\n\n"),
    images: property.images,
    landlordPhone: property.landlord.phone,
    coordinates: hasCoords ? formatCoordinates(lat, lng) : "",
  };
}

function messageFromError(error: unknown, fallback: string) {
  return error instanceof Error && error.message ? error.message : fallback;
}

export function LandlordDashboard() {
  const router = useRouter();
  const { data: session, isPending, refetch } = authClient.useSession();
  const user = session?.user;
  const role = (user as { role?: string | null } | undefined)?.role;
  const profilePhone =
    (user as { phone?: string | null } | undefined)?.phone ?? "";
  const isLandlord = role === "landlord" || role === "admin";

  const [properties, setProperties] = useState<Property[]>([]);
  const [listLoading, setListLoading] = useState(false);
  const [listError, setListError] = useState("");
  const [requests, setRequests] = useState<RentalRequest[]>([]);
  const [requestsLoading, setRequestsLoading] = useState(false);
  const [requestsError, setRequestsError] = useState("");
  const [updatingRequestId, setUpdatingRequestId] = useState<string | null>(
    null,
  );
  const [notice, setNotice] = useState("");
  const [form, setForm] = useState<FormState>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [becoming, setBecoming] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    setListLoading(true);
    setListError("");
    setRequestsLoading(true);
    setRequestsError("");
    try {
      const [nextProperties, nextRequests] = await Promise.all([
        fetchLandlordProperties(),
        fetchLandlordRequests(),
      ]);
      setProperties(nextProperties);
      setRequests(nextRequests);
    } catch (error) {
      setListError(messageFromError(error, "Could not load your dashboard."));
    } finally {
      setListLoading(false);
      setRequestsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isPending) return;
    if (!user) {
      router.replace("/login?next=/landlord");
      return;
    }
    if (isLandlord) {
      void (async () => {
        await load();
      })();
    }
  }, [isPending, user, isLandlord, router, load]);

  const resetForm = useCallback(() => {
    setForm(emptyForm);
    setEditingId(null);
    setPhoneTouched(false);
    setFormError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, []);

  // Show the phone number saved on the profile for new submissions until the
  // landlord edits the field. An edit (including clearing it) always wins.
  const landlordPhoneValue = phoneTouched
    ? form.landlordPhone
    : form.landlordPhone || (editingId ? "" : profilePhone);

  function flash(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 4500);
  }

  function updateForm<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function toggleAmenity(amenity: Amenity) {
    setForm((current) => ({
      ...current,
      amenities: current.amenities.includes(amenity)
        ? current.amenities.filter((item) => item !== amenity)
        : [...current.amenities, amenity],
    }));
  }

  function buildPayload(): PropertyInput {
    const existing = properties.find((item) => item.id === editingId);
    const coordinates =
      parseCoordinates(form.coordinates) ||
      parseCoordinates(form.address) ||
      (existing &&
      Number.isFinite(existing.location.lat) &&
      Number.isFinite(existing.location.lng) &&
      !(existing.location.lat === 0 && existing.location.lng === 0)
        ? { lat: existing.location.lat, lng: existing.location.lng }
        : null);

    return {
      title: form.title.trim(),
      type: form.type,
      tagline: form.tagline.trim() || `A new home in ${form.city.trim()}`,
      tag: form.tag.trim() || "New",
      featured: false,
      location: {
        neighborhood: form.neighborhood.trim(),
        city: form.city.trim(),
        state: form.state.trim() || "United States",
        address:
          form.address.trim() ||
          [form.neighborhood.trim(), form.city.trim()]
            .filter(Boolean)
            .join(", "),
        lat: coordinates?.lat ?? 0,
        lng: coordinates?.lng ?? 0,
      },
      price: Number(form.price),
      beds: Number(form.beds),
      baths: Number(form.baths),
      area: Number(form.area),
      rating: existing?.rating ?? 5,
      reviews: existing?.reviews ?? 0,
      yearBuilt: existing?.yearBuilt ?? new Date().getFullYear(),
      images: form.images,
      description: form.description
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean),
      amenities: form.amenities,
      landlord: {
        name: user?.name ?? "Landlord",
        avatar:
          user?.image ?? existing?.landlord.avatar ?? "/avatars/landlord-1.jpg",
        since: existing?.landlord.since ?? String(new Date().getFullYear()),
        responseTime: existing?.landlord.responseTime ?? "Within a day",
        verified: false,
        phone: landlordPhoneValue.trim(),
        email: user?.email ?? "",
      },
      availability: {
        status: "Available now",
        availableFrom: "Available now",
        minLease: form.minLease.trim() || "12 months",
      },
      status: "pending",
    };
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    if (
      !form.title.trim() ||
      !form.city.trim() ||
      !Number(form.price) ||
      !Number(form.beds) ||
      !Number(form.baths) ||
      !Number(form.area)
    ) {
      setFormError(
        "Title, location, price, beds, baths, and area are required.",
      );
      return;
    }
    if (form.coordinates.trim() && !parseCoordinates(form.coordinates)) {
      setFormError(
        "Map coordinates could not be read. Use a format like 2°02'47.4\"N 45°19'10.0\"E or 2.0465, 45.3194.",
      );
      return;
    }

    setSaving(true);
    try {
      const payload = buildPayload();
      const saved = editingId
        ? await updateLandlordProperty(editingId, payload)
        : await submitLandlordProperty(payload);
      flash(
        editingId
          ? `"${saved.title}" was updated and is still in review.`
          : `"${saved.title}" was submitted for review. We'll email you when it's accepted or removed.`,
      );
      resetForm();
      await load();
    } catch (error) {
      setFormError(messageFromError(error, "Could not submit this home."));
    } finally {
      setSaving(false);
    }
  }

  function startEditing(property: Property) {
    setEditingId(property.id);
    setForm(formFromProperty(property));
    setPhoneTouched(false);
    setFormError("");
    setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(property: Property) {
    if (!window.confirm(`Withdraw "${property.title}" from review?`)) return;
    setDeletingId(property.id);
    setListError("");
    try {
      await deleteLandlordProperty(property.id);
      if (editingId === property.id) resetForm();
      flash(`"${property.title}" was withdrawn.`);
      await load();
    } catch (error) {
      setListError(messageFromError(error, "Could not withdraw this home."));
    } finally {
      setDeletingId(null);
    }
  }

  async function handleRequestStatus(id: string, status: RentalRequestStatus) {
    setUpdatingRequestId(id);
    setRequestsError("");
    try {
      const updated = await updateLandlordRequestStatus(id, status);
      setRequests((current) =>
        current.map((item) => (item.id === id ? updated : item)),
      );
      flash("Request status updated.");
    } catch (error) {
      setRequestsError(
        messageFromError(error, "Could not update that request."),
      );
    } finally {
      setUpdatingRequestId(null);
    }
  }

  async function handleBecomeLandlord() {
    setBecoming(true);
    setListError("");
    try {
      await becomeLandlord();
      await refetch();
      flash("You're now a landlord — welcome aboard.");
    } catch (error) {
      setListError(
        messageFromError(error, "Could not switch your account to landlord."),
      );
    } finally {
      setBecoming(false);
    }
  }

  async function handleImageUpload(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    setFormError("");
    try {
      const uploaded = await Promise.all(
        Array.from(files).map((file) => uploadLandlordImage(file)),
      );
      setForm((current) => ({
        ...current,
        images: [...current.images, ...uploaded.map((item) => item.url)],
      }));
    } catch (error) {
      setFormError(messageFromError(error, "Could not upload that image."));
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  function removeImage(url: string) {
    setForm((current) => ({
      ...current,
      images: current.images.filter((image) => image !== url),
    }));
  }

  function makeCover(url: string) {
    setForm((current) => ({
      ...current,
      images: [url, ...current.images.filter((image) => image !== url)],
    }));
  }

  const pendingCount = properties.filter((p) => p.status === "pending").length;
  const publishedCount = properties.filter(
    (p) => p.status === "published",
  ).length;
  const requestsByProperty = requests.reduce<Record<string, number>>(
    (counts, request) => {
      counts[request.propertyId] = (counts[request.propertyId] ?? 0) + 1;
      return counts;
    },
    {},
  );
  const pendingRequestCount = requests.filter(
    (request) => request.status === "pending",
  ).length;

  if (isPending || (!user && !listError)) {
    return (
      <section className="pb-20 pt-32 sm:pt-36">
        <div className="shell">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            <Loader2
              className="size-4 animate-spin text-brand"
              strokeWidth={2}
            />
            {isPending ? "Loading your dashboard" : "Taking you to sign in"}
          </div>
          <div className="mt-6 animate-pulse space-y-3">
            <div className="h-9 w-56 rounded-xl bg-muted" />
            <div className="h-[420px] w-full rounded-[24px] bg-muted/60" />
          </div>
        </div>
      </section>
    );
  }

  if (!isLandlord) {
    return (
      <section className="pb-20 pt-32 sm:pt-36">
        <div className="shell">
          <div className="mx-auto max-w-md rounded-[28px] border border-border/80 bg-paper p-7 text-center shadow-[0_24px_80px_-40px_rgba(18,33,26,0.35)] sm:p-8">
            <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-brand-soft text-brand">
              <Building2 className="size-7" strokeWidth={1.6} />
            </span>
            <h1 className="mt-5 text-[2rem] leading-[1.02] tracking-[-0.02em] text-ink">
              List your home on Rentora.
            </h1>
            <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
              Switch to a landlord account to submit your house for review. An
              admin will check it, then accept or remove it — and you&apos;ll
              get an email and an in-app notification either way.
            </p>
            {listError && (
              <p
                role="alert"
                className="mt-4 rounded-[10px] border border-destructive/20 bg-destructive/5 px-3 py-2 text-[11px] text-destructive"
              >
                {listError}
              </p>
            )}
            <button
              type="button"
              onClick={() => void handleBecomeLandlord()}
              disabled={becoming}
              className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand text-[12px] font-semibold text-white shadow-[0_14px_28px_-16px_rgba(11,66,52,0.9)] disabled:opacity-60"
            >
              {becoming ? (
                <Loader2 className="size-4 animate-spin" strokeWidth={2} />
              ) : null}
              {becoming ? "Switching account" : "Become a landlord"}
            </button>
            <Link
              href="/account"
              className="mt-4 inline-block text-[11.5px] font-semibold text-brand underline-offset-4 hover:underline"
            >
              Back to your account
            </Link>
          </div>
        </div>
      </section>
    );
  }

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
            className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground"
          >
            <Link href="/" className="transition-colors hover:text-brand">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/account"
              className="transition-colors hover:text-brand"
            >
              Account
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink">Landlord dashboard</span>
          </nav>
          <div className="mt-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-brand">Landlord dashboard</p>
              <h1 className="mt-3 text-[clamp(2.4rem,5vw,3.8rem)] leading-[0.98] tracking-[-0.03em] text-ink">
                Your homes<span className="text-brand">.</span>
              </h1>
              <p className="mt-3 max-w-lg text-[13px] leading-[1.8] text-muted-foreground">
                Add a house and submit it for review. Once an admin accepts it,
                it goes live for renters — and you&apos;ll get a notification
                and an email.
              </p>
            </div>
            {notice && (
              <p className="inline-flex items-center gap-1.5 rounded-full border border-brand/15 bg-brand-soft px-3 py-1.5 text-[11px] font-semibold text-brand">
                <CheckCircle2 className="size-3.5" strokeWidth={1.8} /> {notice}
              </p>
            )}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Your homes" value={String(properties.length)} />
            <StatCard label="In review" value={String(pendingCount)} />
            <StatCard label="Live" value={String(publishedCount)} />
            <StatCard
              label="Requests"
              value={`${requests.length}${pendingRequestCount > 0 ? ` · ${pendingRequestCount} new` : ""}`}
            />
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12">
        <div className="shell grid gap-6 xl:grid-cols-[440px_minmax(0,1fr)]">
          <section className="rounded-[24px] border border-border/80 bg-paper p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-[1.7rem] leading-tight text-ink">
                  {editingId ? "Edit submission" : "Add a home"}
                </h2>
                <p className="mt-1 text-[11.5px] text-muted-foreground">
                  {editingId
                    ? "Update the details while it's in review."
                    : "Fill in the details and submit for review."}
                </p>
              </div>
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-brand-soft text-brand">
                {editingId ? (
                  <Pencil className="size-4" strokeWidth={1.8} />
                ) : (
                  <Plus className="size-4" strokeWidth={1.8} />
                )}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <Field label="Home title" required>
                <input
                  value={form.title}
                  onChange={(e) => updateForm("title", e.target.value)}
                  required
                  placeholder="e.g. Cedar View House"
                  className={inputClass}
                />
              </Field>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Type" required>
                  <select
                    value={form.type}
                    onChange={(e) =>
                      updateForm("type", e.target.value as PropertyType)
                    }
                    className={inputClass}
                  >
                    <option value="House">House</option>
                    <option value="Villa">Villa</option>
                    <option value="Apartment">Apartment</option>
                  </select>
                </Field>
                <Field label="Monthly price (USD)" required>
                  <input
                    type="number"
                    min="1"
                    value={form.price}
                    onChange={(e) => updateForm("price", e.target.value)}
                    required
                    placeholder="3500"
                    className={inputClass}
                  />
                </Field>
              </div>

              <Field label="City" required>
                <input
                  value={form.city}
                  onChange={(e) => updateForm("city", e.target.value)}
                  required
                  placeholder="City"
                  className={inputClass}
                />
              </Field>

              <Field label="State">
                <input
                  value={form.state}
                  onChange={(e) => updateForm("state", e.target.value)}
                  placeholder="Texas"
                  className={inputClass}
                />
              </Field>

              <Field label="Address">
                <input
                  value={form.address}
                  onChange={(e) => updateForm("address", e.target.value)}
                  placeholder="Full address (optional)"
                  className={inputClass}
                />
              </Field>

              <Field label="Map coordinates">
                <input
                  value={form.coordinates}
                  onChange={(e) => updateForm("coordinates", e.target.value)}
                  placeholder={"e.g. 2°02'47.4\"N 45°19'10.0\"E"}
                  className={inputClass}
                />
                <p className="mt-1.5 text-[10px] text-muted-foreground">
                  Paste coordinates in DMS or decimal format so the home lands
                  correctly on the map.
                </p>
              </Field>

              <div className="grid grid-cols-3 gap-3">
                <Field label="Beds" required>
                  <input
                    type="number"
                    min="1"
                    value={form.beds}
                    onChange={(e) => updateForm("beds", e.target.value)}
                    required
                    placeholder="3"
                    className={inputClass}
                  />
                </Field>
                <Field label="Baths" required>
                  <input
                    type="number"
                    min="1"
                    value={form.baths}
                    onChange={(e) => updateForm("baths", e.target.value)}
                    required
                    placeholder="2"
                    className={inputClass}
                  />
                </Field>
                <Field label="Area (m²)" required>
                  <input
                    type="number"
                    min="1"
                    value={form.area}
                    onChange={(e) => updateForm("area", e.target.value)}
                    required
                    placeholder="180"
                    className={inputClass}
                  />
                </Field>
              </div>

              <Field label="Description">
                <textarea
                  value={form.description}
                  onChange={(e) => updateForm("description", e.target.value)}
                  rows={4}
                  placeholder="Leave a blank line between paragraphs."
                  className={cn(inputClass, "h-auto py-2.5 leading-relaxed")}
                />
              </Field>

              <div>
                <p className={labelClass}>Photos</p>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {form.images.map((image, index) => (
                    <div
                      key={image}
                      className="group relative aspect-square overflow-hidden rounded-[12px] border border-border/70 bg-muted"
                    >
                      <Image
                        src={image}
                        alt={`Home photo ${index + 1}`}
                        fill
                        sizes="(max-width: 640px) 30vw, 120px"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 flex items-end justify-between gap-1 bg-gradient-to-t from-black/55 to-transparent p-1.5">
                        <button
                          type="button"
                          onClick={() => makeCover(image)}
                          disabled={index === 0}
                          className="rounded-full bg-white/90 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.08em] text-ink disabled:opacity-40"
                        >
                          {index === 0 ? "Cover" : "Set cover"}
                        </button>
                        <button
                          type="button"
                          onClick={() => removeImage(image)}
                          aria-label="Remove photo"
                          className="inline-flex size-5 items-center justify-center rounded-full bg-white/90 text-destructive"
                        >
                          <X className="size-3" strokeWidth={2.2} />
                        </button>
                      </div>
                    </div>
                  ))}
                  <label
                    className={cn(
                      "flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-[12px] border border-dashed border-border bg-background/60 text-muted-foreground transition hover:border-brand/40 hover:text-brand",
                      uploading && "pointer-events-none opacity-60",
                    )}
                  >
                    {uploading ? (
                      <Loader2
                        className="size-4 animate-spin"
                        strokeWidth={2}
                      />
                    ) : (
                      <ImagePlus className="size-4" strokeWidth={1.8} />
                    )}
                    <span className="text-[9px] font-semibold">
                      {uploading ? "Uploading" : "Add photo"}
                    </span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      className="sr-only"
                      onChange={(e) => void handleImageUpload(e.target.files)}
                    />
                  </label>
                </div>
                <p className="mt-1.5 flex items-center gap-1 text-[10px] text-muted-foreground">
                  <Upload className="size-3" strokeWidth={1.8} /> First photo is
                  the cover.
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between gap-3">
                  <p className={labelClass}>Amenities</p>
                  {form.amenities.length > 0 && (
                    <button
                      type="button"
                      onClick={() => updateForm("amenities", [])}
                      className="text-[10px] font-semibold text-brand hover:underline"
                    >
                      Clear all
                    </button>
                  )}
                </div>
                <p className="mt-1 text-[10px] text-muted-foreground">
                  Optional — leave empty for an unfurnished or empty home.
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {amenityOptions.map((amenity) => {
                    const active = form.amenities.includes(amenity);
                    return (
                      <button
                        key={amenity}
                        type="button"
                        onClick={() => toggleAmenity(amenity)}
                        aria-pressed={active}
                        className={cn(
                          "rounded-full border px-2.5 py-1 text-[10.5px] font-medium transition",
                          active
                            ? "border-brand/20 bg-brand-soft text-brand"
                            : "border-border bg-background text-muted-foreground hover:text-ink",
                        )}
                      >
                        {amenity}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Minimum lease">
                  <select
                    value={form.minLease}
                    onChange={(e) => updateForm("minLease", e.target.value)}
                    className={inputClass}
                  >
                    {form.minLease &&
                      !minLeaseOptions.includes(form.minLease) && (
                        <option value={form.minLease}>{form.minLease}</option>
                      )}
                    {minLeaseOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Contact phone">
                  <input
                    type="tel"
                    value={landlordPhoneValue}
                    onChange={(e) => {
                      setPhoneTouched(true);
                      updateForm("landlordPhone", e.target.value);
                    }}
                    placeholder="+1 (555) 000-0000"
                    className={inputClass}
                  />
                </Field>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="rounded-[10px] border border-destructive/20 bg-destructive/5 px-3 py-2 text-[11px] text-destructive"
                >
                  {formError}
                </p>
              )}

              <div className="flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="submit"
                  disabled={saving || uploading}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-brand text-[12px] font-semibold text-white shadow-[0_14px_28px_-16px_rgba(11,66,52,0.9)] disabled:opacity-60"
                >
                  {saving ? (
                    <Loader2
                      className="size-3.5 animate-spin"
                      strokeWidth={2}
                    />
                  ) : editingId ? (
                    <Save className="size-3.5" strokeWidth={2} />
                  ) : (
                    <Send className="size-3.5" strokeWidth={2} />
                  )}
                  {saving
                    ? "Saving"
                    : editingId
                      ? "Save changes"
                      : "Submit for review"}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-paper px-5 text-[12px] font-semibold text-ink/70"
                  >
                    <X className="size-3.5" strokeWidth={2} /> Cancel
                  </button>
                )}
              </div>

              <p className="text-[10.5px] leading-relaxed text-muted-foreground">
                Submitted homes are reviewed by a Rentora admin before they
                appear on the site. If your home is accepted or removed,
                you&apos;ll get an email and a notification here.
              </p>
            </form>
          </section>

          <section className="rounded-[24px] border border-border/80 bg-paper p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-[1.7rem] leading-tight text-ink">
                  My submissions
                </h2>
                <p className="mt-1 text-[11.5px] text-muted-foreground">
                  Pending homes are invisible on the public site until an admin
                  accepts them.
                </p>
              </div>
              <span className="rounded-full bg-zinc-100 px-3 py-1 text-[10px] font-semibold text-muted-foreground">
                {properties.length} total
              </span>
            </div>

            {listError && (
              <p
                role="alert"
                className="mt-4 rounded-[10px] border border-destructive/20 bg-destructive/5 px-3 py-2 text-[11px] text-destructive"
              >
                {listError}
              </p>
            )}

            {listLoading && properties.length === 0 ? (
              <div className="mt-6 space-y-3">
                {[0, 1, 2].map((item) => (
                  <div
                    key={item}
                    className="h-[112px] animate-pulse rounded-[18px] border border-border/60 bg-muted/40"
                  />
                ))}
              </div>
            ) : properties.length === 0 ? (
              <div className="mt-6 rounded-[18px] border border-dashed border-border px-5 py-12 text-center">
                <p className="text-[13px] font-semibold text-ink">
                  No homes yet
                </p>
                <p className="mt-1 text-[11.5px] text-muted-foreground">
                  Submit your first home using the form — we&apos;ll review it
                  and let you know.
                </p>
              </div>
            ) : (
              <div className="mt-6 space-y-3">
                {properties.map((property) => (
                  <article
                    key={property.id}
                    className={cn(
                      "flex flex-col gap-4 rounded-[18px] border bg-background/60 p-3 sm:flex-row sm:items-center",
                      editingId === property.id
                        ? "border-brand/50 ring-1 ring-brand/15"
                        : "border-border/70",
                    )}
                  >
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
                        <p className="truncate text-[14px] font-semibold text-ink">
                          {property.title}
                        </p>
                        <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                          {property.type}
                        </span>
                        {property.status === "pending" ? (
                          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-amber-800">
                            In review
                          </span>
                        ) : (
                          <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-brand">
                            Live
                          </span>
                        )}
                        {(requestsByProperty[property.id] ?? 0) > 0 && (
                          <span className="rounded-full bg-[#fffef8] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-ink/70">
                            {requestsByProperty[property.id]}{" "}
                            {requestsByProperty[property.id] === 1
                              ? "request"
                              : "requests"}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
                        <MapPin className="size-3 shrink-0" strokeWidth={1.7} />
                        {property.location.neighborhood},{" "}
                        {property.location.city}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <BedDouble
                            className="size-3.5 text-brand/80"
                            strokeWidth={1.7}
                          />
                          {property.beds}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Bath
                            className="size-3.5 text-brand/80"
                            strokeWidth={1.7}
                          />
                          {property.baths}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Ruler
                            className="size-3.5 text-brand/80"
                            strokeWidth={1.7}
                          />
                          {property.area} m²
                        </span>
                        <span className="font-semibold text-ink">
                          {formatPrice(property.price)}/mo
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 sm:self-center">
                      {property.status === "published" && (
                        <Link
                          href={`/properties/${property.id}`}
                          aria-label={`View ${property.title}`}
                          className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-paper text-ink/70 transition hover:text-brand"
                        >
                          <Eye className="size-3.5" strokeWidth={1.8} />
                        </Link>
                      )}
                      {property.status === "pending" && (
                        <>
                          <button
                            type="button"
                            onClick={() => startEditing(property)}
                            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-paper px-3 text-[11px] font-semibold text-ink"
                          >
                            <Pencil className="size-3.5" strokeWidth={1.8} />{" "}
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDelete(property)}
                            disabled={deletingId === property.id}
                            aria-label={`Withdraw ${property.title}`}
                            className="inline-flex size-9 items-center justify-center rounded-full border border-destructive/20 bg-destructive/5 text-destructive disabled:opacity-50"
                          >
                            {deletingId === property.id ? (
                              <Loader2
                                className="size-3.5 animate-spin"
                                strokeWidth={2}
                              />
                            ) : (
                              <Trash2 className="size-3.5" strokeWidth={1.8} />
                            )}
                          </button>
                        </>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}

            <p className="mt-5 text-[11px] leading-relaxed text-muted-foreground">
              Decision on a home? It arrives by email and in your{" "}
              <Link
                href="/notifications"
                className="font-semibold text-brand underline-offset-4 hover:underline"
              >
                notifications
              </Link>
              .
            </p>
          </section>
        </div>

        <div className="shell mt-6">
          <section className="rounded-[24px] border border-border/80 bg-paper p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 text-[1.7rem] leading-tight text-ink">
                  <Inbox className="size-5 text-brand" strokeWidth={1.8} />
                  Rental requests
                </h2>
                <p className="mt-1 text-[11.5px] text-muted-foreground">
                  These requests are private to you. Contact the renter and keep
                  the status up to date.
                </p>
              </div>
              <span className="rounded-full bg-zinc-100 px-3 py-1 text-[10px] font-semibold text-muted-foreground">
                {requests.length} total
              </span>
            </div>

            {requestsError && (
              <p
                role="alert"
                className="mt-4 rounded-[10px] border border-destructive/20 bg-destructive/5 px-3 py-2 text-[11px] text-destructive"
              >
                {requestsError}
              </p>
            )}

            {requestsLoading && requests.length === 0 ? (
              <div className="mt-6 space-y-3">
                {[0, 1].map((item) => (
                  <div
                    key={item}
                    className="h-[120px] animate-pulse rounded-[18px] border border-border/60 bg-muted/40"
                  />
                ))}
              </div>
            ) : requests.length === 0 ? (
              <div className="mt-6 rounded-[18px] border border-dashed border-border px-5 py-10 text-center">
                <p className="text-[13px] font-semibold text-ink">
                  No requests yet
                </p>
                <p className="mt-1 text-[11.5px] text-muted-foreground">
                  When a renter requests one of your live homes, their details
                  appear here.
                </p>
              </div>
            ) : (
              <div className="mt-6 space-y-3">
                {requests.map((request) => (
                  <article
                    key={request.id}
                    className="rounded-[18px] border border-border/70 bg-background/60 p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-[14px] font-semibold text-ink">
                            {request.propertyTitle}
                          </p>
                          <span className="rounded-full bg-[#fffef8] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                            #{request.id.slice(0, 8).toUpperCase()}
                          </span>
                        </div>
                        <div className="mt-1.5 flex items-center gap-2">
                          {request.requesterImage ? (
                            <Image
                              src={request.requesterImage}
                              alt={request.name}
                              width={28}
                              height={28}
                              sizes="28px"
                              className="size-7 rounded-full border border-border/70 object-cover"
                            />
                          ) : (
                            <span
                              aria-hidden="true"
                              className="inline-flex size-7 items-center justify-center rounded-full bg-brand-soft text-[9px] font-bold text-brand"
                            >
                              {initialsFor(request.name, request.email)}
                            </span>
                          )}
                          <span className="text-[11px] font-medium text-ink/80">
                            {request.name}
                          </span>
                        </div>
                      </div>
                      <select
                        value={request.status}
                        onChange={(event) =>
                          void handleRequestStatus(
                            request.id,
                            event.target.value as RentalRequestStatus,
                          )
                        }
                        disabled={updatingRequestId === request.id}
                        aria-label={`Status for ${request.name}'s request`}
                        className="h-9 rounded-[10px] border border-input bg-background px-2 text-[11px] font-medium text-ink outline-none focus:border-brand disabled:opacity-60"
                      >
                        <option value="pending">Pending</option>
                        <option value="contacted">Contacted</option>
                        <option value="approved">Approved</option>
                        <option value="closed">Closed</option>
                      </select>
                    </div>

                    <div className="mt-3 grid gap-x-5 gap-y-2 border-t border-border/70 pt-3 text-[11px] text-muted-foreground sm:grid-cols-2 lg:grid-cols-3">
                      <a
                        href={`mailto:${request.email}`}
                        className="flex items-center gap-1.5 transition-colors hover:text-brand"
                      >
                        <Mail className="size-3.5 shrink-0" strokeWidth={1.7} />
                        <span className="truncate">{request.email}</span>
                      </a>
                      {request.phone && (
                        <a
                          href={`tel:${request.phone}`}
                          className="flex items-center gap-1.5 transition-colors hover:text-brand"
                        >
                          <Phone
                            className="size-3.5 shrink-0"
                            strokeWidth={1.7}
                          />
                          {request.phone}
                        </a>
                      )}
                      <p className="flex items-center gap-1.5">
                        <CalendarDays
                          className="size-3.5 shrink-0 text-brand/80"
                          strokeWidth={1.7}
                        />
                        Move in {request.moveInDate}
                      </p>
                      <p>
                        Lease:{" "}
                        <span className="font-medium text-ink/80">
                          {request.leaseLength}
                        </span>
                      </p>
                      <p>
                        Budget:{" "}
                        <span className="font-medium text-ink/80">
                          {formatPrice(request.monthlyRent)}/mo
                        </span>
                      </p>
                      <p>
                        Submitted{" "}
                        {new Date(request.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    {request.note && (
                      <p className="mt-3 rounded-[12px] border border-border/70 bg-paper/80 px-3 py-2 text-[11px] leading-relaxed text-muted-foreground">
                        {request.note}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </section>
    </>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[20px] border border-border/80 bg-paper p-5">
      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-3 text-[2rem] leading-none text-ink">{value}</p>
    </div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className={labelClass}>
        {label}
        {required ? (
          <span className="ml-0.5 text-destructive" aria-hidden="true">
            *
          </span>
        ) : null}
      </span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

const labelClass =
  "text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground";

const inputClass =
  "h-10 w-full rounded-[10px] border border-input bg-background px-3 text-[12px] font-medium text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15";
