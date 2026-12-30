"use client";

import { useActionState } from "react";
import { submitJob, type PostJobState } from "@/app/post-a-job/actions";

const initialState: PostJobState = { status: "idle" };

const INDUSTRIES = [
  "IT",
  "Healthcare",
  "Finance",
  "Manufacturing",
  "E-commerce",
  "Education",
  "Hospitality",
  "Advertising",
  "Other",
];

const EMPLOYMENT_TYPES = [
  { value: "full-time", label: "Full-time" },
  { value: "part-time", label: "Part-time" },
  { value: "contract", label: "Contract" },
  { value: "internship", label: "Internship" },
];

const WORK_MODES = [
  { value: "onsite", label: "On-site" },
  { value: "hybrid", label: "Hybrid" },
  { value: "remote", label: "Remote" },
];

export function PostJobForm() {
  const [state, formAction, pending] = useActionState(
    submitJob,
    initialState,
  );

  const isSuccess = state.status === "success";
  const formKey = isSuccess ? "sent" : "editing";

  if (isSuccess) {
    return (
      <div className="wpcf7-response-output wpcf7-form sent" role="status">
        Submission received &mdash; our team will review your posting and publish it
        to the job board, usually within one business day. We&apos;ll email you when
        it&apos;s live.
      </div>
    );
  }

  return (
    <form action={formAction} noValidate key={formKey}>
      {state.status === "error" && (
        <div
          className="wpcf7-response-output wpcf7-form failed"
          role="alert"
        >
          {state.error}
        </div>
      )}

      <div className="job-fields">
        <input
          type="text"
          name="title"
          placeholder="Job title *"
          required
          autoComplete="off"
        />
        <input
          type="text"
          name="companyName"
          placeholder="Company name *"
          required
          autoComplete="organization"
        />
        <select name="industry" required>
          <option value="" disabled>
            Industry *
          </option>
          {INDUSTRIES.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
        <input
          type="text"
          name="location"
          placeholder="Location *"
          required
          autoComplete="address-level2"
        />
        <select name="workMode">
          <option value="onsite">Work mode</option>
          {WORK_MODES.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
        <select name="employmentType">
          <option value="full-time">Employment type</option>
          {EMPLOYMENT_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        <input
          type="number"
          name="openings"
          placeholder="Openings"
          min={1}
          defaultValue={1}
        />
        <input
          type="number"
          name="experienceMin"
          placeholder="Experience min (years)"
          min={0}
          defaultValue={0}
        />
        <input
          type="number"
          name="experienceMax"
          placeholder="Experience max (years)"
          min={0}
          defaultValue={0}
        />
        <input
          type="number"
          name="salaryMin"
          placeholder="Salary min (₹ lakhs p.a.)"
          min={0}
        />
        <input
          type="number"
          name="salaryMax"
          placeholder="Salary max (₹ lakhs p.a.)"
          min={0}
        />
      </div>

      <div className="job-fields-full">
        <textarea
          name="summary"
          placeholder="Short summary * (shown in search results)"
          required
          rows={3}
        />
        <textarea
          name="description"
          placeholder="Full description — about the role, the team, what a great first 90 days looks like…"
          rows={6}
        />
        <textarea
          name="responsibilities"
          placeholder="Responsibilities (one per line)"
          rows={4}
        />
        <textarea
          name="requirements"
          placeholder="Requirements (one per line)"
          rows={4}
        />
        <input
          type="text"
          name="skills"
          placeholder="Skills (comma separated)"
        />
      </div>

      <fieldset className="contact-fields">
        <legend>Contact details</legend>
        <div className="job-fields contact-fields-grid">
          <input
            type="text"
            name="contactName"
            placeholder="Your name *"
            required
            autoComplete="name"
          />
          <input
            type="email"
            name="contactEmail"
            placeholder="Email *"
            required
            autoComplete="email"
          />
          <input
            type="tel"
            name="contactPhone"
            placeholder="Phone"
            autoComplete="tel"
          />
        </div>
      </fieldset>

      <div className="job-buttons">
        <button type="submit" className="search-btn" disabled={pending}>
          {pending ? "Submitting…" : "Submit for Review"}
        </button>
        <a href="/post-a-job" className="reset-btn">
          Reset
        </a>
      </div>

      <p className="form-footer">
        By submitting you confirm the details are accurate and agree to our{" "}
        <a href="/privacy-policy" className="text-[#ff6b35] no-underline">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}