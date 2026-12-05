"use client";

import { createAuthClient } from "better-auth/react";
import { adminClient, emailOTPClient } from "better-auth/client/plugins";

/**
 * By default the client talks to `/api/auth` on the same origin. Next.js
 * rewrites that path to the Hono Worker (see next.config.ts), which keeps the
 * session cookie first-party in development and production.
 *
 * If you'd rather call the Worker directly (CORS + third-party cookies), set
 * NEXT_PUBLIC_AUTH_URL to the Worker URL.
 */
const explicitBaseUrl = process.env.NEXT_PUBLIC_AUTH_URL;

export const authClient = createAuthClient({
  ...(explicitBaseUrl ? { baseURL: explicitBaseUrl } : {}),
  plugins: [emailOTPClient(), adminClient()],
});



