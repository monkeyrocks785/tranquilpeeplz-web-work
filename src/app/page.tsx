import Link from "next/link";
import {
  SectionHeading,
  LogoWall,
  CtaBand,
  FramedImage,
} from "@/components/ui";
import { getPublishedPosts } from "@/lib/blog";
import { getOpenJobs } from "@/lib/jobs";

const CLIENTS = [
  "Mahity Systems Pvt Ltd",
  "Mechtrix",
  "Aditya Birla Capital",
  "SmarTek21",
  "Pozibility Technologies Pvt Ltd",
  "Aura Semiconductor Private Limited",
  "Suitefy Cloud Systems",
  "Processware Systems",
  "Inlogic Technologies",
  "Homesfy Realty Ltd",
  "MomJunction",
  "Pump Academy Private Limited",
  "Kazam EV Tech Pvt Ltd",
  "Khushi Housing Solutions Pvt Ltd",
  "Siox Global Pvt Ltd",
  "AVI-SPL",
  "Rera Vision",
  "Apna Screen Network",
  "Yethi Consulting Pvt Ltd",
  "MEL Systems and Services Ltd",
  "Wittybrains Software Technologies",
  "Trend Works",
  "Nynex (Houzeaze)",
  "TechnoRUCS",
  "Vensysco Technologies",
];

const SERVICES = [
  {
    href: "/staffing-recruitment-agency",
    title: "Staffing",
    description:
      "Flexible staffing covering temporary, contract-based and permanent workforce requirements. We connect organisations with skilled professionals quickly, so your projects never lose momentum.",
    cta: "Explore Jobs",
  },
  {
    href: "/hiring-recruitment-agency",
    title: "Hiring",
    description:
      "We go beyond filling vacancies to find talent that aligns with your culture, vision and goals. Human insight combined with technology ensures every hire adds value.",
    cta: "Explore Hire",
  },
  {
    href: "/workforce-transformation",
    title: "WorkForce Transformation",
    description:
      "Strategic consulting, talent development and coaching that strengthen people strategies, develop leadership and build future-ready teams.",
    cta: "Learn More",
  },
];

const STEPS = [
  {
    title: "Share Your Requirements",
    body: "Tell us what you're looking for in a perfect candidate — short-term, contract-based or permanent. We listen, understand and capture your exact needs.",
  },
  {
    title: "We Find the Right Matches",
    body: "Our recruiters and intelligent search tools identify candidates based on skills, experience and cultural fit.",
  },
  {
    title: "Connect, Interview & Select",
    body: "You meet only the best-fit candidates. We coordinate interviews and assist throughout the selection process.",
  },
  {
    title: "Begin the Journey",
    body: "Once the match is made, we ensure a smooth start — helping both sides transition into a successful working relationship.",
  },
];

const INDUSTRIES = [
  "IT",
  "Healthcare",
  "Finance",
  "Manufacturing",
  "E-commerce",
  "Education",
  "Hospitality",
  "Advertising",
];

const VALUES = [
  {
    title: "Trust at the Core",
    body: "We build lasting partnerships through transparency, integrity and reliable delivery.",
  },
  {
    title: "People-First Focus",
    body: "'PEEPLZ' reflects our commitment to valuing people, not just profiles. Every individual matters.",
  },
  {
    title: "Excellence Always",
    body: "We push boundaries, set new standards, and treat every engagement as a reflection of our quality.",
  },
  {
    title: "Speed with Purpose",
    body: "We act fast because the world does — but every move we make is intentional and designed to last.",
  },
  {
    title: "Global Vision",
    body: "We aim to expand our reach across India and global workforce solutions.",
  },
  {
    title: "Creating Lasting Impact",
    body: "Our work empowers growth that's measurable, meaningful and built to shape a better future.",
  },
];

const CHALLENGES = [
  "Hiring delays and missed deadlines finding the right talent",
  "Limited access to quality candidates and niche skill sets",
  "HR teams overloaded managing recruitment manually",
  "Wasted time, money and effort in unstructured hiring processes",
];

const SOLUTIONS = [
  "Faster recruitment with simplified, time-efficient processes",
  "Right people hired who align with your values and long-term goals",
  "Reduced costs through smarter hiring and fewer mismatches",
  "Expert HR guidance to strengthen people and culture strategies",
];

