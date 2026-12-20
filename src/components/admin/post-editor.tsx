"use client";

import { useActionState, useState } from "react";
import { savePost, type PostEditorState } from "@/app/admin/actions";

const initialState: PostEditorState = { status: "idle" };

export function PostEditor() {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(
    savePost,
    initialState,
  );

  if (state.status === "saved") {
    return (
      <div className="rounded-lg border border-success/30 bg-success/5 p-6 text-center">
        <h2 className="text-lg text-success">Post saved</h2>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              window.location.reload();
            }}
            className="btn btn-outline !py-2.5"
          >
            Write another
          </button>
        </div>
      </div>
    );
  }

  if (!open) {
    return (
      <button type="button" className="btn btn-primary" onClick={() => setOpen(true)}>
        + New post
      </button>
    );
  }

  return (
    <form action={formAction} className="card grid gap-5 p-7">
      <div className="flex items-center justify-between">
        <h2 className="text-xl">New post</h2>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="text-sm text-muted hover:text-heading"
        >
          Cancel
        </button>
      </div>

      <div className="grid gap-5 sm:grid-cols-[1fr_220px]">
        <div>
          <label htmlFor="p-title" className="field-label">
            Title *
          </label>
          <input
            id="p-title"
            name="title"
            required
            className="field"
            placeholder="What's this post about?"
          />
        </div>
        <div>
          <label htmlFor="p-category" className="field-label">
            Category
          </label>
          <input
            id="p-category"
            name="category"
            className="field"
            placeholder="Insights"
          />
        </div>
      </div>

      <div>
        <label htmlFor="p-excerpt" className="field-label">
          Excerpt{" "}
          <span className="font-normal text-muted">(shown in listings)</span>
        </label>
        <textarea
          id="p-excerpt"
          name="excerpt"
          rows={2}
          className="field resize-y"
          placeholder="One or two sentences summarising the post."
        />
      </div>

      <div>
        <label htmlFor="p-body" className="field-label">
          Body *{" "}
          <span className="font-normal text-muted">
            (separate paragraphs with a blank line)
          </span>
        </label>
        <textarea
          id="p-body"
          name="body"
          required
          rows={14}
          className="field resize-y font-mono text-sm"
          placeholder={"First paragraph.\n\nSecond paragraph."}
        />
      </div>

      <label className="flex items-center gap-2 text-sm text-body">
        <input type="checkbox" name="published" className="h-4 w-4 accent-[var(--color-primary)]" />
        Publish immediately (untick to save as draft)
      </label>

      {state.status === "error" ? (
        <p
          role="alert"
          className="rounded border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger"
        >
          {state.error}
        </p>
      ) : null}

      <div>
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? "Saving…" : "Save Post"}
        </button>
      </div>
    </form>
  );
}
