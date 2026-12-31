import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import chrome from "@/ref/pages/blog.json";
import blogHeads from "@/ref/pages/blog-heads.json";
import blogBodyClasses from "@/ref/pages/blog-body-classes.json";
import postHeaderJson from "@/ref/pages/blog-post-header.json";
import { RefShell, type RefPage } from "@/ref/ref-shell";
import { getPostBySlug, getAdjacentPosts, type PostSummary } from "@/lib/blog";
import type { BlogPost } from "@/lib/db/schema";
import { categoryClass, formatRefDate } from "@/lib/utils";
import { CommentForm } from "@/components/blog/comment-form";
import { JsonLd, postJsonLd, breadcrumbJsonLd } from "@/components/json-ld";

interface Props {
  params: Promise<{ slug: string }>;
}

const heads = blogHeads as Record<string, string>;
const bodyClasses = blogBodyClasses as Record<string, string>;
const postHeader = postHeaderJson as { header: string };

/**
 * Body classes of the reference's canonical classic post — used for slugs
 * that aren't in the capture set (posts authored later in the admin), so a
 * new post still renders inside Astra's narrow single-post container instead
 * of inheriting the archive's full-width classes.
 */
const DEFAULT_SINGLE_CLASSES =
  bodyClasses["how-top-recruitment-firms-in-india-are-building-better-talent-strategies"] ??
  chrome.bodyClasses;

/**
 * Three captured posts render without any Astra article chrome: their body
 * classes carry `elementor-template-full-width`, which switches
 * `.ast-container` to `display:block` and puts the content straight inside
 * the container — no `#primary`, no `<main>`, no `<article>`, no
 * post-navigation and no comment form. Those are the posts whose seed body
 * already starts with the Elementor wrapper or the raw block markup.
 */
function isFlushLayout(slug: string): boolean {
  return (bodyClasses[slug] ?? DEFAULT_SINGLE_CLASSES).includes(
    "elementor-template-full-width",
  );
}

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
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt || undefined,
      url: `/blog/${slug}`,
      publishedTime: post.publishedAt?.toISOString(),
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  /* Reference chrome (from the blog index capture) + this post's own
     stylesheet set, body classes and header: single posts render in Astra's
     1000px `ast-narrow-container`, and WordPress leaves the Blog menu item
     unhighlighted on a post page. */
  const page: RefPage = {
    ...chrome,
    header: postHeader.header,
    head: heads[slug] ?? chrome.head,
    bodyClasses: bodyClasses[slug] ?? DEFAULT_SINGLE_CLASSES,
  };

  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const flush = isFlushLayout(slug);
  const adjacent = flush ? { newer: null, older: null } : await getAdjacentPosts(slug);

  return (
    <RefShell page={page}>
      <JsonLd data={postJsonLd(post)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      {flush ? (
        <FlushArticle post={post} />
      ) : (
        <ArticleBody post={post} adjacent={adjacent} />
      )}
    </RefShell>
  );
}

/** Elementor / flush-block posts: content sits directly in `.ast-container`. */
function FlushArticle({ post }: { post: BlogPost }) {
  return (
    <div id="content" className="site-content">
      <div
        className="ast-container"
        dangerouslySetInnerHTML={{ __html: post.body }}
      />
    </div>
  );
}

function ArticleBody({
  post,
  adjacent,
}: {
  post: BlogPost;
  adjacent: { newer: PostSummary | null; older: PostSummary | null };
}) {
  const date = formatRefDate(post.publishedAt);
  const author = post.author || "Tranquil Peeplz";

  return (
    <div id="content" className="site-content">
      <div className="ast-container">
        <div id="primary" className="content-area primary">
          <main id="main" className="site-main">
            <article
              className={`post-${post.id} post type-post status-publish format-standard has-post-thumbnail hentry ${categoryClass(
                post.category,
              )} ast-article-single`}
              id={`post-${post.id}`}
              itemScope
              itemType="https://schema.org/CreativeWork"
            >
              <div className="ast-post-format- single-layout-1">
                <header className="entry-header ">
                  <h1 className="entry-title" itemProp="headline">
                    {post.title}
                  </h1>
                  <div className="entry-meta">
                    By{" "}
                    <span
                      className="posted-by vcard author"
                      itemScope
                      itemType="https://schema.org/Person"
                      itemProp="author"
                    >
                      <Link
                        title={`View all posts by ${author}`}
                        href="/blog"
                        rel="author"
                        className="url fn n"
                        itemProp="url"
                      >
                        <span className="author-name" itemProp="name">
                          {author}
                        </span>
                      </Link>
                    </span>
                    {" / "}
                    <span className="posted-on">
                      <span className="published" itemProp="datePublished">
                        {" "}
                        {date}{" "}
                      </span>
                    </span>
                  </div>
                </header>

                <div
                  className="entry-content clear"
                  data-ast-blocks-layout="true"
                  itemProp="text"
                  dangerouslySetInnerHTML={{ __html: post.body }}
                />
              </div>
            </article>

            {adjacent.older || adjacent.newer ? (
              <nav className="navigation post-navigation" aria-label="Posts">
                <div className="nav-links">
                  {adjacent.older ? (
                    <div className="nav-previous">
                      <Link
                        title={adjacent.older.title}
                        href={`/blog/${adjacent.older.slug}`}
                        rel="prev"
                      >
                        <span className="ast-post-nav" aria-hidden="true">
                          <span
                            aria-hidden="true"
                            className="ahfb-svg-iconset ast-inline-flex svg-baseline"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
                              <path d="M134.059 296H436c6.627 0 12-5.373 12-12v-56c0-6.627-5.373-12-12-12H134.059v-46.059c0-21.382-25.851-32.09-40.971-16.971L7.029 239.029c-9.373 9.373-9.373 24.569 0 33.941l86.059 86.059c15.119 15.119 40.971 4.411 40.971-16.971V296z" />
                            </svg>
                          </span>
                          {" Previous"}
                        </span>{" "}
                        <p> {adjacent.older.title} </p>
                      </Link>
                    </div>
                  ) : null}

                  {adjacent.newer ? (
                    <div className="nav-next">
                      <Link
                        title={adjacent.newer.title}
                        href={`/blog/${adjacent.newer.slug}`}
                        rel="next"
                      >
                        <span className="ast-post-nav" aria-hidden="true">
                          {"Next "}
                          <span
                            aria-hidden="true"
                            className="ahfb-svg-iconset ast-inline-flex svg-baseline"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
                              <path d="M313.941 216H12c-6.627 0-12 5.373-12 12v56c0 6.627 5.373 12 12 12h301.941v46.059c0 21.382 25.851 32.09 40.971 16.971l86.059-86.059c9.373-9.373 9.373-24.569 0-33.941l-86.059-86.059c-15.119-15.119-40.971-4.411-40.971 16.971V216z" />
                            </svg>
                          </span>
                        </span>{" "}
                        <p> {adjacent.newer.title} </p>
                      </Link>
                    </div>
                  ) : null}
                </div>
              </nav>
            ) : null}

            <CommentForm slug={post.slug} postId={post.id} />
          </main>
        </div>
      </div>
    </div>
  );
}
