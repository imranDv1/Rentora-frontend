import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { PropertyExplorer } from "@/components/property/property-explorer";

export const metadata = {
  title: "Explore rental homes — Rentora",
  description:
    "Browse Rentora's full collection of verified apartments, villas, and family houses across the United States.",
};

export default function PropertiesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#fffefa] pb-14 pt-32 sm:pt-36">
        <div
          className="pointer-events-none absolute -right-32 -top-24 size-[32rem] rounded-full bg-brand/10 blur-[110px]"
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
            <span className="text-ink">Properties</span>
          </nav>

          <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
            <div>
              <p className=" text-brand">The collection</p>
              <h1 className="mt-4 max-w-[16ch]  text-[clamp(3rem,6.4vw,5.5rem)] leading-[0.95] text-ink">
                Find a place that feels like{" "}
                <span className="italic text-brand">yours.</span>
              </h1>
              <p className="mt-5 max-w-lg text-[13.5px] leading-[1.8] text-muted-foreground">
                Every home below has been visited, measured, and approved by our
                team. Filter by the details that matter — then take your time.
              </p>
            </div>

            <div className="flex flex-wrap gap-6 border-t border-border/80 pt-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <div>
                <p className=" text-4xl leading-none text-ink">06</p>
                <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                  Curated homes
                </p>
              </div>
              <div>
                <p className=" text-4xl leading-none text-ink">24</p>
                <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                  Cities
                </p>
              </div>
              <div>
                <p className=" text-4xl leading-none text-ink">4.9</p>
                <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                  Avg. rating
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="shell">
          <PropertyExplorer />

          <div className="mt-16 flex flex-col items-center justify-between gap-5 rounded-[24px] border border-border/80 bg-[#fffef8]/60 px-6 py-7 sm:flex-row sm:px-8">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                <Sparkles className="size-4" strokeWidth={1.8} />
              </span>
              <div>
                <p className="text-[13px] font-semibold text-ink">
                  Looking for something specific?
                </p>
                <p className="mt-0.5 text-[11.5px] text-muted-foreground">
                  Tell us what home means to you. We&apos;ll do the searching.
                </p>
              </div>
            </div>
            <Link
              href="/#contact"
              className="group inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-[11.5px] font-semibold text-white transition-colors hover:bg-brand"
            >
              Talk to a specialist
              <ArrowRight
                className="size-3.5 transition-transform group-hover:translate-x-1"
                strokeWidth={2}
              />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
