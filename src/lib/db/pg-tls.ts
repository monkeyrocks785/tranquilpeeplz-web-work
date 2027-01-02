/**
 * Hand `pg` a connection string it won't complain about.
 *
 * pg-connection-string emits `SECURITY WARNING: The SSL modes 'prefer',
 * 'require', and 'verify-ca' are treated as aliases for 'verify-full'…`
 * (via process.emitWarning) whenever a URL carries one of those modes. In
 * dev, Next surfaces that as a console error attributed to whatever page
 * first queries the database — so it looked like a /job-search bug, but it
 * fires for any pool built from the Aiven/Neon DATABASE_URL.
 *
 * In this pg version `sslmode=require` parses to the exact same `ssl: {}`
 * config as `verify-full` (verified against the parser: pg's
 * ConnectionParameters Object.assign lets the parsed value win over any
 * explicit `ssl` anyway), and the warning itself says: "If you want the
 * current behavior, explicitly use 'sslmode=verify-full'". Rewriting the
 * deprecated alias therefore keeps the connection byte-identical while
 * silencing the warning. Only `require` is rewritten — it's the mode our
 * URLs use, and mapping it to verify-full only ever makes verification
 * stricter if pg v9's libpq semantics arrive.
 *
 * URLs without an sslmode (e.g. a local Postgres) are returned untouched —
 * their plain, no-TLS behavior is unchanged.
 */
export function pgConnectionString(connectionString: string): string {
  return connectionString.replace(/sslmode=require\b/g, "sslmode=verify-full");
}
