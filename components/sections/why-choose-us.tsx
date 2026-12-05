import Image from "next/image";
import {
  BadgeDollarSign,
  Headset,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { benefits } from "@/lib/site-data";

const icons = {
  shield: ShieldCheck,
  lock: LockKeyhole,
  price: BadgeDollarSign,
  support: Headset,
} as const;

export function WhyChooseUs() {
  return (
    <section id="why-rentora" className="bg-paper py-24 sm:py-28 lg:py-32">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div>
            <Reveal>
              <p className=" text-brand">The Rentora standard</p>
              <h2 className="mt-5 max-w-[13ch]  text-[clamp(2.75rem,5.2vw,4.5rem)] leading-[0.98] text-ink">
                Renting, without the{" "}
                <span className="italic text-brand">guesswork.</span>
              </h2>
              <p className="mt-5 max-w-md text-[14px] leading-[1.8] text-muted-foreground">
                We built Rentora because finding a home should feel like
                possibility, not paperwork. Every detail is checked, every price
                is clear, and a real person is always within reach.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="mt-9">
              <div className="relative overflow-hidden rounded-[26px]">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/properties/willow-1.jpg"
                    alt="A warm, light-filled living room in a Rentora home"
                    fill
                    quality={82}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-[16px] border border-white/50 bg-white/95 px-4 py-3 shadow-[0_18px_40px_-20px_rgba(4,12,8,0.45)] backdrop-blur-md sm:right-auto sm:max-w-[19rem]">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                    <ShieldCheck className="size-4" strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="text-[11.5px] font-semibold text-ink">
                      Every home inspected
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      In person, before it reaches you.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:pt-2">
            {benefits.map((benefit, index) => {
              const Icon = icons[benefit.icon];
              return (
                <Reveal key={benefit.title} delay={index * 0.08}>
                  <div className="group flex gap-4 border-b border-border/80 py-6 first:border-t first:border-border/80 lg:gap-5 lg:py-7">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-[#F5F7FA] text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                      <Icon className="size-[18px]" strokeWidth={1.7} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="text-[15.5px] font-semibold tracking-[-0.01em] text-ink">
                          {benefit.title}
                        </h3>
                        <span className="text-[9.5px] font-semibold tracking-[0.16em] text-muted-foreground/50">
                          0{index + 1}
                        </span>
                      </div>
                      <p className="mt-1.5 max-w-[25rem] text-[12.5px] leading-[1.7] text-muted-foreground">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}

            <Reveal delay={0.3}>
              <div className="mt-7 flex items-center gap-2.5 rounded-[14px] bg-brand-soft/70 px-4 py-3 text-[11px] font-medium text-brand">
                <Sparkles className="size-4 shrink-0" strokeWidth={1.8} />
                Independently rated 4.9/5 by 2,180 verified tenants.
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
