import type { Metadata } from "next";
import { RefChrome } from "@/ref/ref-shell";
import { PageHero } from "@/components/ui";
import { PostJobForm } from "@/components/post-job-form";

export const metadata: Metadata = {
  title: "Post a Job",
  description:
    "Post your job opening on Tranquil Peeplz. Submissions are reviewed by our team before going live on the board.",
};

const PERKS = [
  ["Reviewed, not automated", "A recruiter reads every submission before it goes live — so the board stays trustworthy for candidates."],
  ["Reach that fits", "Your role is matched against our active candidate database and shared with relevant shortlists."],
  ["Free to post", "Publishing an opening on our board costs nothing. Hiring support is available if you want it."],
];

export default function PostAJobPage() {
  return (
    <RefChrome>
      <PageHero
        title="Post a Job"
        description="Share your opening with candidates who are actively looking. Our team reviews every submission before it goes live."
      />

      <section className="section-pad">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="card p-7 sm:p-9">
            <h2 className="text-2xl">Tell us about the role</h2>
            <p className="mt-2 text-sm text-muted">
              Fields marked * are required. We usually review submissions within
              one business day.
            </p>
            <div className="mt-7">
              <PostJobForm />
            </div>
          </div>

          <aside className="space-y-5">
            {PERKS.map(([title, body]) => (
              <div key={title} className="rounded-lg border border-border bg-surface-soft p-6">
                <span className="mb-3 block h-2.5 w-2.5 rounded-full bg-primary" />
                <h3 className="text-base">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
              </div>
            ))}

            <div className="card p-6">
              <h3 className="text-base">Prefer to talk?</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Call us on{" "}
                <a href="tel:+918049793366" className="font-medium text-primary">
                  +91 80 4979 3366
                </a>{" "}
                or email{" "}
                <a
                  href="mailto:contact@tranquilpeeplz.com"
                  className="font-medium text-primary"
                >
                  contact@tranquilpeeplz.com
                </a>
                .
              </p>
            </div>
          </aside>
        </div>
      </section>
    </RefChrome>
  );
}
