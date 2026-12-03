import Link from "next/link";
import type { BlogPost } from "@/lib/blog";
import { TechTag } from "./tech-tag";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-accent">
      <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-text-muted">
        <time dateTime={post.date}>
          {new Date(`${post.date}T00:00:00`).toLocaleDateString("en", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </time>
        <span aria-hidden="true">·</span>
        <span>{post.readingTime} min read</span>
      </div>

      <h2 className="text-lg font-semibold tracking-tight text-text-primary transition-colors group-hover:text-accent">
        <Link href={`/blog/${post.slug}`} className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
          {post.title}
        </Link>
      </h2>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-text-secondary">
        {post.description}
      </p>

      {post.tags && post.tags.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-1.5">
          {post.tags.slice(0, 4).map((tag) => (
            <TechTag key={tag} label={tag} />
          ))}
        </div>
      )}

      <Link
        href={`/blog/${post.slug}`}
        className="mt-6 inline-flex text-sm font-medium text-accent hover:underline"
      >
        Read article <span aria-hidden="true" className="ml-1">→</span>
      </Link>
    </article>
  );
}
