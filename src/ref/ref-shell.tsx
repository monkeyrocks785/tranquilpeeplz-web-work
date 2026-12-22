import type { ReactNode } from "react";
import { RefScripts } from "./ref-scripts";
import chrome from "./chrome.json";

/**
 * A reference port page, produced by `reference/build-ref.mjs`.
 *
 * - raw pages:      { head, body, tail } — body is one contiguous string
 *                   (skip-link + #page + masthead + content + footer + pageClose)
 * - functional:     { head, skip, header, footer, tail, wrap } — React renders
 *                   the page content between the captured header and footer
 */
export type RefPage = {
  head: string;
  body?: string;
  skip?: string;
  header?: string;
  footer?: string;
  tail: string;
  wrap?: boolean;
};

function Raw({ html }: { html?: string }) {
  if (!html) return null;
  // The reference HTML ships inline scripts (marquee badge injection, lazy-load
  // fixes, etc.) that mutate the DOM at parse time, before React hydrates.
  // Those mutations are intentional — the live DOM is the source of truth — so
  // suppress the innerHTML comparison instead of letting React warn on it.
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html }} />;
}

/**
 * Renders the reference site's document chrome around page content:
 * captured stylesheets/inline CSS, header, content, footer, tail widgets
 * (mobile menu bar, scroll-to-top) and the interaction scripts.
 */
export function RefShell({ page, children }: { page: RefPage; children?: ReactNode }) {
  if (page.body !== undefined) {
    return (
      <>
        <Raw html={page.head} />
        <Raw html={page.body} />
        <Raw html={page.tail} />
        <RefScripts />
      </>
    );
  }

  return (
    <>
      <Raw html={page.head} />
      <Raw html={page.skip} />
      {page.wrap ? (
        <div id="page" className="hfeed site">
          <Raw html={page.header} />
          {children}
          <Raw html={page.footer} />
        </div>
      ) : (
        <>
          <Raw html={page.header} />
          {children}
          <Raw html={page.footer} />
        </>
      )}
      <Raw html={page.tail} />
      <RefScripts />
    </>
  );
}

/** Reference chrome for routes without a capture (admin, jobs, post-a-job). */
export function RefChrome({ children }: { children?: ReactNode }) {
  return <RefShell page={chrome}>{children}</RefShell>;
}
