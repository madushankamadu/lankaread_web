// Embeds every book and stores the vector in books.embedding.
// Run: node --env-file=.env.local scripts/index-books.mjs
import { neon } from "@neondatabase/serverless";
import { embedMany } from "ai";
import { google } from "@ai-sdk/google";

const sql = neon(process.env.DATABASE_URL);

// 1. Read the text we want to search over.
const books = await sql`SELECT id, title, author, description FROM books ORDER BY id`;

// 2. One API call turns every book's text into a 768-number vector.
const { embeddings } = await embedMany({
  model: google.embeddingModel("gemini-embedding-001"),
  values: books.map((b) => `${b.title} by ${b.author}. ${b.description}`),
  providerOptions: { google: { outputDimensionality: 768, taskType: "RETRIEVAL_DOCUMENT" } },
});

// 3. Save each vector next to its book. pgvector accepts the "[0.1,0.2,...]" text form.
for (const [i, book] of books.entries()) {
  await sql`UPDATE books SET embedding = ${JSON.stringify(embeddings[i])}::vector WHERE id = ${book.id}`;
  console.log(`✓ ${book.id} ${book.title} (${embeddings[i].length} dims)`);
}
