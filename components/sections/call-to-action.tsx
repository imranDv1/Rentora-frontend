import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

export function CallToAction() {
  return (
    <section className="pb-24 pt-6 sm:pb-28 lg:pb-32">
      <div className="shell">
        <Reveal>
          <div className="grain relative isolate flex min-h-[30rem] items-center justify-center overflow-hidden rounded-[30px] px-6 py-16 text-center sm:rounded-[34px] sm:px-10 lg:min-h-[32rem]">
            <Image
              src="/cta.jpg"
              alt="A modern home with a pool at golden hour"
              fill
              quality={85}
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-[linear-gradient(110deg,rgba(7,35,27,0.94)_0%,rgba(7,35,27,0.82)_45%,rgba(7,35,27,0.42)_100%)]"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 ring-1 ring-inset ring-white/10 sm:rounded-[34px]"
              aria-hidden="true"
            />

            <div className="relative max-w-2xl">
              <p className=" justify-center text-[#d8c9b4]">
                Your next chapter
              </p>
              <h2 className="mt-5  text-[clamp(2.9rem,6.2vw,5rem)] leading-[0.96] text-white">
                Ready to find your{" "}
                <span className="italic text-[#e8dcc7]">new home?</span>
              </h2>
              <p className="mx-auto mt-5 max-w-md text-[13.5px] leading-[1.8] text-white/65">
                Discover beautiful properties and find a place that feels like
                home — with someone thoughtful on your side at every step.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="#featured"
                  className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-7 text-[12.5px] font-semibold text-ink shadow-[0_16px_36px_-16px_rgba(0,0,0,0.6)] transition-all hover:bg-[#f3ede3] active:scale-[0.99] sm:w-auto"
                >
                  Explore properties
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={2}
                  />
                </Link>
                <a
                  href="#contact"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-7 text-[12.5px] font-semibold text-white backdrop-blur-md transition-colors hover:border-white/50 hover:bg-white/10 sm:w-auto"
                >
                  Speak to an advisor
                </a>
              </div>

              <p className="mt-6 inline-flex items-center justify-center gap-1.5 text-[10px] font-medium text-white/50">
                <ShieldCheck className="size-3.5" strokeWidth={1.8} />
                Verified homes · Secure booking · No hidden fees
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
