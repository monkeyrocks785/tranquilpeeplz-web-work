import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHeading, CtaBand, FramedImage } from "@/components/ui";

export const metadata: Metadata = {
  title: "Workforce Transformation",
  description:
    "Strategic consulting, talent development and coaching that strengthen people strategies and build future-ready teams.",
};

const SERVICES = [
  {
    title: "People Strategy Consulting",
    body: "Organisation design, workforce planning and talent frameworks built around where your business is actually going — not where it was.",
    points: ["Org & role design", "Workforce planning", "Talent framework design"],
  },
  {
    title: "Leadership Development",
    body: "Programmes that turn strong individual contributors into leaders people want to work for — practical, measured and sustained.",
    points: ["Leadership assessments", "Coaching cohorts", "Succession planning"],
  },
  {
    title: "Talent Development",
    body: "Capability mapping and learning pathways that close the gap between the skills you have and the skills you'll need.",
    points: ["Skills gap analysis", "Learning pathways", "Internal mobility"],
  },
  {
    title: "HR Process Transformation",
    body: "Hiring, onboarding and performance processes rebuilt for speed and consistency — so your people functions scale with you.",
    points: ["Hiring process redesign", "Onboarding experience", "Performance cycles"],
  },
];

const OUTCOMES = [
  ["Clarity", "Everyone knows how the org works, who decides, and where they're headed."],
  ["Retention", "People stay where they can grow — we build the growth paths that make that true."],
  ["Velocity", "Better processes mean faster hiring, faster onboarding, faster delivery."],
  ["Resilience", "Teams that adapt to change because the structure underneath them supports it."],
];

export default function WorkforceTransformationPage() {
  return (
    <>
      <PageHero
        title="Workforce Transformation"
        description="Strengthen your people strategies, develop leadership and build teams ready for what's next."
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/contact-us" className="btn btn-primary">
            Start a Conversation
          </Link>
        </div>
      </PageHero>

      <section className="section-pad">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="eyebrow mb-3">Beyond Hiring</span>
            <h2 className="text-3xl tracking-tight sm:text-4xl">
              The best hire in the wrong system still fails
            </h2>
            <p className="lead mt-4">
              Talent and structure move together. We work with leaders to redesign
              how teams are organised, how people grow, and how the organisation
              responds to change — so good hires turn into good outcomes.
            </p>
            <ul className="list-check mt-6">
              <li>Diagnose what&apos;s actually slowing your teams down</li>
              <li>Design changes your managers can implement, not just admire</li>
              <li>Measure the impact and iterate — no shelf-ware frameworks</li>
            </ul>
            <Link href="/contact-us" className="btn btn-primary mt-7">
              Discuss Your People Challenges
            </Link>
          </div>
          <FramedImage
            src="https://images.pexels.com/photos/3183183/pexels-photo-3183183.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200"
            alt="Leadership workshop"
            width={900}
            height={700}
          />
        </div>
      </section>

      <section className="section-pad bg-surface-soft">
        <div className="container-site">
          <SectionHeading
            eyebrow="What We Do"
            title="Four levers of transformation"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {SERVICES.map((s, i) => (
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
          <SectionHeading eyebrow="Outcomes" title="What changes, measurably" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {OUTCOMES.map(([title, body]) => (
              <div key={title} className="border-t-2 border-primary pt-5">
                <h3 className="text-lg">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Build a Team That's Ready for What's Next"
        description="Tell us where your people strategy is stuck — we'll come back with a view on what we'd change first."
        primary={{ href: "/contact-us", label: "Contact Us" }}
        secondary={{ href: "/about-us", label: "About Us" }}
      />
    </>
  );
}
