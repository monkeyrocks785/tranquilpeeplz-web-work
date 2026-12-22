import type { Metadata } from "next";
import Link from "next/link";
import ref from "@/ref/pages/blog.json";
import { RefShell } from "@/ref/ref-shell";
import { refMetadata } from "@/ref/metadata";
import { PageHero, SectionHeading, CtaBand } from "@/components/ui";
import { getPublishedPosts, type PostSummary } from "@/lib/blog";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = refMetadata("/blog");

export default async function BlogPage() {
  const posts = await getPublishedPosts(24);
  const [featured, ...rest] = posts;

  return (
    <RefShell page={ref}>
      <PageHero
        title="The Journal"
        description="Ideas on hiring, staffing and building teams that last — written by the people who do this work every day."
      />

      <section className="section-pad">
        <div className="container-site">
          {posts.length === 0 ? (
            <div className="card mx-auto max-w-xl p-12 text-center">
              <h2 className="text-2xl">Nothing published yet</h2>
              <p className="lead mt-3">
                We&apos;re working on our first articles. Check back soon.
              </p>
              <Link href="/" className="btn btn-outline mt-6">
                Back Home
              </Link>
            </div>
          ) : (
            <>
              {/* Featured */}
              <Link
                href={`/blog/${featured.slug}`}
                className="card card-hover grid overflow-hidden lg:grid-cols-2"
              >
                <div className="bg-surface-soft px-8 py-10 lg:px-10">
                  <span className="eyebrow">{featured.category}</span>
                  <h2 className="mt-3 text-2xl leading-snug tracking-tight sm:text-3xl">
                    {featured.title}
                  </h2>
                  {featured.excerpt ? (
                    <p className="lead mt-4 line-clamp-4">{featured.excerpt}</p>
                  ) : null}
                  <p className="mt-6 text-sm text-muted">
                    {formatDate(featured.publishedAt)} · {featured.readMinutes} min
                    read
                  </p>
                </div>
                <div className="flex items-center justify-center bg-primary-soft px-8 py-10 text-center">
                  <span className="font-display text-3xl text-primary">
                    Featured
                  </span>
                </div>
              </Link>

              {/* Grid */}
              {rest.length > 0 ? (
                <>
                  <div className="mt-14">
                    <SectionHeading align="left" eyebrow="All Articles" title="More from the journal" />
                  </div>
                  <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {rest.map((post) => (
                      <ArticleCard key={post.id} post={post} />
                    ))}
                  </div>
                </>
              ) : null}
            </>
          )}
        </div>
      </section>

      <CtaBand
        title="Hiring Questions? We Answer Those Too"
        description="Whether you're growing a team or planning your next move, our recruiters are happy to talk."
        primary={{ href: "/contact-us", label: "Contact Us" }}
        secondary={{ href: "/job-search", label: "Browse Jobs" }}
      />
    </RefShell>
  );
}

function ArticleCard({ post }: { post: PostSummary }) {
  return (
    <Link href={`/blog/${post.slug}`} className="card card-hover flex flex-col overflow-hidden">
      <div className="border-b border-border bg-surface-soft px-6 py-5">
        <span className="text-xs font-medium uppercase tracking-wide text-primary">
          {post.category}
        </span>
        <h3 className="mt-2 text-lg leading-snug">{post.title}</h3>
      </div>
      <div className="flex flex-1 flex-col p-6">
        {post.excerpt ? (
          <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-muted">
            {post.excerpt}
          </p>
        ) : (
          <span className="flex-1" />
        )}
        <p className="mt-4 text-xs text-muted">
          {formatDate(post.publishedAt)} · {post.readMinutes} min read
        </p>
      </div>
    </Link>
  );
}
