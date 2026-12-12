/**
 * One-off backfill: attach the real user id to the denormalized
 * `property.landlord` snapshot for listings created before profiles existed.
 *
 * Run with: bun run scripts/backfill-landlord-user-ids.ts
 */
import { config } from "dotenv";
import { sql } from "drizzle-orm";
import { db } from "../lib/db";

config({ path: ".env.local" });

async function main() {
  const updated = await db.execute(sql`
    update "property" as p
    set "landlord" = p."landlord" || jsonb_build_object('userId', u."id")
    from "user" as u
    where lower(p."landlord" ->> 'email') = lower(u."email")
      and (p."landlord" ->> 'userId') is null
    returning p."id"
  `);

  const rows = Array.isArray(updated) ? updated : updated.rows;
  console.log(`Backfilled ${rows?.length ?? 0} listing(s) with landlord.userId.`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
