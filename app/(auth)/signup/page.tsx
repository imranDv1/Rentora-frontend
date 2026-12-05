import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Create an account — Rentora",
  description:
    "Create your Rentora account with a one-time email code or Google and start saving the homes you love.",
};

export default function SignupPage() {
  return (
    <Suspense fallback={<AuthSkeleton />}>
      <AuthForm mode="signup" />
    </Suspense>
  );
}

function AuthSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="h-3 w-20 rounded-full bg-muted" />
      <div className="mt-5 h-11 w-4/5 rounded-2xl bg-muted" />
      <div className="mt-3 h-3 w-full rounded-full bg-muted/70" />
      <div className="mt-3 h-3 w-3/4 rounded-full bg-muted/70" />
      <div className="mt-8 h-11 w-full rounded-full bg-muted" />
      <div className="mt-6 h-3 w-32 rounded-full bg-muted/70" />
      <div className="mt-5 h-11 w-full rounded-xl bg-muted/80" />
      <div className="mt-4 h-11 w-full rounded-xl bg-muted/80" />
      <div className="mt-4 h-11 w-full rounded-full bg-muted" />
    </div>
  );
}
