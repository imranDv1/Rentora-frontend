"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Building2, Loader2, ShieldCheck, X } from "lucide-react";
import { becomeLandlord } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const linkClass =
  "inline-flex items-center gap-1 transition-colors hover:text-white/70";

export function BecomeLandlordLink() {
  const router = useRouter();
  const { data: session, isPending, refetch } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const user = session?.user;
  const role = (user as { role?: string | null } | undefined)?.role ?? null;
  const isLandlordOrAdmin = role === "landlord" || role === "admin";

  useEffect(() => {
    if (!open) return;

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape" && !submitting) setOpen(false);
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, submitting]);

  async function handleConfirm() {
    setSubmitting(true);
    setError("");
    try {
      await becomeLandlord();
      await refetch();
      setOpen(false);
      router.push("/landlord");
      router.refresh();
    } catch (confirmError) {
      setError(
        confirmError instanceof Error
          ? confirmError.message
          : "Could not switch your account to landlord. Please try again.",
      );
      setSubmitting(false);
    }
  }

  // Still loading the session — render the plain link without role actions.
  if (isPending) {
    return (
      <span className={cn(linkClass, "cursor-default opacity-60")} aria-disabled="true">
        Become a Landlord
      </span>
    );
  }

  // Signed out — send them to sign in first; the switch happens afterwards
  // from their own authenticated session, never from the footer alone.
  if (!user) {
    return (
      <Link href="/login?next=/landlord" className={linkClass}>
        Become a Landlord
        <ArrowUpRight className="size-2.5" strokeWidth={2} />
      </Link>
    );
  }

  // Already a landlord (or an admin, who can also use the dashboard).
  if (isLandlordOrAdmin) {
    return (
      <Link href="/landlord" className={linkClass}>
        Landlord dashboard
        <ArrowUpRight className="size-2.5" strokeWidth={2} />
      </Link>
    );
  }

  // Signed-in renter — require an explicit confirmation before the
  // server-side role change is requested.
  return (
    <>
      <button
        type="button"
        onClick={() => {
          setError("");
          setOpen(true);
        }}
        className={linkClass}
      >
        Become a Landlord
        <ArrowUpRight className="size-2.5" strokeWidth={2} />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/60 p-3 backdrop-blur-sm sm:items-center sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !submitting) {
              setOpen(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="become-landlord-title"
            className="w-full max-w-md rounded-[24px] border border-border bg-paper p-6 text-left text-ink shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-brand-soft text-brand">
                <Building2 className="size-5" strokeWidth={1.8} />
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                disabled={submitting}
                aria-label="Close"
                className="inline-flex size-8 items-center justify-center rounded-full text-ink/60 transition hover:bg-ink/5 hover:text-ink disabled:opacity-50"
              >
                <X className="size-4" strokeWidth={2} />
              </button>
            </div>

            <h2
              id="become-landlord-title"
              className="mt-4 text-[1.5rem] leading-tight"
            >
              Become a Landlord?
            </h2>
            <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
              This permanently switches your own Rentora account from{" "}
              <span className="font-semibold text-ink">Renter</span> to{" "}
              <span className="font-semibold text-ink">Landlord</span>, so you
              can submit homes for review and handle rental requests. New
              homes still need admin approval before they go live.
            </p>
            <p className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
              <ShieldCheck className="size-3.5 shrink-0 text-brand" strokeWidth={1.8} />
              Only your signed-in account is changed — no one else&apos;s.
            </p>

            {error && (
              <p
                role="alert"
                className="mt-4 rounded-[10px] border border-destructive/20 bg-destructive/5 px-3 py-2 text-[11px] text-destructive"
              >
                {error}
              </p>
            )}

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => void handleConfirm()}
                disabled={submitting}
                className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-brand px-3.5 text-[11.5px] font-semibold text-white transition hover:bg-brand-deep disabled:opacity-60"
              >
                {submitting ? (
                  <Loader2 className="size-3.5 animate-spin" strokeWidth={2} />
                ) : null}
                {submitting ? "Switching account" : "Become a landlord"}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                disabled={submitting}
                className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-background px-4 text-[11.5px] font-semibold text-ink/70 transition hover:text-ink disabled:opacity-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
