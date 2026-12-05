import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { NewsletterForm } from "@/components/newsletter-form";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  XIcon,
} from "@/components/icons/social-icons";
import { footerLinks } from "@/lib/site-data";

const socials = [
  { label: "Instagram", href: "https://instagram.com", Icon: InstagramIcon },
  { label: "Facebook", href: "https://facebook.com", Icon: FacebookIcon },
  { label: "X", href: "https://x.com", Icon: XIcon },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: LinkedinIcon },
];

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="grain relative overflow-hidden bg-ink text-white"
    >
      <div
        className="pointer-events-none absolute right-0 top-0 size-[30rem] rounded-full bg-brand/15 blur-[130px]"
        aria-hidden="true"
      />
      <div className="shell relative pb-8 pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_0.6fr_0.6fr_1.15fr] lg:gap-10">
          <div>
            <Link href="/" aria-label="Rentora home">
              <BrandLogo variant="light" />
            </Link>
            <p className="mt-5 max-w-[19rem] text-[12.5px] leading-[1.8] text-white/50">
              A calmer way to find a rental. Carefully chosen homes, honest
              details, and people who care about the place you live.
            </p>

            <div className="mt-6 flex items-center gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-white/12 text-white/60 transition-all hover:border-white/30 hover:bg-white/10 hover:text-white"
                >
                  <Icon className="size-3.5" />
                </a>
              ))}
            </div>

            <p className="mt-7 flex items-center gap-2 text-[10.5px] text-white/35">
              <span className="size-1.5 rounded-full bg-[#7fb99c]" />
              Currently hosting in 24 cities across the US.
            </p>
          </div>

          <FooterColumn title="Explore" links={footerLinks.explore} />
          <FooterColumn title="Company" links={footerLinks.company} />

          <div>
            <h3 className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-white/35">
              Get in touch
            </h3>
            <ul className="mt-5 space-y-3.5 text-[11.5px] text-white/60">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 size-3.5 shrink-0 text-[#89b8a2]"
                  strokeWidth={1.7}
                />
                548 Market Street, Suite 22
                <br />
                San Francisco, CA 94104
              </li>
              <li>
                <a
                  href="tel:+14155550126"
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone
                    className="size-3.5 shrink-0 text-[#89b8a2]"
                    strokeWidth={1.7}
                  />
                  +1 (415) 555-0126
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@rentora.homes"
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail
                    className="size-3.5 shrink-0 text-[#89b8a2]"
                    strokeWidth={1.7}
                  />
                  hello@rentora.homes
                </a>
              </li>
            </ul>

            <div className="mt-7">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-white/35">
                  The Sunday list
                </h3>
                <span className="text-[9px] text-white/25">
                  One note, weekly
                </span>
              </div>
              <p className="mt-2 text-[10.5px] leading-relaxed text-white/40">
                New homes, neighbourhood notes, and the occasional good read.
              </p>
              <NewsletterForm />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 py-6 text-[10px] text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© Rentora Homes, Inc. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/" className="transition-colors hover:text-white/70">
              Privacy
            </Link>
            <Link href="/" className="transition-colors hover:text-white/70">
              Terms
            </Link>
            <Link href="/" className="transition-colors hover:text-white/70">
              Accessibility
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-1 transition-colors hover:text-white/70"
            >
              Back to top
              <ArrowUpRight className="size-2.5" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none whitespace-nowrap  text-[19vw] leading-none text-white/[0.025]"
      >
        Rentora
      </span>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-white/35">
        {title}
      </h3>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="group inline-flex items-center gap-1 text-[11.5px] text-white/60 transition-colors hover:text-white"
            >
              {link.label}
              <ArrowUpRight className="size-2.5 opacity-0 transition-all group-hover:opacity-60" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
