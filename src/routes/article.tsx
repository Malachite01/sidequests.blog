import { Suspense } from "react";
import { Link } from "react-router";
import Window from "../components/Window";
import { SECTIONS, type SectionId } from "../lib/sections";
import { getPost, contents } from "../lib/posts";
import type { Route } from "./+types/article";
import { mdxComponents } from "../components/mdx";


export function meta({ params }: Route.MetaArgs) {
  const post = getPost(params.section, params.slug);
  if (!post) return [{ title: "404 - Sidequests" }];
  return [
    { title: `${post.title} - Sidequests` },
    { name: "description", content: post.description },
  ];
}

export default function Article({ params }: Route.ComponentProps) {
  const { section, slug } = params;
  const post = getPost(section, slug);
  const Content = contents[`${section}/${slug}`];

  if (!post || !Content) {
    return (
      <>
        <h1>404</h1>
        <p>This article does not exist. <Link to="/">Return to the homepage</Link></p>
      </>
    );
  }

  const { title, icon } = SECTIONS[section as SectionId];

  return (
    <>
      <h1>{post.title}</h1>
      <Link to={`/${section}`} className="goBack tUnderline" title={`Go back to ${title}`}>
         Back to {title}
      </Link>
      <Window
        icon={icon}
        title={`${slug}.md`}
        content={
          <article className="prose">
            <Suspense fallback={<p>Loading...</p>}>
              <Content components={mdxComponents}/>
            </Suspense>
          </article>
        }
      />
    </>
  );
}