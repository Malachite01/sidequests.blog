import { Link } from "react-router";
import Window from "./Window";
import { asset } from "../lib/assets";
import type { Post } from "../lib/posts";

export type ArticleListProps = {
  pageIcon: string;
  pageTitle: string;
  posts: Post[];
};

export function ArticleList({ posts, pageIcon, pageTitle }: ArticleListProps) {
  return (
    <Window
      icon={pageIcon}
      title={pageTitle}
      content={
        <ul className="article-list">
          <p>{posts.length} post{posts.length !== 1 ? 's' : ''}:</p>
          {posts.map((p) => (
            <li key={`${p.section}/${p.slug}`} className="article-list-item">
              <Link to={`/${p.section}/${p.slug}`} className="article-list-item-link">
                {p.thumbnail && (
                  <img
                    src={asset(p.thumbnail)}
                    alt="thumbnail"
                    loading="lazy"
                  />
                )}
                <div>
                  <h2 className="tUnderline">{p.title}<time dateTime={p.date}> - {new Date(p.date).toLocaleDateString("fr-FR")}</time></h2>
                  {p.description && <p>{p.description}</p>}
                  {p.tags && (
                    <p>{p.tags.map((t) => <span key={t} className="tag">#{t} </span>)}</p>
                  )}
                  {p.button && (
                    <img
                      className="article-list-item-button"
                      src={asset(p.button)}
                      alt="Button"
                      loading="lazy"
                    />
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      }
    />
  );
}

export default ArticleList;