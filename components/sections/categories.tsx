"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { categories } from "@/lib/site-data";

export function Categories() {
  function chooseCategory(type: string) {
    window.dispatchEvent(
      new CustomEvent("rentora:category", { detail: { type } }),
    );
  }

  return (
    <section
      id="categories"
      className="grain relative overflow-hidden bg-ink py-24 text-white sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute -left-40 top-0 size-[34rem] rounded-full bg-brand/15 blur-[120px]"
        aria-hidden="true"
      />
      <div className="shell relative">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:items-end lg:gap-16">
          <Reveal>
            <p className=" text-[#c9bda9]">Browse by space</p>
            <h2 className="mt-5 max-w-[15ch]  text-[clamp(2.75rem,5.4vw,4.6rem)] leading-[0.98] text-white">
              A home for every{" "}
              <span className="italic text-[#e8dcc7]">chapter.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:pb-2">
            <p className="max-w-sm text-[14px] leading-[1.8] text-white/55">
              From a pied-à-terre in the city to a garden for the family — start
              with the shape of the life you want.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {categories.map((category, index) => (
            <Reveal key={category.name} delay={index * 0.08}>
              <a
                href="#featured"
                onClick={() => chooseCategory(category.type)}
                className="group relative block aspect-[4/5] overflow-hidden rounded-[22px] border border-white/10"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  quality={80}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0a1611] via-[#0a1611]/25 to-black/10 transition-opacity duration-500"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(11,66,52,0.55), transparent 60%)",
                  }}
                  aria-hidden="true"
                />

                <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                  <span className="text-[10px] font-semibold tracking-[0.18em] text-white/55">
                    0{index + 1}
                  </span>
                  <span className="inline-flex size-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:border-white/60 group-hover:bg-white group-hover:text-ink">
                    <ArrowUpRight className="size-3.5" strokeWidth={1.9} />
                  </span>
                </div>

                <div className="absolute inset-x-4 bottom-4">
                  <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[9px] font-medium tracking-[0.04em] text-white/80 backdrop-blur-md">
                    {category.count.toLocaleString("en-US")} homes
                  </span>
                  <h3 className="mt-2.5  text-[1.65rem] leading-none text-white">
                    {category.name}
                  </h3>
                  <p className="mt-1.5 text-[11px] text-white/55 transition-colors group-hover:text-white/75">
                    {category.description}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
