"use client";

import { useActionState } from "react";
import { updateNoteAction } from "@/app/actions/closet";

export default function NoteForm({ slug, note }: { slug: string; note: string }) {
  const [state, formAction, pending] = useActionState(updateNoteAction, {});
  return (
    <form action={formAction} className="space-y-2">
      <input type="hidden" name="slug" value={slug} />
      <label className="block text-xs font-semibold uppercase tracking-wide text-stone-500" htmlFor={`note-${slug}`}>
        My notes
      </label>
      <textarea
        id={`note-${slug}`}
        name="note"
        defaultValue={note}
        maxLength={1000}
        rows={3}
        placeholder="e.g. Navy wool sweater – hand wash only, dry flat"
        className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20"
      />
      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-stone-900 px-3 py-1.5 text-sm font-semibold text-white hover:bg-stone-700 disabled:opacity-60"
        >
          {pending ? "Saving…" : "Save note"}
        </button>
        {state.saved && !pending ? <span className="text-sm text-teal-700">Saved</span> : null}
        {state.error ? <span className="text-sm text-red-700">{state.error}</span> : null}
      </div>
    </form>
  );
}
