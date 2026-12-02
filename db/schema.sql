-- LankaReads schema. Run once in the Neon SQL Editor.
CREATE TABLE IF NOT EXISTS books (
  id          text PRIMARY KEY,
  title       text NOT NULL,
  author      text NOT NULL,
  price       integer NOT NULL CHECK (price > 0),
  cover_url   text NOT NULL,
  description text NOT NULL
);

CREATE TABLE IF NOT EXISTS reviews (
  id         text PRIMARY KEY,
  book_id    text NOT NULL REFERENCES books(id) ON DELETE CASCADE,
  name       text NOT NULL,
  rating     integer NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment    text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS reviews_book_id_idx ON reviews(book_id);

-- RAG: semantic search over books (768-dim Gemini embeddings)
CREATE EXTENSION IF NOT EXISTS vector;
ALTER TABLE books ADD COLUMN IF NOT EXISTS embedding vector(768);
-- RAG: semantic search over books (768-dim Gemini embeddings)
CREATE EXTENSION IF NOT EXISTS vector;
ALTER TABLE books ADD COLUMN IF NOT EXISTS embedding vector(768);
