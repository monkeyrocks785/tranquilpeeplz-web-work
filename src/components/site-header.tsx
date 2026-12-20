import Link from "next/link";
import Image from "next/image";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/for-employer", label: "Employer" },
  { href: "/for-job-seeker", label: "Job Seeker" },
  { href: "/blog", label: "Blog" },
  { href: "/contact-us", label: "Contact Us" },
] as const;

const SECONDARY_LINKS = [
  { href: "/job-search", label: "Job Search" },
  { href: "/post-a-job", label: "Post a Job" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/85">
      <div className="container-site flex h-[70px] items-center justify-between gap-6">
        <Link href="/" className="flex items-center" aria-label="Tranquil Peeplz home">
          <Image
            src="/logo-t.png"
            alt="Tranquil Peeplz"
            width={140}
            height={44}
            priority
            className="h-11 w-auto"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/job-search" className="btn btn-outline !py-2.5 !px-4">
            Browse Jobs
          </Link>
          <Link href="/post-a-job" className="btn btn-primary !py-2.5 !px-4">
            Post a Job
          </Link>
        </div>

        {/* Mobile trigger */}
        <details className="group relative lg:hidden">
          <summary
            className="flex cursor-pointer list-none items-center gap-2 rounded border border-border px-3 py-2 text-sm font-medium text-heading select-none"
            aria-label="Toggle menu"
          >
            <span className="flex flex-col gap-[3px]">
              <span className="block h-[2px] w-4 bg-heading transition group-open:translate-y-[5px] group-open:rotate-45" />
              <span className="block h-[2px] w-4 bg-heading transition group-open:opacity-0" />
              <span className="block h-[2px] w-4 bg-heading transition group-open:-translate-y-[5px] group-open:-rotate-45" />
            </span>
            Menu
          </summary>

          <div className="absolute right-0 mt-2 w-64 overflow-hidden rounded-md border border-border bg-surface shadow-xl">
            <nav className="flex flex-col py-1" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <NavLink key={link.href} href={link.href} mobile>
                  {link.label}
                </NavLink>
              ))}
              <div className="my-1 border-t border-border" />
              {SECONDARY_LINKS.map((link) => (
                <NavLink key={link.href} href={link.href} mobile>
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className="grid gap-2 border-t border-border p-3">
              <Link href="/job-search" className="btn btn-outline">
                Browse Jobs
              </Link>
              <Link href="/post-a-job" className="btn btn-primary">
                Post a Job
              </Link>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}

function NavLink({
  href,
  children,
  mobile = false,
}: {
  href: string;
  children: React.ReactNode;
  mobile?: boolean;
}) {
  return (
    <Link
      href={href}
      className={
        mobile
          ? "px-4 py-2.5 text-[15px] text-body hover:bg-surface-soft hover:text-primary"
          : "text-[15px] font-medium text-body transition-colors hover:text-primary"
      }
    >
      {children}
    </Link>
  );
}
