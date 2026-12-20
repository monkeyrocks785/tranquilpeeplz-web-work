import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHeading, CtaBand, FramedImage } from "@/components/ui";

export const metadata: Metadata = {
  title: "For Job Seekers",
  description:
    "Find jobs worth doing. Tranquil Peeplz connects skilled professionals with organisations that value them — permanent, contract and remote roles.",
};

const STEPS = [
  {
    title: "Share your profile",
    body: "Send us your resume once. We learn what you're good at, what you want next, and what you won't compromise on.",
  },
  {
    title: "Get matched",
    body: "Our recruiters — and our search tools — surface roles that actually fit your skills, experience and aspirations.",
  },
  {
    title: "Interview prepared",
    body: "We brief you on the team, the expectations and the process, so you walk in knowing exactly what to expect.",
  },
  {
    title: "Offer & beyond",
    body: "We negotiate, coordinate and stay in touch through onboarding — because a placement isn't the finish line.",
  },
];

const BENEFITS = [
  {
    title: "Roles you actually want",
    body: "No spray-and-pray. We only put you forward for roles that match your direction.",
  },
  {
    title: "Honest feedback",
    body: "You'll hear back — whether it's a yes, a no, or a not yet. Ghosting isn't how we work.",
  },
  {
    title: "Salary transparency",
    body: "We share the band up front so nobody wastes an interview discovering a mismatch.",
  },
  {
    title: "Career guidance",
    body: "Resume inputs, interview prep and market insight — useful even when the timing isn't right.",
  },
];

const FAQS = [
  {
    q: "Is there any cost for job seekers?",
    a: "No. Our services are completely free for candidates. We're paid by the companies that hire through us.",
  },
  {
    q: "How do I apply for a job?",
    a: "Browse open roles on our Job Search page and apply directly, or send your resume to our team — we'll match you against live requirements.",
  },
  {
    q: "What kinds of roles do you recruit for?",
    a: "Across IT, healthcare, finance, manufacturing, e-commerce, education, hospitality and advertising — from entry-level to leadership.",
  },
  {
    q: "What happens after I apply?",
    a: "Our team reviews your profile against the role. If there's a fit, we reach out to schedule a conversation and brief you before any client interview.",
  },
];

export default function ForJobSeekerPage() {
  return (
    <>
      <PageHero
        title="Find Work Worth Doing"
        description="We connect skilled professionals with organisations that value them. Explore opportunities that match your skills, experience and aspirations."
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/job-search" className="btn btn-primary">
            Browse Jobs
          </Link>
          <Link href="/contact-us" className="btn btn-outline">
            Share Your Resume
          </Link>
        </div>
      </PageHero>

      {/* Benefits */}
      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow="For Job Seekers"
            title="A job search that respects your time"
            description="Every engagement is built on transparency, trust and genuine interest in where you want to go next."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((b) => (
              <div key={b.title} className="card p-6">
                <span className="mb-3 block h-2.5 w-2.5 rounded-full bg-primary" />
                <h3 className="text-lg">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section-pad bg-surface-soft">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2">
          <FramedImage
            src="https://images.pexels.com/photos/8439093/pexels-photo-8439093.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200"
            alt="Candidate in an interview"
            width={900}
            height={700}
          />
          <div>
            <span className="eyebrow mb-3">How It Works</span>
            <h2 className="text-3xl tracking-tight sm:text-4xl">
              From profile to offer, in four moves
            </h2>
            <ol className="mt-8 space-y-6">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-base">{s.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow="FAQs"
            title="Questions job seekers ask us"
          />
          <div className="mx-auto mt-12 max-w-3xl divide-y divide-border border-y border-border">
            {FAQS.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-heading">
                  {f.q}
                  <span
                    aria-hidden
                    className="text-primary transition group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Your Next Role Is Out There"
        description="Browse live openings, or send us your resume and we'll come to you when the right role opens up."
        primary={{ href: "/job-search", label: "Browse Jobs" }}
        secondary={{ href: "/contact-us", label: "Contact Us" }}
      />
    </>
  );
}
