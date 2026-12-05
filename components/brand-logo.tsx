import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-[11px] bg-brand text-brand-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]",
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="size-[19px]"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4.5 10.6 12 4l7.5 6.6" />
        <path d="M6.8 9.3v9.2h10.4V9.3" />
        <path d="M10.2 18.5v-4.8h3.6v4.8" />
      </svg>
    </span>
  );
}

export function BrandLogo({
  variant = "dark",
  className,
  markClassName,
}: {
  variant?: "light" | "dark";
  className?: string;
  markClassName?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <BrandMark className={markClassName} />
      <span
        className={cn(
          "text-[21px] font-bold tracking-[-0.045em]",
          variant === "light" ? "text-white" : "text-ink",
        )}
      >
        Rentora
      </span>
    </span>
  );
}
