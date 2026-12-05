import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function InstagramIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M14.5 8.5V7.2c0-.9.4-1.4 1.4-1.4h1.4V3.2h-2.1c-2.4 0-3.6 1.5-3.6 3.8v1.5H9.2v2.8h2.4v8.5h3.2v-8.5h2.4l.4-2.8h-3.1Z" />
    </svg>
  );
}

export function XIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M17.53 3h3.02l-6.6 7.54L21.75 21h-6.08l-4.77-6.23L5.44 21H2.42l7.06-8.07L2.1 3h6.23l4.31 5.7L17.53 3Zm-1.06 16.2h1.67L7.56 4.72H5.77L16.47 19.2Z" />
    </svg>
  );
}

export function LinkedinIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M6.94 8.75H3.9V21h3.04V8.75ZM5.42 3a1.78 1.78 0 1 0 0 3.56 1.78 1.78 0 0 0 0-3.56ZM20.1 13.9c0-3.28-1.75-4.8-4.09-4.8-1.89 0-2.74 1.04-3.21 1.77V8.75H9.76V21h3.04v-6.15c0-1.62.66-2.58 2.07-2.58 1.32 0 1.9.93 1.9 2.58V21h3.04v-7.1h.29Z" />
    </svg>
  );
}
