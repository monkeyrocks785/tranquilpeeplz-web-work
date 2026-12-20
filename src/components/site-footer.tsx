import Link from "next/link";
import Image from "next/image";

/**
 * Resolved once at module load so the footer renders a stable value while
 * prerendering (React forbids `new Date()` inside the render body).
 */
const YEAR = new Date().getFullYear();

const QUICK_LINKS = [
  { href: "/about-us", label: "About Us" },
  { href: "/for-employer", label: "For Employers" },
  { href: "/for-job-seeker", label: "For Job Seekers" },
  { href: "/job-search", label: "Job Search" },
  { href: "/blog", label: "Blog" },
  { href: "/privacy-policy", label: "Privacy Policy" },
];

const SERVICES = [
  { href: "/staffing-recruitment-agency", label: "Staffing" },
  { href: "/hiring-recruitment-agency", label: "Hiring" },
  { href: "/workforce-transformation", label: "Workforce Transformation" },
  { href: "/post-a-job", label: "Post a Job" },
];

const SOCIALS = [
  {
    href: "https://in.linkedin.com/company/tranquil-peeplz",
    label: "LinkedIn",
    icon: (
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.4 8.65 21 11 21 14.1V21h-4v-6.1c0-1.45-.03-3.32-2.02-3.32-2.03 0-2.34 1.58-2.34 3.21V21H9z" />
    ),
  },
  {
    href: "https://www.facebook.com/61582833809909/",
    label: "Facebook",
    icon: (
      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.6c-.3-.04-1.3-.13-2.45-.13-2.43 0-4.1 1.48-4.1 4.2v2.34H7.3V13h2.65v8z" />
    ),
  },
  {
    href: "https://www.instagram.com/tranquil_peeplz/",
    label: "Instagram",
    icon: (
      <path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.8 3.8 0 0 1-1.38-.9 3.8 3.8 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2zm0 1.8c-3.15 0-3.5.01-4.75.07-1.14.05-1.76.24-2.17.4-.55.21-.94.47-1.35.88-.41.41-.67.8-.88 1.35-.16.41-.35 1.03-.4 2.17C2.41 8.5 2.4 8.85 2.4 12s.01 3.5.07 4.75c.05 1.14.24 1.76.4 2.17.21.55.47.94.88 1.35.41.41.8.67 1.35.88.41.16 1.03.35 2.17.4 1.25.06 1.6.07 4.75.07s3.5-.01 4.75-.07c1.14-.05 1.76-.24 2.17-.4.55-.21.94-.47 1.35-.88.41-.41.67-.8.88-1.35.16-.41.35-1.03.4-2.17.06-1.25.07-1.6.07-4.75s-.01-3.5-.07-4.75c-.05-1.14-.24-1.76-.4-2.17a3.6 3.6 0 0 0-.88-1.35 3.6 3.6 0 0 0-1.35-.88c-.41-.16-1.03-.35-2.17-.4C15.5 4.01 15.15 4 12 4zm0 3.05a4.95 4.95 0 1 1 0 9.9 4.95 4.95 0 0 1 0-9.9zm0 1.8a3.15 3.15 0 1 0 0 6.3 3.15 3.15 0 0 0 0-6.3zm5.15-2.1a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3z" />
    ),
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface-soft">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <Image
            src="/logo-options.png"
            alt="Tranquil Peeplz"
            width={180}
            height={56}
            className="h-14 w-auto"
          />
          <p className="mt-4 text-sm leading-relaxed text-muted">
            A Bangalore-based recruitment consultancy helping companies hire with
            pace and precision — and helping people find work worth doing.
            Creating possibilities, faster.
          </p>
          <div className="mt-5 flex gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-muted transition hover:border-primary hover:text-primary"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                  {s.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <FooterCol title="Quick Links">
          {QUICK_LINKS.map((l) => (
            <FooterLink key={l.href} href={l.href}>
              {l.label}
            </FooterLink>
          ))}
        </FooterCol>

        {/* Services */}
        <FooterCol title="Services">
          {SERVICES.map((l) => (
            <FooterLink key={l.href} href={l.href}>
              {l.label}
            </FooterLink>
          ))}
        </FooterCol>

        {/* Contact */}
        <div>
          <h3 className="mb-4 text-base font-semibold text-heading">
            Contact Us
          </h3>
          <ul className="space-y-3 text-sm text-muted">
            <li className="leading-relaxed">
              #12, MPD Complex, 3rd Floor, 5th Block,
              <br />
              Koramangala, Bangalore – 560095
            </li>
            <li>
              <a href="tel:+918049793366" className="hover:text-primary">
                +91 80 4979 3366 / 6633
              </a>
            </li>
            <li>
              <a
                href="mailto:contact@tranquilpeeplz.com"
                className="hover:text-primary"
              >
                contact@tranquilpeeplz.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-site flex flex-col items-center justify-between gap-2 py-5 text-center text-sm text-muted sm:flex-row sm:text-left">
          <p>© {YEAR} Tranquil Peeplz. All rights reserved.</p>
          <p>
            Developed by{" "}
            <a
              href="https://linkedin.com/in/mayankgarg785"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              Mayank Garg
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-4 text-base font-semibold text-heading">{title}</h3>
      <ul className="space-y-2.5 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link href={href} className="text-muted transition hover:text-primary">
        {children}
      </Link>
    </li>
  );
}
