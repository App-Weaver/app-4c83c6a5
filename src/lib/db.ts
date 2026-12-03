import "server-only";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

let client: NeonQueryFunction<false, false> | undefined;

export function sql() {
  if (!client) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is not configured on the server.");
    client = neon(url);
  }
  return client;
}

export type SavedFabric = {
  fabric_slug: string;
  note: string;
  created_at: string;
  updated_at: string;
};

export async function listSavedFabrics(userId: string): Promise<SavedFabric[]> {
  const rows = await sql()`
    SELECT fabric_slug, note, created_at, updated_at
    FROM saved_fabrics
    WHERE user_id = ${userId}
    ORDER BY created_at DESC
  `;
  return rows as SavedFabric[];
}

export async function getSavedFabric(userId: string, slug: string): Promise<SavedFabric | null> {
  const rows = await sql()`
    SELECT fabric_slug, note, created_at, updated_at
    FROM saved_fabrics
    WHERE user_id = ${userId} AND fabric_slug = ${slug}
  `;
  return (rows[0] as SavedFabric | undefined) ?? null;
}

export async function saveFabric(userId: string, slug: string) {
  await sql()`
    INSERT INTO saved_fabrics (user_id, fabric_slug)
    VALUES (${userId}, ${slug})
    ON CONFLICT (user_id, fabric_slug) DO NOTHING
  `;
}

export async function removeFabric(userId: string, slug: string) {
  await sql()`
    DELETE FROM saved_fabrics WHERE user_id = ${userId} AND fabric_slug = ${slug}
  `;
}

export async function updateFabricNote(userId: string, slug: string, note: string) {
  await sql()`
    UPDATE saved_fabrics
    SET note = ${note}, updated_at = now()
    WHERE user_id = ${userId} AND fabric_slug = ${slug}
  `;
}
