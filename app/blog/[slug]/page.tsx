import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { components } from "@/components/ui/mdx-components";
import { buildCrumbs } from "@/lib/breadcrumbs";
import {
  getAllBlogSlugs,
  getBlogPostBySlug,
} from "@/lib/blog";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post || post.frontmatter.published === false) return {};

  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    openGraph: {
      type: "article",
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      publishedTime: post.frontmatter.date,
      tags: post.frontmatter.tags,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post || post.frontmatter.published === false) notFound();

  const { frontmatter, content } = post;

  return (
    <>
      <Breadcrumbs
        crumbs={buildCrumbs(
          { label: "Blog", href: "/blog" },
          { label: frontmatter.title },
        )}
      />

      <header className="border-b border-border">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <Link
            href="/blog"
            className="mb-8 inline-flex text-xs text-text-muted transition-colors hover:text-accent"
          >
            ← All articles
          </Link>

          <p className="mb-4 text-xs font-medium uppercase tracking-widest text-accent">
            Engineering notes
          </p>

          <h1 className="max-w-4xl text-3xl font-semibold tracking-tight text-text-primary md:text-5xl">
            {frontmatter.title}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-secondary">
            {frontmatter.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-text-muted">
            <time dateTime={frontmatter.date}>
              {new Date(`${frontmatter.date}T00:00:00`).toLocaleDateString("en", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span aria-hidden="true">·</span>
            <span>
              {Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 220))} min read
            </span>
          </div>

          {frontmatter.tags && frontmatter.tags.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {frontmatter.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-border px-2 py-1 text-[11px] text-text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </header>

      <article className="mx-auto max-w-6xl px-6 py-12">
        <div className="max-w-prose">
          <MDXRemote source={content} components={components} />
        </div>
      </article>
    </>
  );
}
