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
                  <div className="article-list-item-thumb">
                    <img src={asset(p.thumbnail)} alt="" loading="lazy" />
                  </div>
                )}
                <div className="article-list-item-body">
                  <h2 className="article-list-item-title">{p.title}</h2>
                  <time dateTime={p.date}>{new Date(p.date).toLocaleDateString("fr-FR")}</time>
                  {p.description && <p className="article-list-item-desc">{p.description}</p>}
                  {p.tags && (
                    <p className="article-list-item-tags">
                      {p.tags.map((t) => <span key={t} className="tag">#{t}</span>)}
                    </p>
                  )}
                  {p.button && <img src={asset(p.button)} alt="button" loading="lazy" className="coolbutton" />}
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