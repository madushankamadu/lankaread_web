// Creates tables and seeds data. Run: node --env-file=.env.local scripts/db-setup.mjs
import { readFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);
for (const file of ["db/schema.sql", "db/seed.sql"]) {
  const statements = readFileSync(file, "utf8")
    .split(/;\s*\n/)
    .map((s) => s.replace(/^\s*--.*$/gm, "").trim())
    .filter(Boolean);
  for (const stmt of statements) await sql.query(stmt);
  console.log(`✓ ${file}: ${statements.length} statements`);
}
const [{ books }] = await sql`SELECT count(*)::int AS books FROM books`;
const [{ reviews }] = await sql`SELECT count(*)::int AS reviews FROM reviews`;
console.log(`✓ DB has ${books} books, ${reviews} reviews`);
