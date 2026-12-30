"use client";

import { useActionState } from "react";
import { submitContactForm, type ContactFormState } from "@/app/contact-us/actions";

const initialState: ContactFormState = { status: "idle" };

/**
 * The reference page renders a Contact Form 7 form inside the Essential
 * Addons widget. We keep the exact CF7 markup/classes (so the captured
 * CF7 + eael stylesheets style it identically) while submitting through
 * our server action. The form's state class drives CF7's response-output
 * visibility: `init` hides it, `sent` turns it green, `failed` red.
 */
export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContactForm,
    initialState,
  );

  const formClass =
    state.status === "success"
      ? "wpcf7-form sent"
      : state.status === "error"
        ? "wpcf7-form failed"
        : pending
          ? "wpcf7-form submitting"
          : "wpcf7-form init";

  return (
    <div
      className="wpcf7 no-js"
      id="wpcf7-f3060-p2254-o1"
      lang="en-US"
      dir="ltr"
      data-wpcf7-id="3060"
    >
      <div className="screen-reader-response">
        <p role="status" aria-live="polite" aria-atomic="true"></p>
        <ul></ul>
      </div>
      <form
        action={formAction}
        className={formClass}
        aria-label="Contact form"
        noValidate
        // remount only on success so the fields clear like CF7 does,
        // while an error keeps what the visitor typed
        key={state.status === "success" ? "sent" : "editing"}
      >
      <fieldset className="hidden-fields-container">
        <input type="hidden" name="_wpcf7" defaultValue="3060" />
        <input type="hidden" name="_wpcf7_version" defaultValue="6.1.6" />
        <input type="hidden" name="_wpcf7_locale" defaultValue="en_US" />
        <input
          type="hidden"
          name="_wpcf7_unit_tag"
          defaultValue="wpcf7-f3060-p2254-o1"
        />
        <input
          type="hidden"
          name="_wpcf7_container_post"
          defaultValue="2254"
        />
      </fieldset>

      <p>
        <label>
          Your name
          <br />
          <span className="wpcf7-form-control-wrap" data-name="your-name">
            <input
              size={40}
              maxLength={400}
              className="wpcf7-form-control wpcf7-text wpcf7-validates-as-required"
              autoComplete="name"
              aria-required="true"
              aria-invalid="false"
              defaultValue=""
              type="text"
              name="name"
              id="contact-your-name"
              required
            />
          </span>{" "}
        </label>
      </p>

      <p>
        <label>
          Your email
          <br />
          <span className="wpcf7-form-control-wrap" data-name="your-email">
            <input
              size={40}
              maxLength={400}
              className="wpcf7-form-control wpcf7-email wpcf7-validates-as-required wpcf7-text wpcf7-validates-as-email"
              autoComplete="email"
              aria-required="true"
              aria-invalid="false"
              defaultValue=""
              type="email"
              name="email"
              id="contact-your-email"
              required
            />
          </span>
        </label>
        <br />
        <label>
          Phone Number
          <br />
          <span className="wpcf7-form-control-wrap" data-name="tel-614">
            <input
              size={40}
              maxLength={15}
              className="wpcf7-form-control wpcf7-tel wpcf7-text"
              aria-invalid="false"
              defaultValue=""
              type="tel"
              name="phone"
              id="contact-tel"
            />
          </span>
        </label>
        <br />
        <label>
          How can we help you?
          <br />
          <span className="wpcf7-form-control-wrap" data-name="select-253">
            <select
              className="wpcf7-form-control wpcf7-select"
              aria-invalid="false"
              name="subject"
              id="contact-select"
              defaultValue="General Enquiry"
            >
              <option value="General Enquiry">General Enquiry</option>
              <option value="Staffing Service">Staffing Service</option>
              <option value="Jobseeker">Jobseeker</option>
            </select>
          </span>
        </label>
      </p>

      <p>
        <label>
          Your message (optional)
          <br />
          <span className="wpcf7-form-control-wrap" data-name="your-message">
            <textarea
              cols={40}
              rows={10}
              maxLength={2000}
              className="wpcf7-form-control wpcf7-textarea"
              aria-invalid="false"
              name="message"
              id="contact-your-message"
            />
          </span>
        </label>
      </p>

      <p>
        <input
          className="wpcf7-form-control wpcf7-submit has-spinner"
          type="submit"
          value={pending ? "Sending…" : "Send Message"}
          disabled={pending}
        />
        <span className="wpcf7-spinner" aria-hidden="true"></span>
      </p>

      <div
        className="wpcf7-response-output"
        aria-hidden={state.status === "idle" ? "true" : undefined}
        role={state.status === "error" ? "alert" : "status"}
      >
        {state.status === "error"
          ? state.error
          : state.status === "success"
            ? "Thank you for your message. It has been sent — we’ll get back to you within one business day."
            : ""}
      </div>
      </form>
    </div>
  );
}
