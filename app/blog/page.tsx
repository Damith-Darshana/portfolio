import { PageHeader } from "@/components/ui/page-header";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { buildCrumbs } from "@/lib/breadcrumbs";
import { getAllBlogPosts } from "@/lib/blog";
import { BlogCard } from "@/components/ui/blog-card";

export const metadata = {
  title: "Blog",
  description:
    "Engineering notes on agentic AI, full-stack development, and building software.",
};

export default function BlogPage() {
  const posts = getAllBlogPosts();

  return (
    <>
      <Breadcrumbs crumbs={buildCrumbs({ label: "Blog" })} />
      <PageHeader
        eyebrow="Engineering Blog"
        title="Notes from building"
        description="Technical write-ups about the systems I build, the engineering decisions behind them, and the lessons learned along the way."
      />

      <section className="mx-auto max-w-6xl px-6 py-16">
        {posts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-surface/50 p-12 text-center">
            <p className="text-sm text-text-secondary">No published articles yet.</p>
            <p className="mt-2 text-xs text-text-muted">
              New engineering write-ups will appear here.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
