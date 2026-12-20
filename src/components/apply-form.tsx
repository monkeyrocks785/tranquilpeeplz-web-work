"use client";

import { useActionState } from "react";
import { submitApplication, type ApplyState } from "@/app/jobs/actions";

const initialState: ApplyState = { status: "idle" };

export function ApplyForm({
  jobId,
  jobTitle,
}: {
  jobId: string;
  jobTitle: string;
}) {
  const [state, formAction, pending] = useActionState(
    submitApplication,
    initialState,
  );

  if (state.status === "success") {
    return (
      <div className="rounded-lg border border-success/30 bg-success/5 p-5 text-center">
        <h3 className="text-base text-success">Application received</h3>
        <p className="mt-2 text-sm text-muted">
          Thanks — your application for <strong>{jobTitle}</strong> is with our
          team. We&apos;ll be in touch if there&apos;s a fit.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="grid gap-4">
      <input type="hidden" name="jobId" value={jobId} />

      <div>
        <label htmlFor="app-name" className="field-label">
          Full name *
        </label>
        <input
          id="app-name"
          name="name"
          required
          autoComplete="name"
          className="field"
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="app-email" className="field-label">
          Email *
        </label>
        <input
          id="app-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="field"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label htmlFor="app-phone" className="field-label">
          Phone *
        </label>
        <input
          id="app-phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          className="field"
          placeholder="+91 ..."
        />
      </div>

      <div>
        <label htmlFor="app-resume" className="field-label">
          Resume link
        </label>
        <input
          id="app-resume"
          name="resumeUrl"
          type="url"
          className="field"
          placeholder="https://drive.google.com/..."
        />
        <p className="mt-1.5 text-xs text-muted">
          Link to Google Drive, Dropbox or your portfolio.
        </p>
      </div>

      <div>
        <label htmlFor="app-note" className="field-label">
          Note
        </label>
        <textarea
          id="app-note"
          name="note"
          rows={3}
          className="field resize-y"
          placeholder="Anything you'd like us to know?"
        />
      </div>

      {state.status === "error" ? (
        <p
          role="alert"
          className="rounded border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger"
        >
          {state.error}
        </p>
      ) : null}

      <button type="submit" className="btn btn-primary" disabled={pending}>
        {pending ? "Submitting…" : "Apply Now"}
      </button>
    </form>
  );
}
