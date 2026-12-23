import Link from "next/link";
import { getPostsArchive, type PostSummary } from "@/lib/blog";
import { categoryClass, formatRefDate } from "@/lib/utils";

/**
 * The reference /blog archive — Astra `ast-blog-layout-4-grid` markup
 * (3-column card grid + numbered pagination), rendered from the DB.
 *
 * Structure mirrors the capture in reference/pages/blog.html:
 *   #content > .ast-container > #primary.ast-grid-3.ast-blog-layout-4-grid
 *     > main#main > .ast-row > article.post-* × N
 *     > .ast-pagination > nav.navigation.pagination
 */

function hrefFor(page: number): string {
  return page <= 1 ? "/blog" : `/blog/page/${page}`;
}

export async function BlogArchive({ page }: { page: number }) {
  const { posts, totalPages, total } = await getPostsArchive(page);

  if (total === 0) {
    return (
      <div id="content" className="site-content">
        <div className="ast-container">
          <div id="primary" className="content-area primary">
            <main id="main" className="site-main">
              <div className="ast-row">
                <article className="post no-results ast-article-post">
                  <div className="ast-post-format- ast-article-inner">
                    <div className="post-content ast-grid-common-col">
                      <h2 className="entry-title">Nothing published yet</h2>
                      <div className="ast-excerpt-container">
                        <p>
                          We&apos;re working on our first articles. Check back
                          soon.
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </main>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="content" className="site-content">
      <div className="ast-container">
        <div
          id="primary"
          className="content-area primary ast-grid-3 ast-blog-layout-4-grid"
        >
          <main id="main" className="site-main">
            <div className="ast-row">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </main>

          {totalPages > 1 ? (
            <div className="ast-pagination">
              <nav className="navigation pagination" aria-label="Post pagination">
                <div className="nav-links">
                  {page > 1 ? (
                    <a className="prev page-numbers" href={hrefFor(page - 1)}>
                      <span className="ast-left-arrow" aria-hidden="true">
                        &larr;
                      </span>{" "}
                      Previous
                    </a>
                  ) : null}

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) =>
                    n === page ? (
                      <span
                        key={n}
                        aria-current="page"
                        className="page-numbers current"
                      >
                        {n}
                      </span>
                    ) : (
                      <a key={n} className="page-numbers" href={hrefFor(n)}>
                        {n}
                      </a>
                    ),
                  )}

                  {page < totalPages ? (
                    <a className="next page-numbers" href={hrefFor(page + 1)}>
                      Next{" "}
                      <span className="ast-right-arrow" aria-hidden="true">
                        &rarr;
                      </span>
                    </a>
                  ) : null}
                </div>
              </nav>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function PostCard({ post }: { post: PostSummary }) {
  const url = `/blog/${post.slug}`;
  const date = formatRefDate(post.publishedAt);
  const author = post.author || "Tranquil Peeplz";

  return (
    <article
      className={`post-${post.id} post type-post status-publish format-standard has-post-thumbnail hentry ${categoryClass(
        post.category,
      )} ast-grid-common-col ast-full-width ast-article-post remove-featured-img-padding`}
      id={`post-${post.id}`}
      itemScope
      itemType="https://schema.org/CreativeWork"
    >
      <div className="ast-post-format- blog-layout-4 ast-article-inner">
        <div className="post-content ast-grid-common-col">
          <div className="ast-blog-featured-section post-thumb ast-blog-single-element">
            <div className="post-thumb-img-content post-thumb">
              <Link href={url} aria-label={`Read: ${post.title}`}>
                {post.coverUrl ? (
                  <img
                    src={post.coverUrl}
                    className="attachment-large size-large wp-post-image"
                    alt=""
                    itemScope
                    itemProp="image"
                    decoding="async"
                  />
                ) : (
                  <span className="post-thumb-placeholder" />
                )}
              </Link>
            </div>
          </div>

          <span className="ast-blog-single-element ast-taxonomy-container cat-links default">
            <Link href="/blog" rel="category tag">
              {post.category}
            </Link>
          </span>

          <h2 className="entry-title ast-blog-single-element" itemProp="headline">
            <Link href={url} rel="bookmark">
              {post.title}
            </Link>
          </h2>

          <header className="entry-header ast-blog-single-element ast-blog-meta-container">
            <div className="entry-meta">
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

          {post.excerpt ? (
            <div className="ast-excerpt-container ast-blog-single-element">
              <p>{post.excerpt}</p>
            </div>
          ) : null}

          <div className="entry-content clear" itemProp="text" />
        </div>
      </div>
    </article>
  );
}
