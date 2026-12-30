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

  const isSaved = state.status === "saved";

  if (isSaved) {
    return (
      <div className="wpcf7-response-output wpcf7-form sent" role="status">
        Post saved
        <div className="mt-4" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px" }}>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              window.location.reload();
            }}
            className="reset-btn"
            style={{ height: "auto", padding: "10px 20px" }}
          >
            Write another
          </button>
        </div>
      </div>
    );
  }

  if (!open) {
    return (
      <button type="button" className="search-btn" onClick={() => setOpen(true)} style={{ width: "auto" }}>
        + New post
      </button>
    );
  }

  return (
    <form action={formAction} className="job-card" style={{ padding: "30px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <h2 className="text-xl" style={{ margin: 0 }}>New post</h2>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="text-sm text-gray-600 hover:text-[#1b254b]"
        >
          Cancel
        </button>
      </div>

      <div className="job-fields" style={{ gridTemplateColumns: "1fr 220px", gap: "20px" }}>
        <div>
          <label className="field-label" style={{ display: "block", marginBottom: "8px", fontSize: "14px", fontWeight: 500, color: "#1b254b" }}>
            Title *
          </label>
          <input
            id="p-title"
            name="title"
            required
            style={{
              width: "100%",
              height: "56px",
              border: "1px solid #ddd",
              borderRadius: "12px",
              padding: "0 18px",
              fontSize: "16px",
              background: "#fff",
              boxSizing: "border-box",
            }}
            placeholder="What's this post about?"
          />
        </div>
        <div>
          <label className="field-label" style={{ display: "block", marginBottom: "8px", fontSize: "14px", fontWeight: 500, color: "#1b254b" }}>
            Category
          </label>
          <input
            id="p-category"
            name="category"
            style={{
              width: "100%",
              height: "56px",
              border: "1px solid #ddd",
              borderRadius: "12px",
              padding: "0 18px",
              fontSize: "16px",
              background: "#fff",
              boxSizing: "border-box",
            }}
            placeholder="Insights"
          />
        </div>
      </div>

      <div className="job-fields-full">
        <label className="field-label" style={{ display: "block", marginBottom: "8px", fontSize: "14px", fontWeight: 500, color: "#1b254b" }}>
          Excerpt <span className="font-normal text-gray-600" style={{ fontWeight: 400 }}>(shown in listings)</span>
        </label>
        <textarea
          id="p-excerpt"
          name="excerpt"
          rows={2}
          style={{
            width: "100%",
            minHeight: "120px",
            border: "1px solid #ddd",
            borderRadius: "12px",
            padding: "12px 18px",
            fontSize: "16px",
            background: "#fff",
            boxSizing: "border-box",
            resize: "vertical",
            fontFamily: "inherit",
          }}
          placeholder="One or two sentences summarising the post."
        />
      </div>

      <div className="job-fields-full">
        <label className="field-label" style={{ display: "block", marginBottom: "8px", fontSize: "14px", fontWeight: 500, color: "#1b254b" }}>
          Body * <span className="font-normal text-gray-600" style={{ fontWeight: 400 }}>(separate paragraphs with a blank line)</span>
        </label>
        <textarea
          id="p-body"
          name="body"
          required
          rows={14}
          style={{
            width: "100%",
            minHeight: "280px",
            border: "1px solid #ddd",
            borderRadius: "12px",
            padding: "12px 18px",
            fontSize: "14px",
            background: "#fff",
            boxSizing: "border-box",
            resize: "vertical",
            fontFamily: "monospace",
          }}
          placeholder={"First paragraph.\n\nSecond paragraph."}
        />
      </div>

      <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", color: "#334155", cursor: "pointer", marginTop: "12px" }}>
        <input type="checkbox" name="published" style={{ width: "18px", height: "18px", accentColor: "#ff6b35" }} />
        Publish immediately (untick to save as draft)
      </label>

      {state.status === "error" && (
        <div className="wpcf7-response-output wpcf7-form failed" role="alert" style={{ marginTop: "16px" }}>
          {state.error}
        </div>
      )}

      <div className="job-buttons" style={{ marginTop: "24px" }}>
        <button type="submit" className="search-btn" disabled={pending} style={{ width: "auto" }}>
          {pending ? "Saving…" : "Save Post"}
        </button>
      </div>
    </form>
  );
}