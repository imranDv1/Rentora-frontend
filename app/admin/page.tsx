"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  ArrowRight,
  Bath,
  BedDouble,
  Building2,
  CheckCircle2,
  Eye,
  House,
  ImagePlus,
  Inbox,
  LayoutDashboard,
  Loader2,
  LogOut,
  MapPin,
  Pencil,
  Plus,
  Ruler,
  Save,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  createProperty,
  deleteProperty,
  fetchAdminProperties,
  fetchAdminRequestSummary,
  fetchAdminStatus,
  updateProperty,
  uploadPropertyImage,
  type AdminRequestSummary,
  type PropertyInput,
} from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import {
  formatPrice,
  type Amenity,
  type Property,
  type PropertyType,
} from "@/lib/properties";
import { cn } from "@/lib/utils";
import { formatCoordinates, parseCoordinates } from "@/lib/coordinates";
import { PendingSubmissions } from "@/components/admin/pending-submissions";

type AdminStatus = "checking" | "signed-out" | "forbidden" | "ready" | "error";

type PropertyFormState = {
  title: string;
  type: PropertyType;
  tagline: string;
  tag: string;
  featured: boolean;
  price: string;
  beds: string;
  baths: string;
  area: string;
  neighborhood: string;
  city: string;
  state: string;
  address: string;
  availableStatus: "Available now" | "Available soon";
  availableFrom: string;
  minLease: string;
  amenities: Amenity[];
  description: string;
  images: string[];
  landlordName: string;
  landlordEmail: string;
  landlordPhone: string;
  landlordResponseTime: string;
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

const emptyForm: PropertyFormState = {
  title: "",
  type: "House",
  tagline: "",
  tag: "New",
  featured: false,
  price: "",
  beds: "",
  baths: "",
  area: "",
  neighborhood: "",
  city: "",
  state: "United States",
  address: "",
  availableStatus: "Available now",
  availableFrom: "Available now",
  minLease: "12 months",
  amenities: ["Wi-Fi", "Parking", "Kitchen", "Air conditioning", "Security"],
  description: "",
  images: [],
  landlordName: "Rentora Team",
  landlordEmail: "",
  landlordPhone: "",
  landlordResponseTime: "Within a day",
  coordinates: "",
};

function formFromProperty(property: Property): PropertyFormState {
  const lat = property.location.lat;
  const lng = property.location.lng;
  const hasCoordinates =
    typeof lat === "number" &&
    typeof lng === "number" &&
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    !(lat === 0 && lng === 0);

  return {
    title: property.title,
    type: property.type,
    tagline: property.tagline,
    tag: property.tag ?? "",
    featured: Boolean(property.featured),
    price: String(property.price),
    beds: String(property.beds),
    baths: String(property.baths),
    area: String(property.area),
    neighborhood: property.location.neighborhood,
    city: property.location.city,
    state: property.location.state,
    address: property.location.address,
    availableStatus: property.availability.status,
    availableFrom: property.availability.availableFrom,
    minLease: property.availability.minLease,
    amenities: property.amenities,
    description: property.description.join("\n\n"),
    images: property.images,
    landlordName: property.landlord.name,
    landlordEmail: property.landlord.email,
    landlordPhone: property.landlord.phone,
    landlordResponseTime: property.landlord.responseTime,
    coordinates: hasCoordinates ? formatCoordinates(lat, lng) : "",
  };
}

function messageFromError(error: unknown, fallback: string) {
  return error instanceof Error && error.message ? error.message : fallback;
}

export default function AdminPage() {
  const { data: session, isPending, refetch } = authClient.useSession();

  const [status, setStatus] = useState<AdminStatus>("checking");
  const [statusError, setStatusError] = useState("");
  const [properties, setProperties] = useState<Property[]>([]);
  const [listLoading, setListLoading] = useState(false);
  const [listError, setListError] = useState("");
  const [notice, setNotice] = useState("");
  const [requestSummary, setRequestSummary] = useState<AdminRequestSummary[]>([]);
  const [requestsLoading, setRequestsLoading] = useState(false);
  const [requestsError, setRequestsError] = useState("");

  const [form, setForm] = useState<PropertyFormState>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const user = session?.user;

  const loadProperties = useCallback(async () => {
    setListLoading(true);
    setListError("");

    try {
      setProperties(await fetchAdminProperties());
    } catch (error) {
      setListError(messageFromError(error, "Could not load listings."));
    } finally {
      setListLoading(false);
    }
  }, []);

  const loadRequests = useCallback(async () => {
    setRequestsLoading(true);
    setRequestsError("");

    try {
      setRequestSummary(await fetchAdminRequestSummary());
    } catch (error) {
      setRequestsError(messageFromError(error, "Could not load rental request counts."));
    } finally {
      setRequestsLoading(false);
    }
  }, []);

  const loadStatus = useCallback(async () => {
    setStatus("checking");
    setStatusError("");

    try {
      const result = await fetchAdminStatus();

      if (!result.isAdmin) {
        setStatus(result.authenticated ? "forbidden" : "signed-out");
        return;
      }

      setStatus("ready");
      await Promise.all([loadProperties(), loadRequests()]);
    } catch (error) {
      setStatusError(messageFromError(error, "Could not verify admin access."));
      setStatus("error");
    }
  }, [loadProperties, loadRequests]);

  useEffect(() => {
    if (isPending) return;

    void (async () => {
      await loadStatus();
    })();
  }, [isPending, session?.user?.id, loadStatus]);

  const resetForm = useCallback(() => {
    setForm(emptyForm);
    setEditingId(null);
    setFormError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }, []);

  function flash(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3500);
  }

  function updateForm<K extends keyof PropertyFormState>(
    key: K,
    value: PropertyFormState[K],
  ) {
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
      typeof existing.location.lat === "number" &&
      typeof existing.location.lng === "number" &&
      Number.isFinite(existing.location.lat) &&
      Number.isFinite(existing.location.lng) &&
      !(existing.location.lat === 0 && existing.location.lng === 0)
        ? { lat: existing.location.lat, lng: existing.location.lng }
        : null);

    return {
      title: form.title.trim(),
      type: form.type,
      tagline: form.tagline.trim() || `A new home in ${form.city.trim()}`,
      tag: form.tag.trim() || undefined,
      featured: form.featured,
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
        .map((paragraph) => paragraph.trim())
        .filter(Boolean),
      amenities: form.amenities,
      landlord: {
        name: form.landlordName.trim() || "Rentora Team",
        avatar: existing?.landlord.avatar ?? "/avatars/landlord-1.jpg",
        since: existing?.landlord.since ?? String(new Date().getFullYear()),
        responseTime: form.landlordResponseTime.trim() || "Within a day",
        verified: existing?.landlord.verified ?? true,
        phone: form.landlordPhone.trim(),
        email: form.landlordEmail.trim(),
      },
      availability: {
        status: form.availableStatus,
        availableFrom: form.availableFrom.trim() || "Available now",
        minLease: form.minLease.trim() || "12 months",
      },
      status: existing?.status ?? "published",
    };
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    if (
      !form.title.trim() ||
      !form.neighborhood.trim() ||
      !form.city.trim() ||
      !Number(form.price) ||
      !Number(form.beds) ||
      !Number(form.baths) ||
      !Number(form.area)
    ) {
      setFormError("Title, location, price, beds, baths, and area are required.");
      return;
    }

    const coordinatesValue = form.coordinates.trim();
    const addressValue = form.address.trim();
    if (coordinatesValue && !parseCoordinates(coordinatesValue)) {
      setFormError(
        "Map coordinates could not be read. Use a format like 2°02'47.4\"N 45°19'10.0\"E or 2.0465, 45.3194.",
      );
      return;
    }
    if (!coordinatesValue && addressValue && !parseCoordinates(addressValue)) {
      const looksLikeCoordinates =
        /[°º'"″′NSEW]/i.test(addressValue) ||
        /^-?\d+(?:\.\d+)?\s*[,;\s/]+\s*-?\d+(?:\.\d+)?$/.test(addressValue);
      if (looksLikeCoordinates) {
        setFormError(
          "The address looks like coordinates, but it could not be read. Use a format like 2°02'47.4\"N 45°19'10.0\"E or 2.0465, 45.3194.",
        );
        return;
      }
    }

    setSaving(true);

    try {
      const payload = buildPayload();
      const saved = editingId
        ? await updateProperty(editingId, payload)
        : await createProperty(payload);

      setProperties((current) =>
        editingId
          ? current.map((item) => (item.id === saved.id ? saved : item))
          : [saved, ...current],
      );
      await loadProperties();
      flash(
        editingId
          ? `"${saved.title}" was updated.`
          : `"${saved.title}" was added.`,
      );
      resetForm();
    } catch (error) {
      setFormError(messageFromError(error, "Could not save this listing."));
    } finally {
      setSaving(false);
    }
  }

  function startEditing(property: Property) {
    setEditingId(property.id);
    setForm(formFromProperty(property));
    setFormError("");
    setNotice("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(property: Property) {
    if (
      !window.confirm(
        `Delete "${property.title}"? This also removes it from saved homes.`,
      )
    ) {
      return;
    }

    setDeletingId(property.id);
    setListError("");

    try {
      await deleteProperty(property.id);
      setProperties((current) => current.filter((item) => item.id !== property.id));
      await loadProperties();
      if (editingId === property.id) resetForm();
      flash(`"${property.title}" was deleted.`);
    } catch (error) {
      setListError(messageFromError(error, "Could not delete this listing."));
    } finally {
      setDeletingId(null);
    }
  }

  async function handleImageUpload(files: FileList | null) {
    if (!files || files.length === 0) return;

    setUploading(true);
    setFormError("");

    try {
      const uploaded = await Promise.all(
        Array.from(files).map((file) => uploadPropertyImage(file)),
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

  async function handleSignOut() {
    await authClient.signOut();
    await refetch();
    setProperties([]);
    setRequestSummary([]);
    resetForm();
    setStatus("signed-out");
  }

  const stats = useMemo(
    () => ({
      total: properties.length,
      featured: properties.filter((property) => property.featured).length,
      available: properties.filter(
        (property) => property.availability.status === "Available now",
      ).length,
      requests: requestSummary.reduce((sum, item) => sum + item.total, 0),
    }),
    [properties, requestSummary],
  );

  const liveListings = useMemo(
    () => properties.filter((property) => property.status === "published"),
    [properties],
  );

  if (status === "checking" || isPending) {
    return (
      <GateShell>
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          <Loader2 className="size-4 animate-spin text-brand" strokeWidth={2} />
          Checking admin access
        </div>
        <div className="mt-6 animate-pulse space-y-3">
          <div className="h-9 w-48 rounded-xl bg-muted" />
          <div className="h-3 w-64 rounded-full bg-muted/70" />
          <div className="h-11 w-full rounded-full bg-muted/80" />
        </div>
      </GateShell>
    );
  }

  if (status === "signed-out") {
    return (
      <GateShell>
        <Brand />
        <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.16em] text-brand">
          Admin area
        </p>
        <h1 className="mt-3 text-[2.4rem] leading-[0.98] tracking-[-0.03em] text-ink">
          Sign in to manage listings.
        </h1>
        <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
          Admin access uses your Rentora account. Sign in with an email code or
          Google, then come back here.
        </p>
        <Link
          href="/login?next=/admin"
          className="mt-7 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand text-[12px] font-semibold text-white shadow-[0_14px_28px_-16px_rgba(11,66,52,0.9)]"
        >
          Sign in
          <ArrowRight className="size-3.5" strokeWidth={2} />
        </Link>
        <p className="mt-4 text-center text-[11px] text-muted-foreground">
          No account yet?{" "}
          <Link href="/signup" className="font-semibold text-brand">
            Create one
          </Link>
        </p>
      </GateShell>
    );
  }

  if (status === "forbidden") {
    return (
      <GateShell>
        <Brand />
        <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.16em] text-brand">
          Admin area
        </p>
        <h1 className="mt-3 text-[2.2rem] leading-[1] tracking-[-0.03em] text-ink">
          This account isn’t an admin.
        </h1>
        <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
          You’re signed in as{" "}
          <span className="font-semibold text-ink">{user?.email}</span>, but this
          account doesn’t have listing permissions. Ask the site owner to add
          your email to the admin list.
        </p>
        <div className="mt-7 flex flex-col gap-2.5">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand text-[12px] font-semibold text-white"
          >
            Back to Rentora
            <ArrowRight className="size-3.5" strokeWidth={2} />
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-paper text-[12px] font-semibold text-ink/70"
          >
            <LogOut className="size-3.5" strokeWidth={1.8} />
            Sign out
          </button>
        </div>
      </GateShell>
    );
  }

  if (status === "error") {
    return (
      <GateShell>
        <Brand />
        <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.16em] text-brand">
          Admin area
        </p>
        <h1 className="mt-3 text-[2.2rem] leading-[1] tracking-[-0.03em] text-ink">
          We couldn’t verify your access.
        </h1>
        <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
          {statusError}
        </p>
        <button
          type="button"
          onClick={() => void loadStatus()}
          className="mt-7 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand text-[12px] font-semibold text-white"
        >
          Try again
          <ArrowRight className="size-3.5" strokeWidth={2} />
        </button>
      </GateShell>
    );
  }

  return (
    <div className="min-h-svh bg-[#f6f3ee]">
      <header className="border-b border-border/70 bg-paper/90 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-9 items-center justify-center rounded-full bg-brand-soft text-brand">
              <LayoutDashboard className="size-4" strokeWidth={1.8} />
            </span>
            <div>
              <p className="text-[13px] font-semibold text-ink">Rentora Admin</p>
              <p className="max-w-[190px] truncate text-[10px] text-muted-foreground">
                {user?.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="hidden h-9 items-center rounded-full border border-border bg-paper px-4 text-[11px] font-semibold text-ink sm:inline-flex"
            >
              View site
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-paper px-4 text-[11px] font-semibold text-ink"
            >
              <LogOut className="size-3.5" strokeWidth={1.8} />
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 sm:py-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand">
              Dashboard
            </p>
            <h1 className="mt-2 text-[2.2rem] leading-none tracking-[-0.02em] text-ink sm:text-[2.8rem]">
              Manage listings
            </h1>
            <p className="mt-2 max-w-lg text-[13px] text-muted-foreground">
              Create, edit, and remove rental homes. Changes appear on the public
              site immediately.
            </p>
          </div>
          {notice && (
            <p className="inline-flex items-center gap-1.5 rounded-full border border-brand/15 bg-brand-soft px-3 py-1.5 text-[11px] font-semibold text-brand">
              <CheckCircle2 className="size-3.5" strokeWidth={1.8} />
              {notice}
            </p>
          )}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={<Building2 className="size-4" strokeWidth={1.8} />}
            label="Total listings"
            value={String(stats.total)}
          />
          <StatCard
            icon={<Star className="size-4" strokeWidth={1.8} />}
            label="Featured"
            value={String(stats.featured)}
          />
          <StatCard
            icon={<House className="size-4" strokeWidth={1.8} />}
            label="Available now"
            value={String(stats.available)}
          />
          <StatCard
            icon={<Inbox className="size-4" strokeWidth={1.8} />}
            label="Rental requests"
            value={String(stats.requests)}
          />
        </div>

        <PendingSubmissions onChanged={() => void loadProperties()} />

        <div className="mt-8 grid gap-6 xl:grid-cols-[440px_minmax(0,1fr)]">
          <section className="rounded-[24px] border border-border/80 bg-paper p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-[1.7rem] leading-tight text-ink">
                  {editingId ? "Edit listing" : "Add a listing"}
                </h2>
                <p className="mt-1 text-[11.5px] text-muted-foreground">
                  {editingId
                    ? "Update the details and save your changes."
                    : "Upload photos, add the details, and publish."}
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
              <Field label="Listing title" required>
                <input
                  value={form.title}
                  onChange={(event) => updateForm("title", event.target.value)}
                  required
                  placeholder="e.g. Cedar View House"
                  className={inputClass}
                />
              </Field>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Type" required>
                  <select
                    value={form.type}
                    onChange={(event) =>
                      updateForm("type", event.target.value as PropertyType)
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
                    onChange={(event) => updateForm("price", event.target.value)}
                    required
                    placeholder="3500"
                    className={inputClass}
                  />
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Neighborhood" required>
                  <input
                    value={form.neighborhood}
                    onChange={(event) =>
                      updateForm("neighborhood", event.target.value)
                    }
                    required
                    placeholder="Neighborhood"
                    className={inputClass}
                  />
                </Field>
                <Field label="City" required>
                  <input
                    value={form.city}
                    onChange={(event) => updateForm("city", event.target.value)}
                    required
                    placeholder="City"
                    className={inputClass}
                  />
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="State">
                  <input
                    value={form.state}
                    onChange={(event) => updateForm("state", event.target.value)}
                    placeholder="Texas"
                    className={inputClass}
                  />
                </Field>
                <Field label="Tag">
                  <input
                    value={form.tag}
                    onChange={(event) => updateForm("tag", event.target.value)}
                    placeholder="New listing"
                    className={inputClass}
                  />
                </Field>
              </div>

              <Field label="Address">
                <input
                  value={form.address}
                  onChange={(event) => updateForm("address", event.target.value)}
                  placeholder="Full address (optional)"
                  className={inputClass}
                />
              </Field>

              <Field label="Map coordinates">
                <input
                  value={form.coordinates}
                  onChange={(event) =>
                    updateForm("coordinates", event.target.value)
                  }
                  placeholder={'e.g. 2°02\'47.4"N 45°19\'10.0"E'}
                  className={inputClass}
                />
                <p className="mt-1.5 text-[10px] text-muted-foreground">
                  Paste coordinates in DMS or decimal format. This is used to place the
                  listing on the map.
                </p>
              </Field>

              <div className="grid grid-cols-3 gap-3">
                <Field label="Beds" required>
                  <input
                    type="number"
                    min="1"
                    value={form.beds}
                    onChange={(event) => updateForm("beds", event.target.value)}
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
                    onChange={(event) => updateForm("baths", event.target.value)}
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
                    onChange={(event) => updateForm("area", event.target.value)}
                    required
                    placeholder="180"
                    className={inputClass}
                  />
                </Field>
              </div>

              <Field label="Tagline">
                <input
                  value={form.tagline}
                  onChange={(event) => updateForm("tagline", event.target.value)}
                  placeholder="Short description"
                  className={inputClass}
                />
              </Field>

              <Field label="Description">
                <textarea
                  value={form.description}
                  onChange={(event) =>
                    updateForm("description", event.target.value)
                  }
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
                        alt={`Listing photo ${index + 1}`}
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
                      <Loader2 className="size-4 animate-spin" strokeWidth={2} />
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
                      onChange={(event) =>
                        void handleImageUpload(event.target.files)
                      }
                    />
                  </label>
                </div>
                <p className="mt-1.5 flex items-center gap-1 text-[10px] text-muted-foreground">
                  <Upload className="size-3" strokeWidth={1.8} />
                  Uploaded to UploadThing. First photo is the cover.
                </p>
              </div>

              <div>
                <p className={labelClass}>Amenities</p>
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
                <Field label="Availability">
                  <select
                    value={form.availableStatus}
                    onChange={(event) =>
                      updateForm(
                        "availableStatus",
                        event.target.value as PropertyFormState["availableStatus"],
                      )
                    }
                    className={inputClass}
                  >
                    <option value="Available now">Available now</option>
                    <option value="Available soon">Available soon</option>
                  </select>
                </Field>
                <Field label="Available from">
                  <input
                    value={form.availableFrom}
                    onChange={(event) =>
                      updateForm("availableFrom", event.target.value)
                    }
                    placeholder="Available now"
                    className={inputClass}
                  />
                </Field>
              </div>

              <Field label="Minimum lease">
                <input
                  value={form.minLease}
                  onChange={(event) =>
                    updateForm("minLease", event.target.value)
                  }
                  placeholder="12 months"
                  className={inputClass}
                />
              </Field>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Landlord name">
                  <input
                    value={form.landlordName}
                    onChange={(event) =>
                      updateForm("landlordName", event.target.value)
                    }
                    placeholder="Rentora Team"
                    className={inputClass}
                  />
                </Field>
                <Field label="Response time">
                  <input
                    value={form.landlordResponseTime}
                    onChange={(event) =>
                      updateForm("landlordResponseTime", event.target.value)
                    }
                    placeholder="Within a day"
                    className={inputClass}
                  />
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Landlord email">
                  <input
                    type="email"
                    value={form.landlordEmail}
                    onChange={(event) =>
                      updateForm("landlordEmail", event.target.value)
                    }
                    placeholder="hello@rentora.homes"
                    className={inputClass}
                  />
                </Field>
                <Field label="Landlord phone">
                  <input
                    value={form.landlordPhone}
                    onChange={(event) =>
                      updateForm("landlordPhone", event.target.value)
                    }
                    placeholder="+1 (555) 000-0000"
                    className={inputClass}
                  />
                </Field>
              </div>

              <label className="flex items-center justify-between gap-3 rounded-[12px] border border-border/70 bg-background/60 px-3.5 py-2.5">
                <span>
                  <span className="block text-[11.5px] font-semibold text-ink">
                    Feature on the homepage
                  </span>
                  <span className="block text-[10px] text-muted-foreground">
                    Featured listings appear first in the collection.
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(event) =>
                    updateForm("featured", event.target.checked)
                  }
                  className="size-4 accent-[var(--brand)]"
                />
              </label>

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
                    <Loader2 className="size-3.5 animate-spin" strokeWidth={2} />
                  ) : editingId ? (
                    <Save className="size-3.5" strokeWidth={2} />
                  ) : (
                    <Plus className="size-3.5" strokeWidth={2} />
                  )}
                  {saving
                    ? "Saving"
                    : editingId
                      ? "Save changes"
                      : "Publish listing"}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-paper px-5 text-[12px] font-semibold text-ink/70"
                  >
                    <X className="size-3.5" strokeWidth={2} />
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </section>

          <section className="rounded-[24px] border border-border/80 bg-paper p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-[1.7rem] leading-tight text-ink">
                  House listings
                </h2>
                <p className="mt-1 text-[11.5px] text-muted-foreground">
                  Live homes on the site. Landlord submissions appear here after you accept them.
                </p>
              </div>
              <span className="rounded-full bg-zinc-100 px-3 py-1 text-[10px] font-semibold text-muted-foreground">
                {liveListings.length} live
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
            ) : liveListings.length === 0 ? (
              <div className="mt-6 rounded-[18px] border border-dashed border-border px-5 py-12 text-center">
                <p className="text-[13px] font-semibold text-ink">
                  No live listings yet
                </p>
                <p className="mt-1 text-[11.5px] text-muted-foreground">
                  Accept a landlord submission or add a home using the form.
                </p>
              </div>
            ) : (
              <div className="mt-6 space-y-3">
                {liveListings.map((property) => (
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
                        src={property.images[0]}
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
                        {property.featured && (
                          <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-brand">
                            Featured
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
                      <Link
                        href={`/properties/${property.id}`}
                        aria-label={`View ${property.title}`}
                        className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-paper text-ink/70 transition hover:text-brand"
                      >
                        <Eye className="size-3.5" strokeWidth={1.8} />
                      </Link>
                      <button
                        type="button"
                        onClick={() => startEditing(property)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-paper px-3 text-[11px] font-semibold text-ink"
                      >
                        <Pencil className="size-3.5" strokeWidth={1.8} />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDelete(property)}
                        disabled={deletingId === property.id}
                        aria-label={`Delete ${property.title}`}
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
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>

        <section className="mt-6 rounded-[24px] border border-border/80 bg-paper p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-[1.7rem] leading-tight text-ink">Rental request counts</h2>
              <p className="mt-1 text-[11.5px] text-muted-foreground">
                Counts only. The landlord who owns each home sees the requester details and handles the request.
              </p>
            </div>
            <span className="rounded-full bg-zinc-100 px-3 py-1 text-[10px] font-semibold text-muted-foreground">
              {requestSummary.reduce((sum, item) => sum + item.total, 0)} total requests
            </span>
          </div>

          {requestsError && (
            <p role="alert" className="mt-4 rounded-[10px] border border-destructive/20 bg-destructive/5 px-3 py-2 text-[11px] text-destructive">
              {requestsError}
            </p>
          )}

          {requestsLoading && requestSummary.length === 0 ? (
            <div className="mt-6 space-y-3">
              {[0, 1, 2].map((item) => (
                <div key={item} className="h-[72px] animate-pulse rounded-[18px] border border-border/60 bg-muted/40" />
              ))}
            </div>
          ) : requestSummary.length === 0 ? (
            <div className="mt-6 rounded-[18px] border border-dashed border-border px-5 py-10 text-center">
              <p className="text-[13px] font-semibold text-ink">No listings yet</p>
              <p className="mt-1 text-[11.5px] text-muted-foreground">
                Request counts appear here once homes are live.
              </p>
            </div>
          ) : (
            <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {requestSummary.map((item) => (
                <article
                  key={item.propertyId}
                  className="overflow-hidden rounded-[18px] border border-border/70 bg-background/60"
                >
                  <div className="relative h-28 w-full bg-zinc-200">
                    <Image
                      src={item.coverImage ?? "/properties/alder-main.jpg"}
                      alt={item.propertyTitle}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-ink shadow-sm">
                      {item.propertyStatus === "published" ? "Live" : "In review"}
                    </span>
                    <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-brand shadow-sm">
                      {item.total}
                    </span>
                  </div>
                  <div className="p-4">
                    <Link
                      href={`/properties/${item.propertyId}`}
                      className="block truncate text-[13.5px] font-semibold text-ink underline-offset-4 hover:text-brand hover:underline"
                    >
                      {item.propertyTitle}
                    </Link>

                    <p className="mt-3 text-[12px] font-medium text-ink">
                      This house has {item.total} {item.total === 1 ? "request" : "requests"}.
                    </p>
                    <div className="mt-3 grid grid-cols-3 gap-2 border-t border-border/70 pt-3 text-center">
                      <div>
                        <p className="text-[15px] font-semibold text-ink">{item.pending}</p>
                        <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted-foreground">Pending</p>
                      </div>
                      <div>
                        <p className="text-[15px] font-semibold text-ink">{item.contacted}</p>
                        <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted-foreground">Contacted</p>
                      </div>
                      <div>
                        <p className="text-[15px] font-semibold text-ink">{item.approved}</p>
                        <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted-foreground">Approved</p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

function Brand() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"
    >
      <span className="inline-flex size-8 items-center justify-center rounded-full bg-brand-soft text-brand">
        <House className="size-4" strokeWidth={1.8} />
      </span>
      Rentora Admin
    </Link>
  );
}

function GateShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-svh bg-[linear-gradient(180deg,#f5f1ea_0%,#ece7dc_100%)] px-4 py-10">
      <div className="mx-auto flex min-h-[calc(100svh-5rem)] max-w-md items-center">
        <div className="w-full rounded-[28px] border border-border/80 bg-paper p-7 shadow-[0_24px_80px_-40px_rgba(18,33,26,0.35)] sm:p-8">
          {children}
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-[20px] border border-border/80 bg-paper p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
          {label}
        </p>
        <span className="inline-flex size-8 items-center justify-center rounded-full bg-brand-soft text-brand">
          {icon}
        </span>
      </div>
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
