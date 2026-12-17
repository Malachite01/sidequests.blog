import {
  index,
  route,
} from "@react-router/dev/routes";

// add routes here and in react-router.config.ts
// Sections with articles : routes/{blog,hardware,software}.tsx + content/<section>/*.mdx
// All articles are rendered automatically by "article.tsx" (:section/:slug)
export default [
  index("routes/home.tsx"),
  route("hardware", "routes/hardware.tsx"),
  route("software", "routes/software.tsx"),
  route("blog", "routes/blog.tsx"),
  route(":section/:slug", "routes/article.tsx"),
  route("showcase", "routes/showcase.tsx"),
  route("guestbook", "routes/guestbook.tsx"),
];