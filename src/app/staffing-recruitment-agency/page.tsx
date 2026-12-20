import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHeading, CtaBand, FramedImage } from "@/components/ui";

export const metadata: Metadata = {
  title: "Staffing Recruitment Agency",
  description:
    "Flexible staffing solutions — temporary, contract-based and permanent workforce requirements fulfilled quickly and compliantly.",
};

const SOLUTIONS = [
  {
    title: "Temporary Staffing",
    body: "Short-term cover for leave, peaks and projects — sourced, screened and onboarded without the administrative drag.",
    points: ["Rapid deployment", "Compliant contracts", "Fully managed payroll"],
  },
  {
    title: "Contract Staffing",
    body: "Project-based specialists engaged for exactly as long as the work lasts, with clear terms on both sides.",
    points: ["Specialist skill sets", "Flexible tenure", "Single point of contact"],
  },
  {
    title: "Permanent Staffing",
    body: "When the role is here to stay, we run a focused search for people who'll grow with the organisation.",
    points: ["Culture-aligned search", "Screened shortlists", "Offer & joining support"],
  },
  {
    title: "RPO & Embedded Teams",
    body: "Dedicated recruiters working as an extension of your talent team, on your systems and your timelines.",
    points: ["Dedicated hiring pod", "Weekly reporting", "Scales up or down"],
  },
];

const WHY = [
  ["Speed", "Our database and sourcing network mean shortlists in days, not weeks."],
  ["Compliance", "Statutory deductions, contracts and labour-law requirements handled end to end."],
  ["Coverage", "Pan-India reach with a strong base across Bangalore and South India."],
  ["Quality", "Structured screening and skill assessments before any profile reaches you."],
];

export default function StaffingPage() {
  return (
    <>
      <PageHero
        title="Staffing Recruitment Agency"
        description="Flexible staffing that scales with your demand — temporary, contract and permanent workforce solutions delivered with speed and precision."
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/contact-us" className="btn btn-primary">
            Request Staffing
          </Link>
          <Link href="/job-search" className="btn btn-outline">
            Explore Jobs
          </Link>
        </div>
      </PageHero>

      <section className="section-pad">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="eyebrow mb-3">Flexible Workforce</span>
            <h2 className="text-3xl tracking-tight sm:text-4xl">
              Scale your team up or down, without the overhead
            </h2>
            <p className="lead mt-4">
              Demand changes. Headcount shouldn&apos;t have to. We supply skilled
              professionals across roles and industries — so your projects keep
              momentum while we handle sourcing, compliance and payroll.
            </p>
            <ul className="list-check mt-6">
              <li>Workforce planning aligned to your project cycles</li>
              <li>Pre-screened talent pools ready to deploy</li>
              <li>Transparent commercials and no hidden markups</li>
            </ul>
            <Link href="/contact-us" className="btn btn-primary mt-7">
              Talk to a Staffing Specialist
            </Link>
          </div>
          <FramedImage
            src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200"
            alt="Team working together"
            width={900}
            height={700}
          />
        </div>
      </section>

      <section className="section-pad bg-surface-soft">
        <div className="container-site">
          <SectionHeading
            eyebrow="Staffing Solutions"
            title="Every shape of workforce requirement"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {SOLUTIONS.map((s, i) => (
              <div key={s.title} className="card card-hover flex flex-col p-7">
                <span className="font-display text-4xl text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-xl">{s.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">
                  {s.body}
                </p>
                <ul className="list-check mt-5 text-sm">
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow="Why Us"
            title="Staffing without the friction"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map(([title, body]) => (
              <div key={title} className="border-t-2 border-primary pt-5">
                <h3 className="text-lg">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Need People, Fast?"
        description="Tell us the role, the timeline and the location — we'll come back with availability and a plan."
        primary={{ href: "/contact-us", label: "Request Staffing" }}
        secondary={{ href: "/post-a-job", label: "Post a Job" }}
      />
    </>
  );
}
