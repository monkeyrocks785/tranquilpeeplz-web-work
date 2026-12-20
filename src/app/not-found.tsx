import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section-pad">
      <div className="container-site max-w-xl text-center">
        <span className="eyebrow mb-3">404</span>
        <h1 className="text-4xl tracking-tight">Page not found</h1>
        <p className="lead mt-4">
          The page you&apos;re looking for doesn&apos;t exist — or it&apos;s been
          moved. Let&apos;s get you back on track.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">
            Back Home
          </Link>
          <Link href="/job-search" className="btn btn-outline">
            Browse Jobs
          </Link>
        </div>
      </div>
    </section>
  );
}
