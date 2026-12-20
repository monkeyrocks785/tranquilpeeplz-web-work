import { config } from "dotenv";
config({ path: ".env" });
import { Pool } from "pg";

/** Removes rows created by `npm run smoke`. */
async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL missing");
  const pool = new Pool({
    connectionString: url,
    ssl: url.includes("sslmode=require") ? { rejectUnauthorized: false } : undefined,
  });

  const jobs = await pool.query(
    `DELETE FROM jobs WHERE title LIKE 'Smoke Test%' RETURNING title`,
  );
  const apps = await pool.query(
    `DELETE FROM applications WHERE name = 'Smoke Candidate' RETURNING id`,
  );
  const msgs = await pool.query(
    `DELETE FROM contact_messages WHERE name = 'Smoke Test' RETURNING id`,
  );
  const companies = await pool.query(
    `DELETE FROM companies WHERE name = 'Smoke Test Co' RETURNING id`,
  );
  const posts = await pool.query(
    `DELETE FROM blog_posts WHERE title LIKE 'Smoke Test%' RETURNING id`,
  );

  console.log(
    `removed: ${jobs.rowCount} job(s), ${apps.rowCount} application(s), ` +
      `${msgs.rowCount} message(s), ${companies.rowCount} company(ies), ` +
      `${posts.rowCount} post(s)`,
  );

  const left = await pool.query(
    `SELECT (SELECT count(*)::int FROM jobs) AS jobs,
            (SELECT count(*)::int FROM applications) AS apps,
            (SELECT count(*)::int FROM contact_messages) AS msgs`,
  );
  console.log("remaining:", JSON.stringify(left.rows[0]));

  await pool.end();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
