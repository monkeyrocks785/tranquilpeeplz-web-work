"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { INDUSTRIES, JOB_TYPES, LOCATIONS } from "@/lib/filters";

type Filters = {
  keyword: string;
  location: string;
  category: string;
  jobType: string;
};

type Props = {
  /** Filter values computed from the URL by the server on each render. */
  initial: Filters;
  hasActiveFilters: boolean;
  /** Active-filter chips (server-rendered) shown in the actions row. */
  children?: ReactNode;
};

const DEBOUNCE_MS = 300;
/** Safety valve: never leave the results dimmed if a navigation stalls. */
const PENDING_TIMEOUT_MS = 4000;

/**
 * Job-search filter bar: keyword text input + location/industry/type dropdowns.
 * There is no Search button — every change is pushed to the URL (debounced)
 * and the server-rendered results update automatically.
 */
export function SearchControls({ initial, hasActiveFilters, children }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [f, setF] = useState<Filters>(initial);
  // The URL state we last pushed (or last received from the server). Used to
  // detect local edits worth pushing and to swallow redundant server echoes.
  const pushed = useRef<Filters>(initial);
  // True between pushing a filter change and receiving the server's render
  // of it — drives the html[data-filtering] dim on the results.
  const [pending, setPending] = useState(false);
  const pendingRef = useRef(false);
  const pendingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const setPendingState = (value: boolean) => {
    pendingRef.current = value;
    setPending(value);
    if (pendingTimer.current) {
      clearTimeout(pendingTimer.current);
      pendingTimer.current = null;
    }
    if (value) {
      pendingTimer.current = setTimeout(() => {
        pendingRef.current = false;
        setPending(false);
      }, PENDING_TIMEOUT_MS);
    }
  };

  // Reflect the in-flight state on <html> so the results section can dim.
  useEffect(() => {
    if (pending) {
      document.documentElement.dataset.filtering = "1";
    } else {
      delete document.documentElement.dataset.filtering;
    }
    return () => {
      delete document.documentElement.dataset.filtering;
    };
  }, [pending]);

  // Adopt server values we didn't push ourselves (back/forward navigation,
  // chip removal links, a fresh load with different query params).
  useEffect(() => {
    const keys = Object.keys(initial) as (keyof Filters)[];
    const changed = keys.filter((k) => initial[k] !== pushed.current[k]);
    if (changed.length === 0) {
      // The server has rendered what we last pushed — filtering caught up.
      if (pendingRef.current) setPendingState(false);
      return;
    }
    pushed.current = { ...pushed.current, ...initial };
    setF((prev) => {
      const next = { ...prev };
      for (const k of changed) next[k] = initial[k];
      return next;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initial]);

  // Push local edits to the URL — debounced so typing doesn't spam the server.
  // Any filter change resets pagination (no `page` param).
  useEffect(() => {
    const keys = Object.keys(f) as (keyof Filters)[];
    const dirty = keys.some((k) => f[k] !== pushed.current[k]);
    if (!dirty) return;
    const t = setTimeout(() => {
      pushed.current = { ...f };
      const qs = new URLSearchParams();
      if (f.keyword.trim()) qs.set("keyword", f.keyword.trim());
      if (f.location) qs.set("location", f.location);
      if (f.category) qs.set("category", f.category);
      if (f.jobType) qs.set("job_type", f.jobType);
      const query = qs.toString();
      setPendingState(true);
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    }, DEBOUNCE_MS);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [f, pathname, router]);

  const set = <K extends keyof Filters>(key: K, value: Filters[K]) =>
    setF((prev) => ({ ...prev, [key]: value }));

  return (
    <form
      method="GET"
      action="/job-search"
      className="job-search-form-modern"
      noValidate
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="search-form-row">
        <div className="search-field-group">
          <label htmlFor="keyword" className="field-label">
            Keyword
          </label>
          <div className="input-with-icon">
            <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="text"
              id="keyword"
              name="keyword"
              placeholder="Job title or keyword"
              value={f.keyword}
              onChange={(e) => set("keyword", e.target.value)}
              className="search-input"
              autoComplete="off"
            />
          </div>
        </div>

        <div className="search-field-group">
          <label htmlFor="location" className="field-label">
            Location
          </label>
          <div className="select-wrapper">
            <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <select
              id="location"
              name="location"
              value={f.location}
              onChange={(e) => set("location", e.target.value)}
              className="search-select with-icon"
            >
              <option value="">All Locations</option>
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
            <svg className="select-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
        </div>

        <div className="search-field-group">
          <label htmlFor="category" className="field-label">
            Industry
          </label>
          <div className="select-wrapper">
            <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
              <path d="M8 21h8M12 17v4" />
            </svg>
            <select
              id="category"
              name="category"
              value={f.category}
              onChange={(e) => set("category", e.target.value)}
              className="search-select with-icon"
            >
              <option value="">All Industries</option>
              {INDUSTRIES.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>
            <svg className="select-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
        </div>

        <div className="search-field-group">
          <label htmlFor="job_type" className="field-label">
            Type
          </label>
          <div className="select-wrapper">
            <select
              id="job_type"
              name="job_type"
              value={f.jobType}
              onChange={(e) => set("jobType", e.target.value)}
              className="search-select"
            >
              <option value="">All Types</option>
              {JOB_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <svg className="select-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="search-form-actions">
          {children}
          <a href="/job-search" className="reset-btn-modern">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-icon">
              <path d="M3 3h18v18H3z" />
              <path d="M17 3a2.85 2.83 0 1 1 4 4" />
            </svg>
            Clear Filters
          </a>
        </div>
      )}
    </form>
  );
}
