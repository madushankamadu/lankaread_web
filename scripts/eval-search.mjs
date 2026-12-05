// Retrieval eval: does vector search find the right books?
// Run: node --env-file=.env.local scripts/eval-search.mjs
// Keep the embedding model, dimensions and SQL in sync with lib/agent/catalog.ts + lib/books.ts.
import { neon } from "@neondatabase/serverless";
import { embedMany } from "ai";
import { google } from "@ai-sdk/google";

const K = 3; // we check the top 3 results

// Golden set: a query, optional price filter, and the ids a good search MUST return.
const GOLDEN = [
  { query: "a story about village life", expected: ["b2"] },
  { query: "books by wichramasinghe", expected: ["b1", "b2", "b4"] },
  { query: "adventure for kids on an island", expected: ["b1"] },
  { query: "something about war and identity", expected: ["b3"] },
  { query: "a memoir about family", expected: ["b5"] },
  { query: "spiritual search for inner peace", expected: ["b4"] },
  { query: "ondatje", expected: ["b3", "b5"] },
  { query: "murder mystery investigation", expected: ["b3"] },
  { query: "wickramasinghe", maxPrice: 1500, expected: ["b1", "b4"] },
];

const sql = neon(process.env.DATABASE_URL);

// 1. Embed ALL queries in one API call (saves Gemini quota).
const { embeddings } = await embedMany({
  model: google.embeddingModel("gemini-embedding-001"),
  values: GOLDEN.map((g) => g.query),
  providerOptions: { google: { outputDimensionality: 768, taskType: "RETRIEVAL_QUERY" } },
});

// 2. Run the same SQL the app runs, and score each query.
let total = 0;
for (let i = 0; i < GOLDEN.length; i++) {
  const g = GOLDEN[i];
  const rows = await sql`
    SELECT id, title, round((embedding <=> ${JSON.stringify(embeddings[i])}::vector)::numeric, 3) AS distance
    FROM books
    WHERE embedding IS NOT NULL
      AND (${g.maxPrice ?? null}::numeric IS NULL OR price <= ${g.maxPrice ?? null})
    ORDER BY distance
    LIMIT ${K}`;

  const got = rows.map((r) => r.id);
  const hits = g.expected.filter((id) => got.includes(id)).length;
  const recall = hits / g.expected.length; // recall@K for this query
  total += recall;

  const mark = recall === 1 ? "PASS" : recall > 0 ? "PART" : "FAIL";
  const price = g.maxPrice ? ` (≤ ${g.maxPrice})` : "";
  console.log(`\n${mark}  "${g.query}"${price}  recall@${K} = ${recall.toFixed(2)}`);
  for (const r of rows) {
    const tag = g.expected.includes(r.id) ? "✓" : " ";
    console.log(`   ${tag} ${r.id} ${r.title.padEnd(24)} distance ${r.distance}`);
  }
}

console.log(`\nAverage recall@${K}: ${(total / GOLDEN.length).toFixed(2)}  (${GOLDEN.length} queries)`);
