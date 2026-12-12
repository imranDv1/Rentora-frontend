"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { testimonials } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const testimonial = testimonials[index];

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % testimonials.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion, index]);

  function step(direction: 1 | -1) {
    setIndex(
      (current) =>
        (current + direction + testimonials.length) % testimonials.length,
    );
  }

  return (
    <section id="testimonials" className="py-24 sm:py-28 lg:py-32">
      <div className="shell grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:items-start lg:gap-20">
        <div className="lg:pt-3">
          <Reveal>
            <p className=" text-brand">Kind words</p>
            <h2 className="mt-5 max-w-[15ch]  text-[clamp(2.75rem,5.2vw,4.4rem)] leading-[0.98] text-ink">
              Loved by people who value a{" "}
              <span className="italic text-brand">calm move.</span>
            </h2>
            <p className="mt-5 max-w-sm text-[13.5px] leading-[1.8] text-muted-foreground">
              No pushy agents, no surprise fees, no guesswork. Just good homes
              and the people who found them.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-9">
            <div className="flex items-end gap-4">
              <p className=" text-[4rem] leading-none text-ink">4.9</p>
              <div className="pb-1.5">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      className="size-3.5 fill-gold text-gold"
                      strokeWidth={1}
                    />
                  ))}
                </div>
                <p className="mt-1.5 text-[11px] font-medium text-muted-foreground">
                  from 2,180 verified reviews
                </p>
              </div>
            </div>

            <div className="mt-7 flex items-center gap-3 border-t border-border/80 pt-5">
              <div className="flex -space-x-2">
                {testimonials.slice(0, 4).map((person) => (
                  <Image
                    key={person.name}
                    src={person.avatar}
                    alt=""
                    width={32}
                    height={32}
                    className="size-8 rounded-full border-2 border-background object-cover"
                  />
                ))}
              </div>
              <p className="text-[11px] leading-snug text-muted-foreground">
                Join <span className="font-semibold text-ink">8,500+</span>{" "}
                tenants
                <br />
                who found their place.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div
            className="relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            <span className="absolute -top-6 left-7 z-10 inline-flex size-12 items-center justify-center rounded-full bg-brand text-white shadow-[0_14px_30px_-12px_rgba(11,66,52,0.8)]">
              <Quote className="size-5" fill="currentColor" strokeWidth={0} />
            </span>

            <div className="overflow-hidden rounded-[30px] border border-border/80 bg-paper p-6 pt-11 shadow-[0_24px_70px_-50px_rgba(18,33,26,0.5)] sm:p-9 sm:pt-12">
              <div
                className="flex gap-0.5"
                aria-label={`${testimonial.rating} out of 5 stars`}
              >
                {Array.from({ length: testimonial.rating }).map(
                  (_, starIndex) => (
                    <Star
                      key={starIndex}
                      className="size-3.5 fill-gold text-gold"
                      strokeWidth={1}
                    />
                  ),
                )}
              </div>

              <div
                className="mt-5 flex min-h-[13.5rem] items-start sm:min-h-[11.5rem]"
                aria-live="polite"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.blockquote
                    key={testimonial.name}
                    initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className=" text-[clamp(1.4rem,2.5vw,2rem)] leading-[1.35] tracking-[-0.01em] text-ink"
                  >
                    &ldquo;{testimonial.quote}&rdquo;
                  </motion.blockquote>
                </AnimatePresence>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border/80 pt-5">
                <div className="flex items-center gap-3">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={44}
                    height={44}
                    className="size-11 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-[12.5px] font-semibold text-ink">
                      {testimonial.name}
                    </p>
                    <p className="text-[10.5px] text-muted-foreground">
                      {testimonial.role} · {testimonial.location}
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-[#fffef8] px-2.5 py-1 text-[9.5px] font-medium text-muted-foreground">
                  Rented {testimonial.home}
                </span>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-semibold tracking-[0.12em] text-ink/60">
                    0{index + 1}
                  </span>
                  <span className="h-px w-5 bg-border" />
                  <span className="text-[10px] text-muted-foreground/60">
                    0{testimonials.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    {testimonials.map((person, dotIndex) => (
                      <button
                        key={person.name}
                        type="button"
                        onClick={() => setIndex(dotIndex)}
                        aria-label={`Show testimonial from ${person.name}`}
                        aria-current={dotIndex === index}
                        className={cn(
                          "h-1.5 rounded-full transition-all duration-300",
                          dotIndex === index
                            ? "w-5 bg-brand"
                            : "w-1.5 bg-border hover:bg-sand",
                        )}
                      />
                    ))}
                  </div>
                  <span className="mx-1 h-4 w-px bg-border" />
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous testimonial"
                    className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-paper text-ink/70 transition-colors hover:border-brand/30 hover:bg-brand-soft/50 hover:text-brand"
                  >
                    <ChevronLeft className="size-4" strokeWidth={1.8} />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next testimonial"
                    className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-paper text-ink/70 transition-colors hover:border-brand/30 hover:bg-brand-soft/50 hover:text-brand"
                  >
                    <ChevronRight className="size-4" strokeWidth={1.8} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
