"use client";

import { useState } from "react";

/**
 * The reference's WordPress comment form, reproduced verbatim for visual
 * parity. There is no comment storage behind it yet, so submitting is
 * intercepted — the button stays inert instead of posting to a dead URL.
 */
export function CommentForm({ slug, postId }: { slug: string; postId: string }) {
  const [sent, setSent] = useState(false);

  return (
    <div id="comments" className="comments-area comment-form-position-below ">
      <div id="respond" className="comment-respond">
        <h3 id="reply-title" className="comment-reply-title">
          Leave a Comment{" "}
          <small>
            <a
              rel="nofollow"
              id="cancel-comment-reply-link"
              href={`/blog/${slug}/#respond`}
              style={{ display: "none" }}
            >
              Cancel Reply
            </a>
          </small>
        </h3>

        <form
          action="#"
          method="post"
          id="ast-commentform"
          className="comment-form"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <p className="comment-notes">
            <span id="email-notes">Your email address will not be published.</span>{" "}
            <span className="required-field-message">
              Required fields are marked <span className="required">*</span>
            </span>
          </p>

          <div className="ast-row comment-textarea">
            <fieldset className="comment-form-comment">
              <legend className="comment-form-legend"></legend>
              <div className="comment-form-textarea ast-grid-common-col">
                <label htmlFor="comment" className="screen-reader-text">
                  Type here..
                </label>
                <textarea
                  id="comment"
                  name="comment"
                  placeholder="Type here.."
                  cols={45}
                  rows={8}
                  aria-required="true"
                />
              </div>
            </fieldset>
          </div>

          <div className="ast-comment-formwrap ast-row">
            <p className="comment-form-author ast-grid-common-col ast-width-lg-33 ast-width-md-4 ast-float">
              <label htmlFor="author" className="screen-reader-text">
                Name*
              </label>
              <input
                id="author"
                name="author"
                type="text"
                defaultValue=""
                placeholder="Name*"
                size={30}
                aria-required="true"
                autoComplete="name"
              />
            </p>

            <p className="comment-form-email ast-grid-common-col ast-width-lg-33 ast-width-md-4 ast-float">
              <label htmlFor="email" className="screen-reader-text">
                Email*
              </label>
              <input
                id="email"
                name="email"
                type="text"
                defaultValue=""
                placeholder="Email*"
                size={30}
                aria-required="true"
                autoComplete="email"
              />
            </p>

            <p className="comment-form-url ast-grid-common-col ast-width-lg-33 ast-width-md-4 ast-float">
              <label htmlFor="url" className="screen-reader-text">
                Website
              </label>
              <input
                id="url"
                name="url"
                type="text"
                defaultValue=""
                placeholder="Website"
                size={30}
                autoComplete="url"
              />
            </p>
          </div>

          <p className="comment-form-cookies-consent">
            <input
              id="wp-comment-cookies-consent"
              name="wp-comment-cookies-consent"
              type="checkbox"
              value="yes"
            />{" "}
            <label htmlFor="wp-comment-cookies-consent">
              Save my name, email, and website in this browser for the next time
              I comment.
            </label>
          </p>

          <p className="form-submit">
            <input
              name="submit"
              type="submit"
              id="submit"
              className="submit"
              value="Post Comment"
            />{" "}
            <input type="hidden" name="comment_post_ID" value={postId} id="comment_post_ID" />
            <input type="hidden" name="comment_parent" id="comment_parent" value="0" />
          </p>

          {sent ? (
            <p className="comment-notes" role="status">
              Comments are not enabled on this site yet.
            </p>
          ) : null}
        </form>
      </div>
    </div>
  );
}
