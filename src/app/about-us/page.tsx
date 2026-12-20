import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHeading, CtaBand, FramedImage } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Tranquil Peeplz simplifies people management by delivering transformative talent solutions with unmatched speed, precision and purpose.",
};

const VALUES = [
  {
    title: "Trust",
    body: "Every partnership begins with trust. Transparency, integrity and accountability guide everything we do. When we commit, we deliver consistently.",
  },
  {
    title: "People First",
    body: "People are our purpose — whether clients or candidates, we put people at the heart of every decision to build lasting, growth-driven relationships.",
  },
  {
    title: "Excellence",
    body: "We do not aim for good, we strive for exceptional. Every interaction reflects our commitment to quality, precision and professionalism.",
  },
  {
    title: "Innovation",
    body: "We evolve with every challenge, combining technology, creativity and human insight to redefine the future of hiring.",
  },
];

const PILLARS = [
  {
    label: "Vision",
    body: "To be the world's most trusted enabler for people and business transformation — creating possibilities that empower over 10,000 businesses and one million individuals to grow, thrive and inspire by 2030.",
  },
  {
    label: "Mission",
    body: "We simplify people management by delivering purpose-driven PEOPLE solutions with unmatched speed and precision, connecting talent and businesses faster than ever.",
  },
  {
    label: "Culture",
    body: "Fuelled by passion and shaped by collaboration, we thrive on a WIN-WIN-WIN-WIN culture where clients, partners, shareholders and our team grow together.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Tranquil Peeplz"
        description="We are a recruitment and staffing agency that simplifies people management by delivering transformative talent solutions."
      />

      {/* Our story */}
      <section className="section-pad">
        <div className="container-site grid items-start gap-10 lg:grid-cols-2">
          <div>
            <span className="eyebrow mb-3">Our Story</span>
            <h2 className="text-3xl tracking-tight sm:text-4xl">
              Speed, precision and purpose — in that order
            </h2>
            <div className="lead mt-5 space-y-4">
              <p>
                At <strong className="text-heading">Tranquil Peeplz</strong>, we
                simplify people management by delivering transformative talent
                solutions with unmatched speed, precision and purpose.
              </p>
              <p>
                We connect businesses and people faster than ever, empowering both
                to achieve extraordinary growth and impact. As a forward-thinking
                recruitment services company, we bring together recruitment
                expertise, flexible workforce management and a people-first
                approach.
              </p>
              <p>
                Our purpose is to be the world&apos;s most trusted catalyst for people
                and business transformation — creating possibilities that help the
                world grow, thrive and inspire.
              </p>
            </div>
            <Link href="/contact-us" className="btn btn-primary mt-7">
              Get In Touch
            </Link>
          </div>
          <FramedImage
            src="https://tranquilpeeplz.com/wp-content/uploads/2026/04/about1imga-1024x683.jpeg"
            alt="The Tranquil Peeplz team"
            width={1024}
            height={683}
          />
        </div>
      </section>

      {/* Vision / Mission / Culture */}
      <section className="section-pad bg-surface-soft">
        <div className="container-site">
          <SectionHeading eyebrow="What Drives Us" title="Purpose, direction, culture" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PILLARS.map((p) => (
              <div key={p.label} className="card p-7">
                <h3 className="text-xl text-primary">{p.label}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="section-pad">
        <div className="container-site">
          <SectionHeading
            eyebrow="Our Core Values"
            title="More than words — they define how we work"
            description="Our values shape how we connect, collaborate and create possibilities every day."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <div key={v.title} className="border-t-2 border-primary pt-5">
                <h3 className="text-lg">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Come, Build the Future with Us"
        description="Great possibilities begin with people. We're always seeking passionate professionals ready to grow — and visionary companies looking to build high-performing teams."
        primary={{ href: "/contact-us", label: "Get In Touch" }}
        secondary={{ href: "/for-employer", label: "Hire Talent" }}
      />
    </>
  );
}
