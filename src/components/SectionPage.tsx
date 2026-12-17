import ArticleList from "./ArticleList";
import WIP from "./WIP";
import { SECTIONS, type SectionId } from "../lib/sections";
import { getPosts } from "../lib/posts";

export default function SectionPage({ section }: { section: SectionId }) {
  const { title, icon, folder } = SECTIONS[section];
  const posts = getPosts(section);

  return (
    <>
      <h1>{title}</h1>
      {posts.length === 0 ? (
        <WIP />
      ) : (
        <ArticleList pageIcon={icon} pageTitle={folder} posts={posts} />
      )}
    </>
  );
}