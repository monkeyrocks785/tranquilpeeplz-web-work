import type { Metadata } from "next";
import ref from "@/ref/pages/contact-us.json";
import { RefShell } from "@/ref/ref-shell";
import { refMetadata } from "@/ref/metadata";
import { PageHero } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = refMetadata("/contact-us");

const OFFICE = {
  lines: [
    "#12, MPD Complex, 3rd Floor, 5th Block,",
    "Koramangala, Bangalore – 560095",
  ],
  phone: "+91 80 4979 3366 / 6633",
  phoneHref: "tel:+918049793366",
  email: "contact@tranquilpeeplz.com",
};

const HOURS = [
  ["Monday – Friday", "9:30 AM – 6:30 PM"],
  ["Saturday", "10:00 AM – 2:00 PM"],
  ["Sunday", "Closed"],
];

export default function ContactUsPage() {
  return (
    <RefShell page={ref}>
      <PageHero
        title="Contact Us"
        description="Whether you're hiring, job-hunting, or just exploring what's possible — we'd love to hear from you."
      />

      <section className="section-pad">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          {/* Details */}
          <div className="space-y-8">
            <div>
              <span className="eyebrow mb-3">Head Office</span>
              <h2 className="text-2xl">Bangalore</h2>
              <address className="mt-3 not-italic text-sm leading-relaxed text-muted">
                {OFFICE.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <a href={OFFICE.phoneHref} className="font-medium text-primary">
                    {OFFICE.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${OFFICE.email}`}
                    className="font-medium text-primary"
                  >
                    {OFFICE.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="card p-6">
              <h3 className="text-lg">Office Hours</h3>
              <dl className="mt-4 space-y-2 text-sm">
                {HOURS.map(([day, time]) => (
                  <div key={day} className="flex justify-between gap-4">
                    <dt className="text-muted">{day}</dt>
                    <dd className="font-medium text-heading">{time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-lg border border-border bg-surface-soft p-6">
              <h3 className="text-lg">Prefer to talk?</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Call our team during office hours and we&apos;ll pick up — or drop us
                an email and we&apos;ll respond within one business day.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="card p-7 sm:p-9">
            <h2 className="text-2xl">Send us a message</h2>
            <p className="mt-2 text-sm text-muted">
              Fill in the form and one of our team will get back to you.
            </p>
            <div className="mt-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </RefShell>
  );
}
