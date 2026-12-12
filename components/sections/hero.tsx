"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  House,
  MapPin,
  Search,
  ShieldCheck,
  Star,
  Wallet,
} from "lucide-react";
import { useRentora } from "@/components/providers/rentora-context";
import {
  emptySearch,
  priceOptions,
  propertyTypeOptions,
  type SearchEventDetail,
  type SearchFilters,
} from "@/lib/search";

export function Hero() {
  const [form, setForm] = useState<SearchFilters>(emptySearch);
  const reduceMotion = useReducedMotion();

  function update<K extends keyof SearchFilters>(
    key: K,
    value: SearchFilters[K],
  ) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    window.dispatchEvent(
      new CustomEvent<SearchEventDetail>("rentora:search", {
        detail: form,
      }),
    );

    document
      .getElementById("featured")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.09, delayChildren: 0.12 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.85,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink"
    >
      {/* Background image */}
      <Image
        src="/hero.jpg"
        alt="A modern luxury home framed by trees at dusk"
        fill
        priority
        quality={88}
        sizes="100vw"
        className="object-cover object-center"
      />

      <div className="hero-noise absolute inset-0" aria-hidden="true" />

      <div
        className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/45 to-transparent"
        aria-hidden="true"
      />

      <div className="grain absolute inset-0" aria-hidden="true" />

      {/* Main content */}
      <div className="shell relative z-10 flex flex-1 flex-col items-center justify-center py-28 text-center sm:py-32">
        <motion.div
          variants={container}
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          className="flex w-full flex-col items-center text-center"
        >
          <motion.p variants={item} className=" text-white/65">
            Curated rental homes · Since 2016
          </motion.p>

          <motion.h1
            variants={item}
            className="mx-auto mt-6 w-full max-w-none text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.93] tracking-tight text-white"
          >
            Find a place to
            <br />
            truly call
            <span className="text-green-700">yours.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mx-auto mt-7 max-w-[30rem] text-[15px] leading-[1.75] text-white/72 sm:text-base"
          >
            Discover a considered collection of verified rentals — honest
            pricing, thoughtful spaces, and neighbourhoods worth settling into.
          </motion.p>
        </motion.div>

        {/* Search form */}
        <motion.form
          id="hero-search"
          onSubmit={handleSubmit}
          initial={reduceMotion ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.85,
            delay: 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-10 w-full max-w-5xl rounded-[24px] border border-white/40 bg-paper/95 p-2 shadow-[0_30px_80px_-24px_rgba(4,12,8,0.65)] backdrop-blur-xl sm:mt-12"
          aria-label="Search rental homes"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[1.45fr_1fr_1.05fr_1.05fr_auto]">
            {/* Location */}
            <label className="group flex cursor-text items-center gap-3 rounded-[17px] px-4 py-3.5 transition-colors hover:bg-[#fffef8]/70 xl:border-r xl:border-border/70">
              <MapPin
                className="size-[17px] shrink-0 text-brand"
                strokeWidth={1.7}
              />

              <span className="min-w-0 flex-1 text-left">
                <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  Location
                </span>

                <input
                  id="hero-location"
                  value={form.location}
                  onChange={(event) => update("location", event.target.value)}
                  placeholder="City, neighbourhood, or ZIP"
                  className="mt-1 w-full bg-transparent text-[13px] font-medium text-ink outline-none placeholder:font-normal placeholder:text-muted-foreground/75"
                  autoComplete="off"
                />
              </span>
            </label>

            {/* Property type */}
            <label className="group relative flex cursor-pointer items-center gap-3 rounded-[17px] px-4 py-3.5 transition-colors hover:bg-[#fffef8]/70 xl:border-r xl:border-border/70">
              <House
                className="size-[17px] shrink-0 text-brand"
                strokeWidth={1.7}
              />

              <span className="min-w-0 flex-1 text-left">
                <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  Property type
                </span>

                <select
                  value={form.type}
                  onChange={(event) => update("type", event.target.value)}
                  className="mt-1 w-full cursor-pointer appearance-none bg-transparent pr-5 text-[13px] font-medium text-ink outline-none"
                  aria-label="Property type"
                >
                  {propertyTypeOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </span>

              <ChevronDown
                className="pointer-events-none absolute bottom-4 right-3 size-3.5 text-muted-foreground"
                strokeWidth={1.8}
              />
            </label>

            {/* Move-in date */}
            <label className="group flex cursor-pointer items-center gap-3 rounded-[17px] px-4 py-3.5 transition-colors hover:bg-[#fffef8]/70 xl:border-r xl:border-border/70">
              <CalendarDays
                className="size-[17px] shrink-0 text-brand"
                strokeWidth={1.7}
              />

              <span className="min-w-0 flex-1 text-left">
                <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  Move-in date
                </span>

                <input
                  type="date"
                  value={form.moveIn}
                  onChange={(event) => update("moveIn", event.target.value)}
                  className="mt-1 w-full bg-transparent text-[13px] font-medium text-ink outline-none"
                  aria-label="Move-in date"
                />
              </span>
            </label>

            {/* Monthly budget */}
            <label className="group relative flex cursor-pointer items-center gap-3 rounded-[17px] px-4 py-3.5 transition-colors hover:bg-[#fffef8]/70 xl:border-r xl:border-border/70">
              <Wallet
                className="size-[17px] shrink-0 text-brand"
                strokeWidth={1.7}
              />

              <span className="min-w-0 flex-1 text-left">
                <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  Monthly budget
                </span>

                <select
                  value={form.price}
                  onChange={(event) =>
                    update(
                      "price",
                      event.target.value as SearchFilters["price"],
                    )
                  }
                  className="mt-1 w-full cursor-pointer appearance-none bg-transparent pr-5 text-[13px] font-medium text-ink outline-none"
                  aria-label="Price range"
                >
                  {priceOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </span>

              <ChevronDown
                className="pointer-events-none absolute bottom-4 right-3 size-3.5 text-muted-foreground"
                strokeWidth={1.8}
              />
            </label>

            {/* Search button */}
            <div className="p-1 md:col-span-2 xl:col-span-1 xl:p-0 xl:pl-2">
              <button
                type="submit"
                className="group inline-flex h-[58px] w-full items-center justify-center gap-2.5 rounded-[17px] bg-brand px-6 text-[13px] font-semibold text-white shadow-[0_16px_34px_-16px_rgba(11,66,52,0.9)] transition-colors duration-300 hover:bg-brand-deep xl:w-auto xl:min-w-[132px] xl:rounded-[16px]"
              >
                <Search className="size-4" strokeWidth={2} />
                Search homes
              </button>
            </div>
          </div>
        </motion.form>

        {/* Statistics */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.8 }}
          className="mt-7 flex flex-col items-center gap-5 text-center text-white/70"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[12px] font-medium">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck
                className="size-[15px] text-[#cfe4d7]"
                strokeWidth={1.8}
              />
              2,400+ verified listings
            </span>

            <span className="hidden h-3.5 w-px bg-white/20 sm:block" />

            <span className="inline-flex items-center gap-2">
              <span className="flex -space-x-1.5">
                {["tenant-1", "tenant-2", "tenant-3", "tenant-5"].map(
                  (name) => (
                    <Image
                      key={name}
                      src={`/avatars/${name}.jpg`}
                      alt=""
                      width={24}
                      height={24}
                      className="size-6 rounded-full border-2 border-[#26372d] object-cover"
                    />
                  ),
                )}
              </span>
              8,500+ happy tenants
            </span>

            <span className="hidden h-3.5 w-px bg-white/20 sm:block" />

            <span className="inline-flex items-center gap-1.5">
              <Star
                className="size-[14px] fill-[#e4c078] text-[#e4c078]"
                strokeWidth={1}
              />
              4.9 average from 2,180 reviews
            </span>
          </div>

          <a
            href="#featured"
            className="group inline-flex w-fit items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55 transition-colors hover:text-white"
          >
            Scroll to explore
            <span className="inline-flex size-7 items-center justify-center rounded-full border border-white/25 transition-colors group-hover:border-white/50 group-hover:bg-white/10">
              <ArrowRight className="size-3 rotate-90" strokeWidth={1.8} />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
