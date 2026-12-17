import { lazy, type ComponentType, type LazyExoticComponent } from "react";
import type { MDXComponents } from "mdx/types";

type MdxContent = ComponentType<{ components?: MDXComponents }>;

export type PostMeta = {
  title: string;
  date: string;
  description?: string;
  thumbnail?: string; // path is in public/
  tags?: string[];
  button?: string;
};
export type Post = PostMeta & { section: string; slug: string };

const parse = (path: string) => {
  const [, section, slug] = path.match(/content\/([^/]+)\/([^/]+)\.mdx$/)!;
  return { section, slug };
};

// Metadata only (lightweight): for lists
const metas = import.meta.glob<PostMeta>("../content/*/*.mdx", {
  eager: true,
  import: "frontmatter",
});

const all: Post[] = Object.entries(metas)
  .map(([path, meta]) => ({ ...meta, ...parse(path) }))
  .sort((a, b) => +new Date(b.date) - +new Date(a.date));

export const getPosts = (section: string) => all.filter((p) => p.section === section);
export const getPost = (section: string, slug: string) =>
  all.find((p) => p.section === section && p.slug === slug);

// Full content, loaded on demand
export const contents: Record<string, LazyExoticComponent<MdxContent>> =
  Object.fromEntries(
    Object.entries(import.meta.glob("../content/*/*.mdx")).map(([path, load]) => {
      const { section, slug } = parse(path);
      return [
        `${section}/${slug}`,
        lazy(load as () => Promise<{ default: MdxContent }>),
      ];
    })
  );