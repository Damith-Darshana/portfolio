import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content/blog");

export type BlogFrontmatter = {
  title: string;
  description: string;
  date: string;
  tags?: string[];
  published?: boolean;
  featured?: boolean;
};

export type BlogPost = BlogFrontmatter & {
  slug: string;
  readingTime: number;
};

export type BlogPostFile = {
  slug: string;
  frontmatter: BlogFrontmatter;
  content: string;
};

function readBlogFiles(): BlogPostFile[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  return fs
    .readdirSync(BLOG_DIR)
    .filter((filename) => filename.endsWith(".mdx") && !filename.startsWith("_"))
    .map((filename) => {
      const slug = filename.replace(/\.mdx$/, "");
      const raw = fs.readFileSync(path.join(BLOG_DIR, filename), "utf8");
      const { data, content } = matter(raw);

      return {
        slug,
        frontmatter: data as BlogFrontmatter,
        content,
      };
    });
}

function estimateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export function getAllBlogPosts(): BlogPost[] {
  return readBlogFiles()
    .filter((post) => post.frontmatter.published !== false)
    .map((post) => ({
      slug: post.slug,
      ...post.frontmatter,
      readingTime: estimateReadingTime(post.content),
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getFeaturedBlogPosts(): BlogPost[] {
  return getAllBlogPosts().filter((post) => post.featured);
}

export function getBlogPostBySlug(slug: string): BlogPostFile | null {
  return readBlogFiles().find((post) => post.slug === slug) ?? null;
}

export function getAllBlogSlugs(): string[] {
  return getAllBlogPosts().map((post) => post.slug);
}
