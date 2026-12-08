"use client";

import { createAuthClient } from "better-auth/react";
import { adminClient, emailOTPClient } from "better-auth/client/plugins";

/**
 * By default the client talks to `/api/auth` on the same origin. That route
 * is served directly by the Next.js API handler in app/api/auth/[...path],
 * which keeps the session cookie first-party in development and production.
 */
const explicitBaseUrl = process.env.NEXT_PUBLIC_AUTH_URL;

export const authClient = createAuthClient({
  ...(explicitBaseUrl ? { baseURL: explicitBaseUrl } : {}),
  plugins: [emailOTPClient(), adminClient()],
});



