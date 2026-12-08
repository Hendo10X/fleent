import { sql } from "drizzle-orm"
import { db } from "@/db"

let ready: Promise<void> | null = null

/**
 * There are no migrations yet, so the app brings the database up to date
 * itself. Every statement is safe to repeat, and they run once per process.
 */
export function ensureSchema(): Promise<void> {
  ready ??= patch().catch((error) => {
    ready = null
    throw error
  })
  return ready
}

async function patch() {
  await db.batch([
    db.execute(
      sql`CREATE TABLE IF NOT EXISTS courses (
        id text PRIMARY KEY,
        user_id text NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
        name text NOT NULL,
        created_at timestamp NOT NULL DEFAULT now()
      )`
    ),
    db.execute(
      sql`CREATE TABLE IF NOT EXISTS study_settings (
        user_id text PRIMARY KEY REFERENCES "user"(id) ON DELETE CASCADE,
        daily_minutes integer NOT NULL
      )`
    ),
    db.execute(
      sql`ALTER TABLE tasks
        ADD COLUMN IF NOT EXISTS sort_order integer DEFAULT 0 NOT NULL,
        ADD COLUMN IF NOT EXISTS parent_id text,
        ADD COLUMN IF NOT EXISTS course_id text,
        ADD COLUMN IF NOT EXISTS due_on text,
        ADD COLUMN IF NOT EXISTS source_quote text,
        ADD COLUMN IF NOT EXISTS prep jsonb,
        ADD COLUMN IF NOT EXISTS draft text`
    ),
    db.execute(
      sql`CREATE INDEX IF NOT EXISTS tasks_user_status_sort_idx ON tasks (user_id, status, sort_order)`
    ),
    db.execute(
      sql`CREATE INDEX IF NOT EXISTS tasks_user_parent_idx ON tasks (user_id, parent_id)`
    ),
    db.execute(
      sql`CREATE INDEX IF NOT EXISTS courses_user_idx ON courses (user_id)`
    ),
  ])
}
