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

export function PostJobForm() {
  const [state, formAction, pending] = useActionState(
    submitJob,
    initialState,
  );

  if (state.status === "success") {
    return (
      <div className="rounded-lg border border-success/30 bg-success/5 p-6 text-center">
        <h3 className="text-lg text-success">Submission received</h3>
        <p className="mt-2 text-sm text-muted">
          Thanks — our team will review your posting and publish it to the job
          board, usually within one business day. We&apos;ll email you when
          it&apos;s live.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="grid gap-5 sm:grid-cols-2">
      {/* Role */}
      <div className="sm:col-span-2">
        <label htmlFor="job-title" className="field-label">
          Job title *
        </label>
        <input
          id="job-title"
          name="title"
          required
          className="field"
          placeholder="e.g. Senior Frontend Engineer"
        />
      </div>

      <div>
        <label htmlFor="job-company" className="field-label">
          Company name *
        </label>
        <input
          id="job-company"
          name="companyName"
          required
          className="field"
          placeholder="Your organisation"
        />
      </div>

      <div>
        <label htmlFor="job-industry" className="field-label">
          Industry *
        </label>
        <select id="job-industry" name="industry" required className="field" defaultValue="">
          <option value="" disabled>
            Select industry
          </option>
          {INDUSTRIES.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="job-location" className="field-label">
          Location *
        </label>
        <input
          id="job-location"
          name="location"
          required
          className="field"
          placeholder="e.g. Bangalore"
        />
      </div>

      <div>
        <label htmlFor="job-mode" className="field-label">
          Work mode
        </label>
        <select id="job-mode" name="workMode" className="field" defaultValue="onsite">
          <option value="onsite">On-site</option>
          <option value="hybrid">Hybrid</option>
          <option value="remote">Remote</option>
        </select>
      </div>

      <div>
        <label htmlFor="job-type" className="field-label">
          Employment type
        </label>
        <select id="job-type" name="employmentType" className="field" defaultValue="full-time">
          <option value="full-time">Full-time</option>
          <option value="part-time">Part-time</option>
          <option value="contract">Contract</option>
          <option value="internship">Internship</option>
        </select>
      </div>

      <div>
        <label htmlFor="job-openings" className="field-label">
          Openings
        </label>
        <input
          id="job-openings"
          name="openings"
          type="number"
          min={1}
          defaultValue={1}
          className="field"
        />
      </div>

      {/* Experience */}
      <div>
        <label htmlFor="job-exp-min" className="field-label">
          Experience (min years)
        </label>
        <input
          id="job-exp-min"
          name="experienceMin"
          type="number"
          min={0}
          defaultValue={0}
          className="field"
        />
      </div>
      <div>
        <label htmlFor="job-exp-max" className="field-label">
          Experience (max years)
        </label>
        <input
          id="job-exp-max"
          name="experienceMax"
          type="number"
          min={0}
          defaultValue={0}
          className="field"
        />
      </div>

      {/* Salary (lakhs p.a.) */}
      <div>
        <label htmlFor="job-salary-min" className="field-label">
          Salary min (₹ lakhs p.a.)
        </label>
        <input
          id="job-salary-min"
          name="salaryMin"
          type="number"
          min={0}
          className="field"
          placeholder="e.g. 8"
        />
      </div>
      <div>
        <label htmlFor="job-salary-max" className="field-label">
          Salary max (₹ lakhs p.a.)
        </label>
        <input
          id="job-salary-max"
          name="salaryMax"
          type="number"
          min={0}
          className="field"
          placeholder="e.g. 14"
        />
      </div>

      {/* Summary + description */}
      <div className="sm:col-span-2">
        <label htmlFor="job-summary" className="field-label">
          Short summary *{" "}
          <span className="font-normal text-muted">(shown in search results)</span>
        </label>
        <textarea
          id="job-summary"
          name="summary"
          required
          rows={3}
          className="field resize-y"
          placeholder="One or two sentences about the role and the team."
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="job-description" className="field-label">
          Full description
        </label>
        <textarea
          id="job-description"
          name="description"
          rows={6}
          className="field resize-y"
          placeholder="About the role, the team, what a great first 90 days looks like…"
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="job-responsibilities" className="field-label">
          Responsibilities{" "}
          <span className="font-normal text-muted">(one per line)</span>
        </label>
        <textarea
          id="job-responsibilities"
          name="responsibilities"
          rows={4}
          className="field resize-y"
          placeholder={"Own the roadmap for…\nPartner with design on…"}
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="job-requirements" className="field-label">
          Requirements{" "}
          <span className="font-normal text-muted">(one per line)</span>
        </label>
        <textarea
          id="job-requirements"
          name="requirements"
          rows={4}
          className="field resize-y"
          placeholder={"5+ years building web applications…\nStrong TypeScript…"}
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="job-skills" className="field-label">
          Skills{" "}
          <span className="font-normal text-muted">(comma separated)</span>
        </label>
        <input
          id="job-skills"
          name="skills"
          className="field"
          placeholder="React, TypeScript, Next.js"
        />
      </div>

      {/* Contact */}
      <div className="sm:col-span-2 border-t border-border pt-5">
        <p className="text-sm font-semibold text-heading">Contact details</p>
      </div>

      <div>
        <label htmlFor="job-contact-name" className="field-label">
          Your name *
        </label>
        <input
          id="job-contact-name"
          name="contactName"
          required
          autoComplete="name"
          className="field"
          placeholder="Point of contact"
        />
      </div>

      <div>
        <label htmlFor="job-contact-email" className="field-label">
          Email *
        </label>
        <input
          id="job-contact-email"
          name="contactEmail"
          type="email"
          required
          autoComplete="email"
          className="field"
          placeholder="you@company.com"
        />
      </div>

      <div>
        <label htmlFor="job-contact-phone" className="field-label">
          Phone
        </label>
        <input
          id="job-contact-phone"
          name="contactPhone"
          type="tel"
          autoComplete="tel"
          className="field"
          placeholder="+91 ..."
        />
      </div>

      {state.status === "error" ? (
        <p
          role="alert"
          className="sm:col-span-2 rounded border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger"
        >
          {state.error}
        </p>
      ) : null}

      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? "Submitting…" : "Submit for Review"}
        </button>
        <p className="mt-3 text-xs text-muted">
          By submitting you confirm the details are accurate and agree to our{" "}
          <a href="/privacy-policy" className="text-primary underline">
            privacy policy
          </a>
          .
        </p>
      </div>
    </form>
  );
}
