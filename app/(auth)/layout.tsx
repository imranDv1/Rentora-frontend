import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Star } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-svh lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-ink lg:block">
        <Image
          src="/hero.jpg"
          alt="A modern luxury home framed by trees at dusk"
          fill
          priority
          quality={80}
          sizes="52vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(120deg,rgba(7,35,27,0.94)_0%,rgba(7,35,27,0.78)_48%,rgba(7,35,27,0.4)_100%)]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 ring-1 ring-inset ring-white/10"
          aria-hidden="true"
        />
        <div className="grain absolute inset-0" aria-hidden="true" />

        <div className="relative flex h-full flex-col justify-between p-10 xl:p-14">
          <Link
            href="/"
            className="inline-flex w-fit rounded-lg outline-offset-4"
            aria-label="Rentora home"
          >
            <BrandLogo variant="light" />
          </Link>

          <div className="max-w-md">
            <p className="eyebrow text-[#d8c9b4]">
              Verified rentals, thoughtfully managed
            </p>
            <h2 className="mt-5 text-[clamp(2.6rem,4.4vw,3.9rem)] leading-[0.98] tracking-[-0.03em] text-white">
              A calmer way to find a place to call{" "}
              <span className="italic text-[#e8dcc7]">home.</span>
            </h2>
            <p className="mt-5 max-w-sm text-[13px] leading-[1.8] text-white/65">
              Save the homes you love, request viewings, and keep every
              conversation in one considered place.
            </p>

            <div className="mt-8 flex items-center gap-4 rounded-[18px] border border-white/12 bg-white/[0.06] px-4 py-3.5 backdrop-blur-md">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#e8dcc7]">
                <Star className="size-4" fill="currentColor" strokeWidth={0} />
              </span>
              <div>
                <p className="text-[11.5px] font-semibold text-white">
                  Rated 4.9 by renters
                </p>
                <p className="mt-0.5 text-[10.5px] text-white/55">
                  Every home visited and approved in person.
                </p>
              </div>
            </div>
          </div>

          <p className="flex items-center gap-2 text-[10px] font-medium text-white/45">
            <ShieldCheck className="size-3.5" strokeWidth={1.8} />
            Secure sign-in · No passwords · Your data stays yours
          </p>
        </div>
      </aside>

      <main className="relative flex min-h-svh flex-col bg-background">
        <div
          className="pointer-events-none absolute -right-24 -top-24 size-[24rem] rounded-full bg-brand/8 blur-[100px]"
          aria-hidden="true"
        />

        <div className="relative flex items-center justify-between px-5 py-5 sm:px-8">
          <Link
            href="/"
            className="rounded-lg outline-offset-4 lg:hidden"
            aria-label="Rentora home"
          >
            <BrandLogo />
          </Link>
          <Link
            href="/"
            className="ml-auto inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[11px] font-semibold text-muted-foreground transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5" strokeWidth={2} />
            Back to home
          </Link>
        </div>

        <div className="relative flex flex-1 items-center justify-center px-5 py-8 sm:px-8">
          <div className="w-full max-w-[420px]">{children}</div>
        </div>

        <p className="relative px-5 pb-6 text-center text-[10px] leading-relaxed text-muted-foreground/70">
          © Rentora. Curated rental homes, verified in person.
        </p>
      </main>
    </div>
  );
}
