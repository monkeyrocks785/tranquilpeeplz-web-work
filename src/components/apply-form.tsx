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

  const isSuccess = state.status === "success";
  const formClass = isSuccess
    ? "wpcf7-form sent"
    : state.status === "error"
      ? "wpcf7-form failed"
      : pending
        ? "wpcf7-form submitting"
        : "wpcf7-form init";
  const formKey = isSuccess ? "sent" : "editing";

  if (isSuccess) {
    return (
      <div className="wpcf7-response-output wpcf7-form sent" role="status">
        Application received &mdash; your application for <strong>{jobTitle}</strong>
        is with our team. We&apos;ll be in touch if there&apos;s a fit.
      </div>
    );
  }

  return (
    <form
      action={formAction}
      className={formClass}
      noValidate
      key={formKey}
    >
      <input type="hidden" name="jobId" value={jobId} />

      <div className="job-fields">
        <input
          type="text"
          name="name"
          placeholder="Full name *"
          required
          autoComplete="name"
        />
        <input
          type="email"
          name="email"
          placeholder="Email *"
          required
          autoComplete="email"
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone *"
          required
          autoComplete="tel"
        />
        <input
          type="url"
          name="resumeUrl"
          placeholder="Resume link (Google Drive, Dropbox, portfolio)"
        />
      </div>

      <div className="job-fields-full">
        <textarea
          name="note"
          placeholder="Note — anything you'd like us to know?"
          rows={3}
        />
      </div>

      {state.status === "error" && (
        <div
          className="wpcf7-response-output wpcf7-form failed"
          role="alert"
        >
          {state.error}
        </div>
      )}

      <div className="job-buttons">
        <button type="submit" className="search-btn" disabled={pending}>
          {pending ? "Submitting…" : "Apply Now"}
        </button>
      </div>
    </form>
  );
}