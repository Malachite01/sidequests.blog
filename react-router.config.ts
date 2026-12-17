import type { Config } from "@react-router/dev/config";
import { existsSync, readdirSync } from "node:fs";

// Chaque sous-dossier de src/content = une section et chaque .mdx = un article
const CONTENT_DIR = "./src/content";

const articles = existsSync(CONTENT_DIR)
  ? readdirSync(CONTENT_DIR, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .flatMap((d) =>
        readdirSync(`${CONTENT_DIR}/${d.name}`)
          .filter((f) => f.endsWith(".mdx"))
          .map((f) => `/${d.name}/${f.replace(/\.mdx$/, "")}`)
      )
  : [];

export default {
  appDirectory: "src",

  basename: process.env.GITHUB_ACTIONS ? "/sidequests.blog/" : "/",

  ssr: false,

  // add routes here (articles are automatically added)
  prerender: [
    "/",
    "/hardware",
    "/software",
    "/blog",
    "/showcase",
    "/guestbook",
    ...articles,
  ],
} satisfies Config;