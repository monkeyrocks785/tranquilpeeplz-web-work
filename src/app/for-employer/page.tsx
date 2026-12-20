import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHeading, CtaBand, FramedImage } from "@/components/ui";

export const metadata: Metadata = {
  title: "For Employers",
  description:
    "Hiring and staffing solutions for employers — permanent, contract and volume hiring delivered with pace and precision.",
};

const SERVICES = [
  {
    title: "Permanent Hiring",
    body: "End-to-end search for roles that matter — from individual contributors to leadership. Shortlists you can actually decide on.",
    points: ["Role briefing & market mapping", "Screened shortlists in days", "Offer & onboarding support"],
  },
  {
    title: "Contract & Temp Staffing",
    body: "Scale teams up or down without the overhead. We handle sourcing, compliance and payroll so you stay focused on delivery.",
    points: ["Compliant contractor onboarding", "Rapid ramp-up", "Replacement guarantee"],
  },
  {
    title: "Volume & Bulk Hiring",
    body: "Campus drives, backfill programs and multi-location rollouts run as one pipeline with consistent screening standards.",
    points: ["Dedicated hiring pods", "Shared scorecards", "Weekly progress reporting"],
  },
];

const PROCESS = [
  { title: "Share the brief", body: "We capture the role, the team, the culture and the non-negotiables — not just a job description." },
  { title: "Market mapping", body: "We identify where the right people actually work, and approach them with a credible story." },
  { title: "Screened shortlist", body: "Every candidate is assessed against your criteria before you see a profile." },
  { title: "Interview & offer", body: "We coordinate scheduling, gather feedback and close the offer without the drop-offs." },
];

export default function ForEmployerPage() {
  return (
    <>
      <PageHero
        title="Hire the Right Talent, Faster"
        description="Tranquil Peeplz is the hiring partner for organisations that need quality candidates without the hiring delays."
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/post-a-job" className="btn btn-primary">
            Post a Job
          </Link>
          <Link href="/contact-us" className="btn btn-outline">
            Talk to Our Team
          </Link>
        </div>
      </PageHero>

      {/* Services */}
      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow="For Employers"
            title="Three ways we move your team forward"
            description="Whatever the shape of the requirement, the standard of the shortlist stays the same."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {SERVICES.map((s, i) => (
              <div key={s.title} className="card card-hover flex flex-col p-7">
                <span className="font-display text-4xl text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-xl">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">
                  {s.body}
                </p>
                <ul className="list-check mt-5 flex-1 text-sm">
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <Link
                  href="/contact-us"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary"
                >
                  Explore service <span aria-hidden>→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-pad bg-surface-soft">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="eyebrow mb-3">How It Works</span>
            <h2 className="text-3xl tracking-tight sm:text-4xl">
              From brief to day one, in four moves
            </h2>
            <ol className="mt-8 space-y-6">
              {PROCESS.map((p, i) => (
                <li key={p.title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-base">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {p.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <FramedImage
            src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200"
            alt="Interview in progress"
            width={900}
            height={700}
          />
        </div>
      </section>

      {/* Why us */}
      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow="Why Employers Choose Us"
            title="A specialist partner, not a CV pipeline"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Speed with purpose", "First shortlist within days, not weeks — without lowering the bar."],
              ["Culture-fit screening", "We assess how people work, not only what they've done."],
              ["Transparent pricing", "Clear commercials agreed up front. No surprises at invoice."],
              ["Replacement guarantee", "If a hire doesn't work out in the guarantee window, we re-run it free."],
            ].map(([title, body]) => (
              <div key={title} className="card p-6">
                <span className="mb-3 block h-2.5 w-2.5 rounded-full bg-primary" />
                <h3 className="text-lg">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to Build Your Team?"
        description="Tell us who you're looking for — we'll come back with a market view and a plan, not a sales pitch."
        primary={{ href: "/post-a-job", label: "Post a Job" }}
        secondary={{ href: "/contact-us", label: "Contact Us" }}
      />
    </>
  );
}
