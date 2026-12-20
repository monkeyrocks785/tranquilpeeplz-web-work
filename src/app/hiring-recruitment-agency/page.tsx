import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHeading, CtaBand, FramedImage } from "@/components/ui";

export const metadata: Metadata = {
  title: "Hiring Recruitment Agency",
  description:
    "Beyond filling vacancies — we find talent that aligns with your culture, vision and goals. Permanent and leadership hiring done right.",
};

const APPROACH = [
  {
    title: "Understand before we search",
    body: "A hiring manager conversation, not a job-description handoff. We learn the team, the work and the unwritten expectations.",
  },
  {
    title: "Go where the talent is",
    body: "Direct sourcing, referrals and market mapping — not just inbound applications. Passive candidates don't respond to job ads.",
  },
  {
    title: "Assess for fit, not just skills",
    body: "Structured interviews against your criteria, so every profile you see has already cleared the same bar.",
  },
  {
    title: "Close without drop-offs",
    body: "We manage expectations on both sides through notice periods and counter-offers — the stage where most hires die.",
  },
];

const ROLES = [
  "Technology & Engineering",
  "Product & Design",
  "Sales & Marketing",
  "Finance & Accounts",
  "Human Resources",
  "Operations & Supply Chain",
  "Healthcare & Life Sciences",
  "Leadership & Executive",
];

export default function HiringPage() {
  return (
    <>
      <PageHero
        title="Hiring Recruitment Agency"
        description="We go beyond filling vacancies to find talent that aligns with your culture, vision and goals — because every hire should add value."
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/post-a-job" className="btn btn-primary">
            Post a Job
          </Link>
          <Link href="/contact-us" className="btn btn-outline">
            Discuss a Role
          </Link>
        </div>
      </PageHero>

      <section className="section-pad">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2">
          <FramedImage
            src="https://images.pexels.com/photos/8439094/pexels-photo-8439094.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200"
            alt="Candidate meeting with a recruiter"
            width={900}
            height={700}
          />
          <div>
            <span className="eyebrow mb-3">Our Approach</span>
            <h2 className="text-3xl tracking-tight sm:text-4xl">
              Human insight, amplified by technology
            </h2>
            <p className="lead mt-4">
              Our intelligent search tools narrow the field; our recruiters make
              the judgement call. The result is a shortlist you can decide on —
              with people who want the job for the right reasons.
            </p>
            <Link href="/contact-us" className="btn btn-dark mt-7">
              Start a Search
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface-soft">
        <div className="container-site">
          <SectionHeading
            eyebrow="How We Hire"
            title="Four moves, from brief to joining"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH.map((a, i) => (
              <div key={a.title} className="border-t-2 border-primary pt-5">
                <span className="font-display text-3xl text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-lg">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow="Roles We Fill"
            title="Across functions, at every level"
            description="From first hires to leadership appointments — if the role matters, we treat the search that way."
          />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {ROLES.map((r) => (
              <span
                key={r}
                className="rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-body"
              >
                {r}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Hiring? Let's Talk Before the Ad Goes Live"
        description="A ten-minute conversation about the role saves weeks of mismatched shortlists later."
        primary={{ href: "/contact-us", label: "Contact Us" }}
        secondary={{ href: "/post-a-job", label: "Post a Job" }}
      />
    </>
  );
}
