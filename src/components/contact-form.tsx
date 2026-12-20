"use client";

import { useActionState } from "react";
import { submitContactForm, type ContactFormState } from "@/app/contact-us/actions";

const initialState: ContactFormState = { status: "idle" };

export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContactForm,
    initialState,
  );

  if (state.status === "success") {
    return (
      <div className="rounded-lg border border-success/30 bg-success/5 p-6 text-center">
        <h3 className="text-lg text-success">Message sent</h3>
        <p className="mt-2 text-sm text-muted">
          Thanks for reaching out — we&apos;ll get back to you within one
          business day.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className="field-label">
          Full name *
        </label>
        <input
          id="name"
          name="name"
          required
          autoComplete="name"
          className="field"
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="email" className="field-label">
          Email *
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="field"
          placeholder="you@company.com"
        />
      </div>

      <div>
        <label htmlFor="phone" className="field-label">
          Phone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          className="field"
          placeholder="+91 ..."
        />
      </div>

      <div>
        <label htmlFor="subject" className="field-label">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          className="field"
          placeholder="What's this about?"
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="message" className="field-label">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="field resize-y"
          placeholder="Tell us a little more…"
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
          {pending ? "Sending…" : "Send Message"}
        </button>
      </div>
    </form>
  );
}