export default async function HomePage() {
  const [posts, jobs] = await Promise.all([
    getPublishedPosts(3),
    getOpenJobs(3),
  ]);

  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden border-b border-border bg-surface-soft">
        <div className="container-site grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2">
          <div>
            <span className="eyebrow mb-4">Recruitment &amp; Staffing Agency</span>
            <h1 className="text-4xl tracking-tight sm:text-5xl lg:text-6xl">
              Creating Possibilities{" "}
              <span className="text-primary">Faster</span>
            </h1>
            <p className="lead mt-6 max-w-xl">
              We transform how organisations connect and grow with people through
              speed, precision and purpose. As a trusted recruitment agency, we
              help businesses find the right talent through efficient recruitment
              services.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/for-job-seeker" className="btn btn-primary">
                Find Jobs
              </Link>
              <Link href="/for-employer" className="btn btn-outline">
                Hire Talent
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-3xl bg-primary-soft" />
            <FramedImage
              src="https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1920"
              alt="Team collaborating in a modern office"
              width={960}
              height={720}
              priority
            />
          </div>
        </div>
      </section>

      {/* 2. Trusted clients */}
      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our Trusted Clients"
            title="Teams that hire with intent"
          />
          <div className="mt-10">
            <LogoWall names={CLIENTS} />
          </div>
        </div>
      </section>

      {/* 3. Services */}
      <section className="section-pad bg-surface-soft">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our Services"
            title="Three ways we move your team forward"
            description="Hiring and staffing solutions that keep pace with today's demands — and tomorrow's growth."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {SERVICES.map((s, i) => (
              <div key={s.title} className="card card-hover flex flex-col p-7">
                <span className="font-display text-4xl text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-xl">{s.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">
                  {s.description}
                </p>
                <Link
                  href={s.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:gap-2.5"
                >
                  {s.cta} <span aria-hidden>→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How it works */}
      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow="How Tranquil Peeplz Works"
            title="From brief to day one, in four moves"
            description="A streamlined hiring process that connects businesses with suitable professionals — faster and smarter."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <div key={step.title} className="border-t-2 border-primary pt-5">
                <span className="font-display text-3xl text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-lg">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. What makes us who we are */}
      <section className="section-pad bg-surface-soft">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2">
          <FramedImage
            src="https://images.pexels.com/photos/7993944/pexels-photo-7993944.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1100"
            alt="The Tranquil Peeplz team collaborating"
            width={880}
            height={640}
          />
          <div>
            <span className="eyebrow mb-3">Who We Are</span>
            <h2 className="text-3xl tracking-tight sm:text-4xl">
              We exist to create possibilities, faster
            </h2>
            <p className="lead mt-4">
              When people and businesses move together with speed, trust and
              purpose, growth becomes unstoppable. What sets us apart isn&apos;t just
              how fast we deliver — it&apos;s how deeply we care about the outcome.
            </p>
            <Link href="/about-us" className="btn btn-dark mt-7">
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Industries */}
      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow="Industries We Cater To"
            title="Specialised recruitment, across every sector that matters"
          />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind}
                href={`/job-search?industry=${encodeURIComponent(ind)}`}
                className="rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-body transition hover:border-primary hover:bg-primary hover:text-white"
              >
                {ind}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why Tranquil Peeplz */}
      <section className="section-pad bg-surface-soft">
        <div className="container-site">
          <SectionHeading
            eyebrow="Why Tranquil Peeplz"
            title="Discover what sets us apart"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v) => (
              <div key={v.title} className="card p-6">
                <span className="mb-3 block h-2.5 w-2.5 rounded-full bg-primary" />
                <h3 className="text-lg">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Challenges vs solutions */}
      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow="Solve Your Challenges With Us"
            title="A recruitment consultancy that handles the heavy lifting"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="rounded-lg border border-border bg-surface p-7">
              <h3 className="text-lg text-danger">Challenges without Us</h3>
              <ul className="list-check mt-5">
                {CHALLENGES.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-primary/30 bg-primary-soft p-7">
              <h3 className="text-lg text-primary">Solution with us</h3>
              <ul className="list-check mt-5">
                {SOLUTIONS.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Live opportunities */}
      {jobs.length > 0 ? (
        <section className="section-pad bg-surface-soft">
          <div className="container-site">
            <SectionHeading
              eyebrow="Live Opportunities"
              title="Fresh roles, open now"
              description="Every role here is reviewed and approved by our team before it goes up."
            />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {jobs.map((job) => (
                <Link
                  key={job.id}
                  href={`/jobs/${job.slug}`}
                  className="card card-hover block p-6"
                >
                  <span className="text-xs font-medium uppercase tracking-wide text-primary">
                    {job.industry}
                  </span>
                  <h3 className="mt-2 text-lg leading-snug">{job.title}</h3>
                  <p className="mt-1 text-sm text-muted">{job.companyName}</p>
                  <p className="mt-3 text-sm text-muted">
                    {job.location} · {job.workMode}
                  </p>
                </Link>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link href="/job-search" className="btn btn-outline">
                Browse all jobs
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      {/* 10. Blog preview */}
      {posts.length > 0 ? (
        <section className="section-pad">
          <div className="container-site">
            <SectionHeading
              eyebrow="From the Journal"
              title="Ideas on hiring, done well"
            />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="card card-hover block overflow-hidden"
                >
                  <div className="border-b border-border bg-surface-soft px-6 py-5">
                    <span className="text-xs font-medium uppercase tracking-wide text-primary">
                      {post.category}
                    </span>
                    <h3 className="mt-2 text-lg leading-snug">{post.title}</h3>
                  </div>
                  <div className="px-6 py-4 text-sm text-muted">
                    {post.readMinutes} min read
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link href="/blog" className="btn btn-outline">
                All articles
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      {/* 11. Final CTA */}
      <CtaBand
        title={
          <>
            Ready to Get Started?
          </>
        }
        description="We are a catalyst — bridging ambition and opportunity, precision and speed, businesses and people. Every requirement we take on becomes a promise."
        primary={{ href: "/contact-us", label: "Contact Us" }}
        secondary={{ href: "/post-a-job", label: "Post a Job" }}
      />
    </>
  );
}
