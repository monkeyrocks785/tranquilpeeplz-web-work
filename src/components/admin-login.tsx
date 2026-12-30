"use client";

import { useActionState } from "react";
import { login, type LoginState } from "@/app/admin/actions";

const initialState: LoginState = { status: "idle" };

export function AdminLogin() {
  const [state, formAction, pending] = useActionState(login, initialState);

  const formClass =
    state.status === "error"
      ? "wpcf7-form failed"
      : pending
        ? "wpcf7-form submitting"
        : "wpcf7-form init";

  return (
    <form
      action={formAction}
      className={formClass}
      noValidate
    >
      {state.status === "error" && (
        <div
          className="wpcf7-response-output wpcf7-form failed"
          role="alert"
        >
          {state.error}
        </div>
      )}

      <div className="job-fields" style={{ gridTemplateColumns: "1fr" }}>
        <input
          type="password"
          name="passcode"
          placeholder="Passcode *"
          required
          autoComplete="current-password"
        />
      </div>

      <div className="job-buttons" style={{ gridTemplateColumns: "1fr" }}>
        <button type="submit" className="search-btn" disabled={pending} style={{ width: "100%" }}>
          {pending ? "Signing in…" : "Sign In"}
        </button>
      </div>
    </form>
  );
}