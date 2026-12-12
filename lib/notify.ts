import { eq } from "drizzle-orm";
import { Resend } from "resend";
import { adminEmails } from "./auth";
import { db } from "./db";
import * as schema from "./db/schema";
import type { notification as notificationTable, RentalRequestStatus } from "./db/app-schema";
import type { PropertyRow } from "./property-payload";

type NotificationInsert = typeof notificationTable.$inferInsert;

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function sendEmail({
  to,
  subject,
  heading,
  intro,
  ctaLabel,
  ctaUrl,
  footer = "You're receiving this because you have a Rentora account. Open your Rentora dashboard to see your listings.",
}: {
  to: string;
  subject: string;
  heading: string;
  intro: string;
  ctaLabel?: string;
  ctaUrl?: string;
  footer?: string;
}) {
  if (!process.env.RESEND_API_KEY) {
    console.warn(
      "RESEND_API_KEY is missing — skipping notification email to",
      to,
    );
    return;
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const from = process.env.EMAIL_FROM ?? "Rentora <onboarding@resend.dev>";

  const cta = ctaLabel && ctaUrl
    ? `<tr><td align="center" style="padding-bottom:24px;"><a href="${escapeHtml(ctaUrl)}" style="display:inline-block;padding:12px 24px;border-radius:999px;background:#0b4234;color:#ffffff;text-decoration:none;font-size:13px;font-weight:700;">${escapeHtml(ctaLabel)}</a></td></tr>`
    : "";

  const html = `<!doctype html>
<html>
  <body style="margin:0;padding:0;background:#f4f6f2;font-family:Manrope,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#18211c;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f2;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:440px;background:#ffffff;border:1px solid #e4e9e1;border-radius:20px;padding:40px 32px;">
            <tr><td style="padding-bottom:8px;"><div style="font-size:22px;font-weight:800;letter-spacing:-0.02em;color:#0b4234;">Rentora</div></td></tr>
            <tr><td style="padding-bottom:24px;"><div style="font-size:24px;font-weight:700;letter-spacing:-0.02em;color:#18211c;">${escapeHtml(heading)}</div></td></tr>
            <tr><td style="padding-bottom:24px;"><p style="margin:0;font-size:14px;line-height:1.6;color:#6b756e;">${escapeHtml(intro)}</p></td></tr>
            ${cta}
            <tr><td><p style="margin:0;font-size:12px;line-height:1.6;color:#8a938c;">${escapeHtml(footer)}</p></td></tr>
          </table>
          <p style="margin:20px 0 0;font-size:11px;color:#8a938c;">Rentora · Curated rental homes</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = `${heading}\n\n${intro}${ctaLabel && ctaUrl ? `\n\n${ctaLabel}: ${ctaUrl}` : ""}`;

  const { error } = await resend.emails.send({ from, to, subject, html, text });
  if (error) {
    console.error("Could not send notification email:", error.message);
  }
}

async function findUserIdByEmail(email: string) {
  const [user] = await db
    .select({ id: schema.user.id, role: schema.user.role })
    .from(schema.user)
    .where(eq(schema.user.email, email.toLowerCase()))
    .limit(1);
  return user ?? null;
}

export async function createNotification(input: {
  email: string;
  type: NotificationInsert["type"];
  title: string;
  message: string;
  propertyId?: string | null;
  propertyTitle: string;
  userId?: string | null;
}) {
  const email = input.email.trim().toLowerCase();
  if (!email) return null;

  const userId = input.userId ?? (await findUserIdByEmail(email))?.id ?? null;

  const [row] = await db
    .insert(schema.notification)
    .values({
      id: crypto.randomUUID(),
      userId,
      email,
      type: input.type,
      title: input.title,
      message: input.message,
      propertyId: input.propertyId ?? null,
      propertyTitle: input.propertyTitle,
    })
    .returning();

  return row ?? null;
}

function appUrl(path: string) {
  const base = (
    process.env.NEXT_PUBLIC_APP_URL ??
    process.env.BETTER_AUTH_URL ??
    ""
  ).replace(/\/$/, "");
  return base ? `${base}${path}` : path;
}

async function notifyLandlord(
  property: PropertyRow,
  kind: "property_approved" | "property_removed",
) {
  const email = property.landlord.email?.trim().toLowerCase();
  if (!email) return;

  const approved = kind === "property_approved";
  const title = approved
    ? "Your home was accepted"
    : "Your home was removed";
  const message = approved
    ? `"${property.title}" passed review and is now live on Rentora for renters to see.`
    : `"${property.title}" was reviewed and removed by the Rentora team, so it is no longer listed. You can view details in your landlord dashboard.`;

  try {
    await createNotification({
      email,
      type: kind,
      title,
      message,
      propertyId: approved ? property.id : null,
      propertyTitle: property.title,
    });

    await sendEmail({
      to: email,
      subject: approved
        ? `"${property.title}" is now live on Rentora`
        : `"${property.title}" was removed from Rentora`,
      heading: title,
      intro: message,
      ctaLabel: approved ? "View your listing" : "Open landlord dashboard",
      ctaUrl: appUrl(approved ? `/properties/${property.id}` : "/landlord"),
    });
  } catch (error) {
    console.error("Could not notify landlord:", error);
  }
}

export async function notifyPropertyApproved(property: PropertyRow) {
  await notifyLandlord(property, "property_approved");
}

export async function notifyPropertyRemoved(property: PropertyRow) {
  const email = property.landlord.email?.trim().toLowerCase();
  if (!email) return;

  // Only notify when the listing belongs to a real Rentora landlord account
  // (landlord submissions are always pending when removed, admin-created
  // seed listings use placeholder emails with no account behind them).
  const owner = await findUserIdByEmail(email);
  if (!owner && property.status !== "pending") return;

  await notifyLandlord(property, "property_removed");
}

export async function notifyLandlordNewRequest(input: {
  property: Pick<PropertyRow, "id" | "title" | "landlord">;
  requesterName: string;
  requesterEmail: string;
  moveInDate: string;
}) {
  const email = input.property.landlord.email?.trim().toLowerCase();
  if (!email) return;

  // Only real landlord accounts receive request alerts. Seed listings use
  // placeholder addresses with no account behind them.
  const userId =
    input.property.landlord.userId ??
    (await findUserIdByEmail(email))?.id ??
    null;
  if (!userId) return;

  const message = `${input.requesterName} (${input.requesterEmail}) requested "${input.property.title}" with a move-in date of ${input.moveInDate}.`;

  try {
    await createNotification({
      email,
      userId,
      type: "request_received",
      title: "New rental request",
      message,
      propertyId: input.property.id,
      propertyTitle: input.property.title,
    });

    await sendEmail({
      to: email,
      subject: `New request for "${input.property.title}"`,
      heading: "New rental request",
      intro: message,
      ctaLabel: "Review the request",
      ctaUrl: appUrl("/landlord"),
    });
  } catch (error) {
    console.error("Could not notify landlord of a new request:", error);
  }
}

export async function notifyRequesterStatusChanged(input: {
  request: {
    userId?: string | null;
    email: string;
    propertyId: string;
    propertyTitle: string;
  };
  status: RentalRequestStatus;
  landlordName?: string;
}) {
  const email = input.request.email.trim().toLowerCase();
  if (!email) return;

  const landlord = input.landlordName?.trim() || "The landlord";
  const title = input.request.propertyTitle;
  const copy: Record<
    RentalRequestStatus,
    { title: string; message: string }
  > = {
    pending: {
      title: "Your request is pending again",
      message: `${landlord} moved your rental request for "${title}" back to pending.`,
    },
    contacted: {
      title: "The landlord contacted you",
      message: `${landlord} marked your request for "${title}" as contacted. They should reach out soon.`,
    },
    approved: {
      title: "Your rental request was approved",
      message: `${landlord} approved your request for "${title}". They should follow up to arrange the next steps.`,
    },
    closed: {
      title: "Your rental request was closed",
      message: `${landlord} closed your request for "${title}". You can keep browsing other homes on Rentora.`,
    },
  };
  const update = copy[input.status];

  try {
    await createNotification({
      email,
      userId: input.request.userId ?? null,
      type: "request_status",
      title: update.title,
      message: update.message,
      propertyId: input.request.propertyId,
      propertyTitle: title,
    });

    await sendEmail({
      to: email,
      subject: `Update on your request for "${title}"`,
      heading: update.title,
      intro: update.message,
      ctaLabel: "View the home",
      ctaUrl: appUrl(`/properties/${input.request.propertyId}`),
      footer: "You're receiving this because you requested this home on Rentora.",
    });
  } catch (error) {
    console.error("Could not notify requester of a status change:", error);
  }
}

export async function notifyAdminsNewSubmission(property: PropertyRow) {
  const message = `"${property.title}" was submitted by ${property.landlord.name} (${property.landlord.email}) and is waiting for review.`;
  const recipients = new Set<string>(adminEmails());

  try {
    const admins = await db
      .select({ email: schema.user.email })
      .from(schema.user)
      .where(eq(schema.user.role, "admin"));
    admins.forEach((admin) => recipients.add(admin.email.toLowerCase()));

    if (recipients.size === 0) return;

    for (const email of recipients) {
      await createNotification({
        email,
        type: "property_submitted",
        title: "New home waiting for review",
        message,
        propertyId: property.id,
        propertyTitle: property.title,
      });
    }

    for (const email of recipients) {
      await sendEmail({
        to: email,
        subject: `New listing to review: ${property.title}`,
        heading: "New home waiting for review",
        intro: message,
        ctaLabel: "Review submissions",
        ctaUrl: appUrl("/admin"),
      });
    }
  } catch (error) {
    console.error("Could not notify admins:", error);
  }
}
