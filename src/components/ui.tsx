import Link from "next/link";
import Image from "next/image";

/** Centered section heading with optional eyebrow label. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? <span className="eyebrow mb-3">{eyebrow}</span> : null}
      <h2 className="text-3xl tracking-tight sm:text-4xl">{title}</h2>
      {description ? <p className="lead mt-4">{description}</p> : null}
    </div>
  );
}

/** Interior page hero — matches the .com sub-page pattern. */
export function PageHero({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-b border-border bg-surface-soft">
      <div className="container-site py-14 text-center sm:py-20">
        <h1 className="mx-auto max-w-3xl text-4xl tracking-tight sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="lead mx-auto mt-5 max-w-2xl">{description}</p>
        ) : null}
        {children ? <div className="mt-7">{children}</div> : null}
      </div>
    </section>
  );
}

/** Full-width CTA band. */
export function CtaBand({
  title,
  description,
  primary,
  secondary,
}: {
  title: React.ReactNode;
  description?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="bg-primary">
      <div className="container-site py-16 text-center">
        <h2 className="mx-auto max-w-3xl text-3xl text-white sm:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="mx-auto mt-4 max-w-2xl text-white/85">{description}</p>
        ) : null}
        {primary || secondary ? (
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {primary ? (
              <Link
                href={primary.href}
                className="btn bg-white text-primary hover:bg-white/90"
              >
                {primary.label}
              </Link>
            ) : null}
            {secondary ? (
              <Link
                href={secondary.href}
                className="btn border border-white/60 text-white hover:bg-white hover:text-primary"
              >
                {secondary.label}
              </Link>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}

/** Client logo / name grid used for "Our Trusted Clients". */
export function LogoWall({ names }: { names: string[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {names.map((name) => (
        <div
          key={name}
          className="card flex min-h-[84px] items-center justify-center px-4 py-3 text-center text-sm font-medium text-body"
        >
          {name}
        </div>
      ))}
    </div>
  );
}

/** Image with a soft brand-tinted frame. */
export function FramedImage({
  src,
  alt,
  width = 900,
  height = 600,
  priority = false,
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
}) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-border bg-surface-soft">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className="h-auto w-full object-cover"
      />
    </div>
  );
}
