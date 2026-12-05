import { KeyRound, MapPinned, Search, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { steps } from "@/lib/site-data";

const icons = {
  search: Search,
  explore: MapPinned,
  key: KeyRound,
} as const;

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[#F5F7FA] py-24 sm:py-28 lg:py-32"
    >
      <div className="shell relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className=" justify-center text-brand">Simple by design</p>
          <h2 className="mt-5  text-[clamp(2.75rem,5.2vw,4.4rem)] leading-[0.98] text-ink">
            From search to keys, in{" "}
            <span className="italic text-brand">three steps.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[13.5px] leading-[1.8] text-muted-foreground">
            No endless tabs. No chased emails. A guided path from first look to
            front door.
          </p>
        </Reveal>

        <div className="relative mt-16">
          <div
            className="absolute left-8 top-10 hidden h-[calc(100%-5rem)] border-l border-dashed border-brand/25 sm:block lg:hidden"
            aria-hidden="true"
          />
          <div
            className="absolute left-[16.66%] right-[16.66%] top-9 hidden border-t border-dashed border-brand/25 lg:block"
            aria-hidden="true"
          />

          <div className="grid gap-10 sm:gap-12 lg:grid-cols-3 lg:gap-8">
            {steps.map((step, index) => {
              const Icon = icons[step.icon];
              return (
                <Reveal key={step.number} delay={index * 0.12}>
                  <div className="group relative flex gap-5 sm:gap-6 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
                    <div className="relative z-10 flex shrink-0 flex-col items-center lg:mb-6">
                      <span className="inline-flex size-[4.5rem] items-center justify-center rounded-full border border-border/80 bg-paper text-brand shadow-[0_14px_30px_-18px_rgba(18,33,26,0.3)] transition-all duration-500 group-hover:-translate-y-1 group-hover:border-brand/25 group-hover:bg-brand group-hover:text-white">
                        <Icon className="size-6" strokeWidth={1.6} />
                      </span>
                      <span className="mt-3 text-[9px] font-bold tracking-[0.2em] text-muted-foreground/70">
                        STEP {step.number}
                      </span>
                    </div>

                    <div className="pt-1 lg:px-6 lg:pt-0">
                      <h3 className=" text-[1.7rem] leading-tight text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-2 max-w-xs text-[12.5px] leading-[1.75] text-muted-foreground lg:mx-auto">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal delay={0.25} className="mt-14 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-border/80 bg-paper/70 px-4 py-2.5 text-[11px] font-medium text-muted-foreground">
            <Sparkles className="size-3.5 text-brand" strokeWidth={1.8} />
            The average Rentora move takes 11 days, door to door.
          </div>
        </Reveal>
      </div>
    </section>
  );
}
