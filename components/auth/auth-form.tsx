"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  KeyRound,
  Loader2,
  Mail,
} from "lucide-react";
import { becomeLandlord } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

type Mode = "login" | "signup";
type Step = "email" | "otp" | "done";
type Pending = "send" | "verify" | "google" | null;

function messageFromError(error: unknown, fallback: string) {
  if (error && typeof error === "object") {
    const { message, code } = error as { message?: unknown; code?: unknown };

    if (code === "OTP_EXPIRED") return "That code has expired. Send a new one.";
    if (code === "INVALID_OTP") {
      return "That code isn't right. Check it and try again.";
    }
    if (code === "TOO_MANY_ATTEMPTS") {
      return "Too many attempts. Request a fresh code and try again.";
    }
    if (typeof message === "string" && message.length > 0) return message;
  }

  return fallback;
}

function hrefWithNext(path: string, next: string) {
  return next === "/account"
    ? path
    : `${path}?next=${encodeURIComponent(next)}`;
}

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextParam = searchParams.get("next");
  const next =
    nextParam && nextParam.startsWith("/") && !nextParam.startsWith("//")
      ? nextParam
      : "/account";

  const {
    data: session,
    isPending: sessionPending,
    refetch: refetchSession,
  } = authClient.useSession();

  const [step, setStep] = useState<Step>("email");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState<Pending>(null);
  const [cooldown, setCooldown] = useState(0);
  const [accountType, setAccountType] = useState<"renter" | "landlord">(
    "renter",
  );

  const busy = pending !== null;

  useEffect(() => {
    if (session?.user) {
      router.replace(next);
    }
  }, [session, next, router]);

  useEffect(() => {
    if (cooldown <= 0) return;

    const timer = window.setInterval(
      () => setCooldown((current) => Math.max(0, current - 1)),
      1000,
    );

    return () => window.clearInterval(timer);
  }, [cooldown]);

  async function sendOtp(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    setError(null);

    const cleanEmail = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("Enter a valid email address.");
      return;
    }

    if (mode === "signup" && name.trim().length < 2) {
      setError("Please tell us your name.");
      return;
    }

    setPending("send");

    const { error: sendError } = await authClient.emailOtp.sendVerificationOtp({
      email: cleanEmail,
      type: "sign-in",
    });

    setPending(null);

    if (sendError) {
      setError(
        messageFromError(sendError, "Could not send the code. Try again."),
      );
      return;
    }

    setEmail(cleanEmail);
    setOtp("");
    setStep("otp");
    setCooldown(30);
  }

  async function verifyOtp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (otp.length !== 6) {
      setError("Enter the 6-digit code from your email.");
      return;
    }

    setPending("verify");

    const { error: verifyError } = await authClient.signIn.emailOtp({
      email,
      otp,
      ...(name.trim() ? { name: name.trim() } : {}),
    });

    setPending(null);

    if (verifyError) {
      setError(
        messageFromError(verifyError, "That code didn't work. Try again."),
      );
      return;
    }

    setStep("done");

    // New landlord accounts get the rental role right after sign-in.
    if (mode === "signup" && accountType === "landlord") {
      await becomeLandlord().catch(() => undefined);
    }

    await refetchSession();
  }

  async function signInWithGoogle() {
    setError(null);
    setPending("google");

    // Google redirects away, so remember the chosen role and apply it on the
    // account page once the session is back.
    try {
      if (mode === "signup" && accountType === "landlord") {
        window.localStorage.setItem("rentora_pending_role", "landlord");
      } else {
        window.localStorage.removeItem("rentora_pending_role");
      }
    } catch {
      // Ignore storage failures; the account page can still upgrade later.
    }

    const { error: googleError } = await authClient.signIn.social({
      provider: "google",
      callbackURL: `${window.location.origin}${next}`,
    });

    if (googleError) {
      setPending(null);
      setError(
        messageFromError(
          googleError,
          "Google sign-in isn't available right now. Try email instead.",
        ),
      );
    }
  }

  const heading =
    step === "done"
      ? "You're in."
      : mode === "login"
        ? "Welcome back."
        : "Create your account.";

  return (
    <div>
      <p className="eyebrow text-brand">
        {mode === "login" ? "Sign in" : "Get started"}
      </p>
      <h1 className="mt-4 text-[clamp(2.35rem,5vw,3.15rem)] leading-[0.98] tracking-[-0.03em] text-ink">
        {heading}
        <span className="text-brand">.</span>
      </h1>

      {step === "done" ? (
        <div className="mt-8 rounded-[20px] border border-border/80 bg-paper px-6 py-10 text-center">
          <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-brand-soft text-brand">
            <CheckCircle2 className="size-7" strokeWidth={1.6} />
          </span>
          <p className="mt-5 text-[15px] font-semibold text-ink">
            Signed in successfully
          </p>
          <p className="mt-1.5 text-[12px] leading-relaxed text-muted-foreground">
            Taking you to your account…
          </p>
          <Link
            href={next}
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-brand px-5 text-[11.5px] font-semibold text-white transition-colors hover:bg-brand-deep"
          >
            Continue
            <ArrowRight className="size-3.5" strokeWidth={2} />
          </Link>
        </div>
      ) : (
        <>
          <p className="mt-3 max-w-[34ch] text-[12.5px] leading-relaxed text-muted-foreground">
            {mode === "login"
              ? "Sign in with a one-time code — no password to remember."
              : "Create your account with a one-time code — no password needed."}
          </p>

          <button
            type="button"
            onClick={signInWithGoogle}
            disabled={busy}
            className="mt-7 flex h-11 w-full items-center justify-center gap-2.5 rounded-full border border-border bg-paper text-[12px] font-semibold text-ink transition-colors hover:bg-[#fffef8]/70 disabled:opacity-60"
          >
            {pending === "google" ? (
              <Loader2 className="size-4 animate-spin" strokeWidth={2} />
            ) : (
              <GoogleIcon />
            )}
            Continue with Google
          </button>

          <div className="my-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-border" />
            <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              or use email
            </span>
            <span className="h-px flex-1 bg-border" />
          </div>

          {step === "otp" ? (
            <form onSubmit={verifyOtp} className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setStep("email");
                  setOtp("");
                  setError(null);
                }}
                className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-ink"
              >
                <ArrowLeft className="size-3" strokeWidth={2} />
                Change email
              </button>

              <p className="text-[12px] leading-relaxed text-muted-foreground">
                We sent a 6-digit code to{" "}
                <span className="font-semibold text-ink">{email}</span>. It
                expires in 5 minutes.
              </p>

              <label className="block">
                <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
                  One-time code
                </span>
                <input
                  type="text"
                  required
                  value={otp}
                  onChange={(event) =>
                    setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  placeholder="000000"
                  autoComplete="one-time-code"
                  inputMode="numeric"
                  maxLength={6}
                  autoFocus
                  className="mt-1.5 h-14 w-full rounded-[14px] border border-input bg-paper text-center text-[24px] font-bold tracking-[0.42em] text-ink outline-none transition placeholder:text-muted-foreground/40 focus:border-brand focus:ring-2 focus:ring-brand/15"
                />
              </label>

              {error && <FormError message={error} />}

              <button
                type="submit"
                disabled={busy || otp.length !== 6}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand text-[12px] font-semibold text-white shadow-[0_14px_28px_-16px_rgba(11,66,52,0.9)] transition-colors hover:bg-brand-deep active:scale-[0.99] disabled:opacity-70"
              >
                {pending === "verify" ? (
                  <Loader2 className="size-3.5 animate-spin" strokeWidth={2} />
                ) : null}
                {pending === "verify" ? "Verifying" : "Verify and sign in"}
                {pending !== "verify" && (
                  <ArrowRight className="size-3.5" strokeWidth={2} />
                )}
              </button>

              <p className="text-center text-[11px] text-muted-foreground">
                Didn&apos;t get it?{" "}
                {cooldown > 0 ? (
                  <span className="font-semibold text-ink/50">
                    Resend in {cooldown}s
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => sendOtp()}
                    disabled={busy}
                    className="font-semibold text-brand underline-offset-4 hover:underline"
                  >
                    Send a new code
                  </button>
                )}
              </p>
            </form>
          ) : (
            <form onSubmit={sendOtp} className="space-y-3.5">
              {mode === "signup" && (
                <fieldset>
                  <legend className="text-[9px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
                    I&apos;m joining to
                  </legend>
                  <div
                    className="mt-1.5 grid grid-cols-2 gap-2"
                    role="radiogroup"
                    aria-label="Account type"
                  >
                    <button
                      type="button"
                      role="radio"
                      aria-checked={accountType === "renter"}
                      onClick={() => setAccountType("renter")}
                      className={cn(
                        "rounded-[12px] border px-3 py-3 text-left transition",
                        accountType === "renter"
                          ? "border-brand bg-brand-soft/60 ring-1 ring-brand/25"
                          : "border-input bg-paper hover:border-brand/40",
                      )}
                    >
                      <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-ink">
                        <KeyRound
                          className="size-3.5 text-brand"
                          strokeWidth={1.9}
                        />
                        Rent a home
                      </span>
                      <span className="mt-1 block text-[10.5px] leading-relaxed text-muted-foreground">
                        Save homes and request viewings.
                      </span>
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={accountType === "landlord"}
                      onClick={() => setAccountType("landlord")}
                      className={cn(
                        "rounded-[12px] border px-3 py-3 text-left transition",
                        accountType === "landlord"
                          ? "border-brand bg-brand-soft/60 ring-1 ring-brand/25"
                          : "border-input bg-paper hover:border-brand/40",
                      )}
                    >
                      <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-ink">
                        <Building2
                          className="size-3.5 text-brand"
                          strokeWidth={1.9}
                        />
                        List a home
                      </span>
                      <span className="mt-1 block text-[10.5px] leading-relaxed text-muted-foreground">
                        Submit your house for review.
                      </span>
                    </button>
                  </div>
                </fieldset>
              )}

              {mode === "signup" && (
                <label className="block">
                  <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
                    Full name
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Alex Morgan"
                    autoComplete="name"
                    className="mt-1.5 h-11 w-full rounded-[11px] border border-input bg-paper px-3.5 text-[12.5px] text-ink outline-none transition placeholder:text-muted-foreground/70 focus:border-brand focus:ring-2 focus:ring-brand/15"
                  />
                </label>
              )}

              <label className="block">
                <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-muted-foreground">
                  Email address
                </span>
                <span className="relative mt-1.5 block">
                  <Mail
                    className="pointer-events-none absolute left-3.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
                    strokeWidth={1.8}
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    inputMode="email"
                    className="h-11 w-full rounded-[11px] border border-input bg-paper pl-10 pr-3.5 text-[12.5px] text-ink outline-none transition placeholder:text-muted-foreground/70 focus:border-brand focus:ring-2 focus:ring-brand/15"
                  />
                </span>
              </label>

              {error && <FormError message={error} />}

              <button
                type="submit"
                disabled={busy}
                className="mt-1 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand text-[12px] font-semibold text-white shadow-[0_14px_28px_-16px_rgba(11,66,52,0.9)] transition-colors hover:bg-brand-deep active:scale-[0.99] disabled:opacity-70"
              >
                {pending === "send" ? (
                  <Loader2 className="size-3.5 animate-spin" strokeWidth={2} />
                ) : null}
                {pending === "send" ? "Sending code" : "Send code"}
                {pending !== "send" && (
                  <ArrowRight className="size-3.5" strokeWidth={2} />
                )}
              </button>
            </form>
          )}

          <p className="mt-6 text-center text-[11px] text-muted-foreground">
            {mode === "login" ? "New to Rentora?" : "Already have an account?"}{" "}
            <Link
              href={hrefWithNext(mode === "login" ? "/signup" : "/login", next)}
              className="font-semibold text-brand underline-offset-4 hover:underline"
            >
              {mode === "login" ? "Create an account" : "Log in"}
            </Link>
          </p>

          <p className="mt-5 text-center text-[9.5px] leading-relaxed text-muted-foreground/80">
            By continuing, you agree to Rentora&apos;s Terms of Service and
            Privacy Policy.
          </p>
        </>
      )}

      {sessionPending && !session?.user && step === "email" ? (
        <span className="sr-only" aria-live="polite">
          Checking your session
        </span>
      ) : null}
    </div>
  );
}

function FormError({ message }: { message: string }) {
  return (
    <p
      role="alert"
      className={cn(
        "rounded-[12px] border border-destructive/20 bg-destructive/5 px-3 py-2 text-[11px] text-destructive",
      )}
    >
      {message}
    </p>
  );
}

function GoogleIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-4"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.98.66-2.24 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.43.34-2.09V7.07H2.18A11 11 0 0 0 1 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.55 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z"
      />
    </svg>
  );
}
