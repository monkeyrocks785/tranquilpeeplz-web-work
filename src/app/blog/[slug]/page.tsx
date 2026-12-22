import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import chrome from "@/ref/pages/blog.json";
import blogHeads from "@/ref/pages/blog-heads.json";
import { RefShell, type RefPage } from "@/ref/ref-shell";
import { CtaBand } from "@/components/ui";
import { getPostBySlug } from "@/lib/blog";
import type { BlogPost } from "@/lib/db/schema";
import { formatDate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

const heads = blogHeads as Record<string, string>;

/* DB-driven post lookup happens before the shell renders (the per-post
   stylesheet set is part of the page head) — allowed as a blocking route. */
export const instant = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.excerpt || undefined,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt || undefined,
      publishedTime: post.publishedAt?.toISOString(),
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  // reference chrome (from the blog index capture) + this post's own stylesheet set
  const page: RefPage = { ...chrome, head: heads[slug] ?? chrome.head };

  return (
    <RefShell page={page}>
      <Suspense
        fallback={
          <div className="container-site py-24 text-center text-sm text-muted">
            Loading article…
          </div>
        }
      >
        <Article slug={slug} />
      </Suspense>
    </RefShell>
  );
}

async function Article({ slug }: { slug: string }) {
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const paragraphs = post.body.split(/\n{2,}/).filter(Boolean);

  return <ArticleBody post={post} paragraphs={paragraphs} />;
}

function ArticleBody({
  post,
  paragraphs,
}: {
  post: BlogPost;
  paragraphs: string[];
}) {
  return (
    <>
      {/* Article header */}
      <section className="border-b border-border bg-surface-soft">
        <div className="container-site max-w-3xl py-14 text-center sm:py-20">
          <Link
            href="/blog"
            className="text-sm font-medium text-primary hover:underline"
          >
            ← Back to the journal
          </Link>
          <span className="eyebrow mt-6 mb-3 block">{post.category}</span>
          <h1 className="text-3xl tracking-tight sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 text-sm text-muted">
            {post.author ?? "Tranquil Peeplz"}
            {post.publishedAt ? ` · ${formatDate(post.publishedAt)}` : null} ·{" "}
            {post.readMinutes} min read
          </p>
        </div>
      </section>

      {/* Body */}
      <article className="section-pad">
        <div className="container-site max-w-3xl">
          {post.excerpt ? (
            <p className="lead border-l-2 border-primary pl-5 font-medium text-body">
              {post.excerpt}
            </p>
          ) : null}

          <div className="mt-8 space-y-5">
            {paragraphs.map((p) => (
              <p key={p.slice(0, 60)} className="leading-relaxed text-body">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-12 border-t border-border pt-8">
            <Link href="/blog" className="btn btn-outline">
              ← All articles
            </Link>
          </div>
        </div>
      </article>

      <CtaBand
        title="Enjoyed This?"
        description="We write about hiring, staffing and building teams — and we'd love to talk about yours."
        primary={{ href: "/contact-us", label: "Contact Us" }}
        secondary={{ href: "/job-search", label: "Browse Jobs" }}
      />
    </>
  );
}
