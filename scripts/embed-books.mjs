// Creates an embedding for every book and saves it in books.embedding.
// Run: node --env-file=.env.local scripts/embed-books.mjs
// Re-run whenever a book's title, author or description changes.
import { neon } from "@neondatabase/serverless";
import { embedMany } from "ai";
import { google } from "@ai-sdk/google";

const sql = neon(process.env.DATABASE_URL);

// 1. Read the text we want to make searchable.
const books = await sql`SELECT id, title, author, description FROM books ORDER BY id`;
const texts = books.map((b) => `${b.title} by ${b.author}. ${b.description}`);

// 2. Turn every text into a 768-number vector in ONE API call.
const { embeddings } = await embedMany({
  model: google.embeddingModel("gemini-embedding-001"),
  values: texts,
  providerOptions: {
    google: { outputDimensionality: 768, taskType: "RETRIEVAL_DOCUMENT" },
  },
});

// 3. Save each vector next to its book. pgvector reads the text form "[0.1,0.2,...]".
for (let i = 0; i < books.length; i++) {
  await sql`UPDATE books SET embedding = ${JSON.stringify(embeddings[i])}::vector WHERE id = ${books[i].id}`;
  console.log(`✓ ${books[i].id} ${books[i].title} (${embeddings[i].length} dims)`);
}

const [{ missing }] = await sql`SELECT count(*)::int AS missing FROM books WHERE embedding IS NULL`;
console.log(missing === 0 ? "✓ All books have embeddings" : `✗ ${missing} books still missing embeddings`);
