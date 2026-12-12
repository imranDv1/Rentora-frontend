"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ImagePlus,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Save,
  UserRound,
  X,
} from "lucide-react";
import {
  fetchProfile,
  updateProfile,
  uploadProfileImage,
  type Profile,
  type ProfileStats,
} from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { initialsFor } from "@/lib/utils";

type FormState = {
  name: string;
  bio: string;
  phone: string;
  location: string;
  image: string;
};

const emptyForm: FormState = {
  name: "",
  bio: "",
  phone: "",
  location: "",
  image: "",
};

function formFromProfile(profile: Profile): FormState {
  return {
    name: profile.name,
    bio: profile.bio ?? "",
    phone: profile.phone ?? "",
    location: profile.location ?? "",
    image: profile.image ?? "",
  };
}

function messageFromError(error: unknown, fallback: string) {
  return error instanceof Error && error.message ? error.message : fallback;
}

export function ProfileEditor() {
  const router = useRouter();
  const { data: session, isPending, refetch } = authClient.useSession();
  const user = session?.user;

  const [profile, setProfile] = useState<Profile | null>(null);
  const [stats, setStats] = useState<ProfileStats | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchProfile();
      setProfile(data.profile);
      setStats(data.stats);
      setForm(formFromProfile(data.profile));
    } catch (loadError) {
      setError(messageFromError(loadError, "Could not load your profile."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isPending) return;
    if (!user) {
      router.replace("/login?next=/profile");
      return;
    }
    void (async () => {
      await load();
    })();
  }, [isPending, user, router, load]);

  function updateForm<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function flash(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 4500);
  }

  async function handleAvatarUpload(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError("");
    try {
      const uploaded = await uploadProfileImage(files[0]);
      updateForm("image", uploaded.url);
      flash("Photo uploaded — save your profile to keep it.");
    } catch (uploadError) {
      setError(messageFromError(uploadError, "Could not upload that photo."));
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");

    if (!form.name.trim()) {
      setError("Your name cannot be empty.");
      return;
    }

    setSaving(true);
    try {
      const data = await updateProfile({
        name: form.name.trim(),
        bio: form.bio.trim() || null,
        phone: form.phone.trim() || null,
        location: form.location.trim() || null,
        image: form.image.trim() || null,
      });
      setProfile(data.profile);
      setStats(data.stats);
      setForm(formFromProfile(data.profile));
      await refetch();
      flash("Your profile was updated.");
    } catch (saveError) {
      setError(messageFromError(saveError, "Could not save your profile."));
    } finally {
      setSaving(false);
    }
  }

  if (isPending || (!user && !error)) {
    return (
      <section className="pb-20 pt-32 sm:pt-36">
        <div className="shell">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            <Loader2
              className="size-4 animate-spin text-brand"
              strokeWidth={2}
            />
            {isPending ? "Loading your profile" : "Taking you to sign in"}
          </div>
          <div className="mt-6 animate-pulse space-y-3">
            <div className="h-9 w-56 rounded-xl bg-muted" />
            <div className="h-[420px] w-full rounded-[24px] bg-muted/60" />
          </div>
        </div>
      </section>
    );
  }

  const isLandlord = profile?.role === "landlord" || profile?.role === "admin";
  const publicProfileHref = profile ? `/landlords/${profile.id}` : null;
  const showPublicProfile =
    Boolean(publicProfileHref) && (isLandlord || (stats?.published ?? 0) > 0);
  const roleLabel =
    profile?.role === "admin"
      ? "Admin"
      : profile?.role === "landlord"
        ? "Landlord"
        : "Renter";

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
            <span className="text-ink">Profile</span>
          </nav>
          <div className="mt-7">
            <p className="text-brand">Your profile</p>
            <h1 className="mt-3 text-[clamp(2.4rem,5vw,3.8rem)] leading-[0.98] tracking-[-0.03em] text-ink">
              Make it yours<span className="text-brand">.</span>
            </h1>
            <p className="mt-3 max-w-xl text-[13px] leading-[1.8] text-muted-foreground">
              Add a photo, a short bio, and contact details. Landlords and
              renters see this when they visit your profile.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12">
        <div className="shell grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <section className="rounded-[24px] border border-border/80 bg-paper p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-[1.7rem] leading-tight text-ink">
                  Profile details
                </h2>
                <p className="mt-1 text-[11.5px] text-muted-foreground">
                  This information appears on your public profile.
                </p>
              </div>
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-brand-soft text-brand">
                <UserRound className="size-4" strokeWidth={1.8} />
              </span>
            </div>

            {notice && (
              <p className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-brand/15 bg-brand-soft px-3 py-1.5 text-[11px] font-semibold text-brand">
                <CheckCircle2 className="size-3.5" strokeWidth={1.8} />
                {notice}
              </p>
            )}

            {error && (
              <p
                role="alert"
                className="mt-4 rounded-[10px] border border-destructive/20 bg-destructive/5 px-3 py-2 text-[11px] text-destructive"
              >
                {error}
              </p>
            )}

            {loading && !profile ? (
              <div className="mt-6 space-y-4">
                <div className="h-24 animate-pulse rounded-[18px] bg-muted/50" />
                <div className="h-10 animate-pulse rounded-[10px] bg-muted/50" />
                <div className="h-28 animate-pulse rounded-[10px] bg-muted/50" />
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="flex flex-wrap items-center gap-4 rounded-[18px] border border-border/70 bg-background/60 p-4">
                  {form.image ? (
                    <Image
                      src={form.image}
                      alt={form.name || "Your profile photo"}
                      width={80}
                      height={80}
                      className="size-20 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex size-20 items-center justify-center rounded-full bg-brand-soft text-[20px] font-bold text-brand">
                      {initialsFor(form.name || user?.name, user?.email)}
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="text-[12px] font-semibold text-ink">
                      Profile photo
                    </p>
                    <p className="mt-0.5 text-[10.5px] text-muted-foreground">
                      A clear, friendly photo works best. JPG or PNG.
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                      <label className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-paper px-3.5 text-[11px] font-semibold text-ink transition hover:border-brand/40 hover:text-brand">
                        {uploading ? (
                          <Loader2
                            className="size-3.5 animate-spin"
                            strokeWidth={2}
                          />
                        ) : (
                          <ImagePlus className="size-3.5" strokeWidth={1.8} />
                        )}
                        {uploading
                          ? "Uploading"
                          : form.image
                            ? "Change photo"
                            : "Upload photo"}
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          disabled={uploading}
                          onChange={(event) =>
                            void handleAvatarUpload(event.target.files)
                          }
                        />
                      </label>
                      {form.image && (
                        <button
                          type="button"
                          onClick={() => updateForm("image", "")}
                          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-destructive/20 bg-destructive/5 px-3 text-[11px] font-semibold text-destructive"
                        >
                          <X className="size-3.5" strokeWidth={2} />
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <label className="block">
                  <span className={labelClass}>Full name</span>
                  <input
                    value={form.name}
                    onChange={(event) => updateForm("name", event.target.value)}
                    required
                    className={inputClass}
                    placeholder="Your name"
                  />
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className={labelClass}>Phone</span>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(event) =>
                        updateForm("phone", event.target.value)
                      }
                      className={inputClass}
                      placeholder="+1 (555) 000-0000"
                    />
                  </label>
                  <label className="block">
                    <span className={labelClass}>Location</span>
                    <input
                      value={form.location}
                      onChange={(event) =>
                        updateForm("location", event.target.value)
                      }
                      className={inputClass}
                      placeholder="Austin, Texas"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className={labelClass}>Bio</span>
                  <textarea
                    value={form.bio}
                    onChange={(event) => updateForm("bio", event.target.value)}
                    rows={5}
                    maxLength={600}
                    className={`${inputClass} h-auto py-2.5 leading-relaxed`}
                    placeholder="Tell people a little about yourself."
                  />
                  <span className="mt-1 block text-right text-[10px] text-muted-foreground">
                    {form.bio.length}/600
                  </span>
                </label>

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
                    ) : (
                      <Save className="size-3.5" strokeWidth={2} />
                    )}
                    {saving ? "Saving" : "Save profile"}
                  </button>
                  <Link
                    href="/account"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-paper px-5 text-[12px] font-semibold text-ink/70"
                  >
                    Back to account
                  </Link>
                </div>
              </form>
            )}
          </section>

          <aside className="space-y-4">
            <div className="rounded-[24px] border border-border/80 bg-paper p-5 sm:p-6">
              <div className="flex items-center gap-3">
                {form.image ? (
                  <Image
                    src={form.image}
                    alt={form.name || "Your profile photo"}
                    width={56}
                    height={56}
                    className="size-14 rounded-full object-cover"
                  />
                ) : (
                  <span className="flex size-14 items-center justify-center rounded-full bg-brand-soft text-[15px] font-bold text-brand">
                    {initialsFor(form.name || user?.name, user?.email)}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="truncate text-[15px] font-semibold text-ink">
                    {form.name || "Your name"}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[10.5px] text-muted-foreground">
                    <BadgeCheck className="size-3 text-brand" strokeWidth={2} />
                    {roleLabel}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-[11.5px] leading-relaxed text-muted-foreground">
                {form.bio || "Your bio will appear here once you add one."}
              </p>

              <div className="mt-4 space-y-1.5 border-t border-border/70 pt-3 text-[10.5px] text-muted-foreground">
                <p className="flex items-center gap-1.5">
                  <Mail className="size-3" strokeWidth={1.8} />
                  {profile?.email ?? user?.email}
                </p>
                {form.phone && (
                  <p className="flex items-center gap-1.5">
                    <Phone className="size-3" strokeWidth={1.8} />
                    {form.phone}
                  </p>
                )}
                {form.location && (
                  <p className="flex items-center gap-1.5">
                    <MapPin className="size-3" strokeWidth={1.8} />
                    {form.location}
                  </p>
                )}
              </div>

              {showPublicProfile && publicProfileHref && (
                <Link
                  href={publicProfileHref}
                  className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-brand text-[11.5px] font-semibold text-white"
                >
                  View public profile
                  <ArrowRight className="size-3.5" strokeWidth={2} />
                </Link>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <StatCard label="Live homes" value={stats?.published ?? 0} />
              <StatCard label="In review" value={stats?.pending ?? 0} />
              <StatCard label="Requests" value={stats?.requests ?? 0} />
            </div>

            {isLandlord && (
              <Link
                href="/landlord"
                className="flex items-center justify-between gap-3 rounded-[20px] border border-border/80 bg-[#fffef8]/60 p-4 text-[11.5px] font-semibold text-ink transition hover:border-brand/30 hover:text-brand"
              >
                <span className="inline-flex items-center gap-2">
                  <Building2 className="size-4" strokeWidth={1.8} />
                  Landlord dashboard
                </span>
                <ArrowRight className="size-3.5" strokeWidth={2} />
              </Link>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-[18px] border border-border/80 bg-paper p-4">
      <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-2 text-[1.6rem] leading-none text-ink">{value}</p>
    </div>
  );
}

const labelClass =
  "text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground";

const inputClass =
  "mt-1.5 h-10 w-full rounded-[10px] border border-input bg-background px-3 text-[12px] font-medium text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15";
