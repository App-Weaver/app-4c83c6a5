"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth/session";
import { removeFabric, saveFabric, updateFabricNote } from "@/lib/db";
import { getFabric } from "@/lib/fabrics";

function slugFrom(formData: FormData) {
  const slug = String(formData.get("slug") ?? "");
  if (!getFabric(slug)) throw new Error("Unknown fabric");
  return slug;
}

export async function saveFabricAction(formData: FormData) {
  const slug = slugFrom(formData);
  const user = await requireUser(`/fabrics/${slug}`);
  await saveFabric(user.id, slug);
  revalidatePath(`/fabrics/${slug}`);
  revalidatePath("/closet");
}

export async function removeFabricAction(formData: FormData) {
  const slug = slugFrom(formData);
  const user = await requireUser(`/fabrics/${slug}`);
  await removeFabric(user.id, slug);
  revalidatePath(`/fabrics/${slug}`);
  revalidatePath("/closet");
}

export type NoteState = { saved?: boolean; error?: string };

export async function updateNoteAction(_prev: NoteState, formData: FormData): Promise<NoteState> {
  const slug = slugFrom(formData);
  const user = await requireUser("/closet");
  const note = String(formData.get("note") ?? "").slice(0, 1000);
  try {
    await updateFabricNote(user.id, slug, note);
  } catch {
    return { error: "Could not save your note." };
  }
  revalidatePath("/closet");
  return { saved: true };
}
