"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="mt-3 flex items-center gap-2.5 rounded-[12px] border border-white/15 bg-white/[0.06] px-3.5 py-3 text-[11.5px] text-white/75"
      >
        <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-white/15 text-white">
          <Check className="size-3" strokeWidth={2.5} />
        </span>
        You&apos;re on the list. Look out for us on Sunday.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3" noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] p-1 transition-colors focus-within:border-white/35">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder="Your email address"
          className="h-9 min-w-0 flex-1 bg-transparent px-3.5 text-[11.5px] text-white outline-none placeholder:text-white/35"
          aria-invalid={status === "error"}
        />
        <button
          type="submit"
          aria-label="Subscribe to the newsletter"
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-all hover:bg-[#f3ede3] active:scale-95"
        >
          <ArrowRight className="size-4" strokeWidth={2} />
        </button>
      </div>
      {status === "error" && (
        <p role="alert" className="mt-2 px-2 text-[10px] text-[#e8b4a6]">
          Please enter a valid email address.
        </p>
      )}
    </form>
  );
}
