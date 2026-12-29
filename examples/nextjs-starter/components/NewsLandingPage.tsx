import Link from "next/link";
import { createContext, useContext } from "react";
import {
  registerUniformComponent,
  UniformText,
  type ComponentProps,
} from "@uniformdev/canvas-react";
import { type NavLink } from "./Navigation";

/** Links to the news articles, loaded on the server from the project map. */
export const NewsLinksContext = createContext<Array<NavLink>>([]);

type NewsLandingPageProps = ComponentProps<{
  title?: string;
  intro?: string;
}>;

const NewsLandingPage: React.FC<NewsLandingPageProps> = () => {
  const newsLinks = useContext(NewsLinksContext);
  return (
    <section className="article">
      <UniformText
        parameterId="title"
        as="h1"
        className="article-title"
        placeholder="News title"
      />
      <UniformText
        parameterId="intro"
        as="p"
        className="article-summary"
        placeholder="News intro"
      />
      <ul className="news-list">
        {newsLinks.map((link) => (
          <li key={link.url}>
            <Link href={link.url}>{link.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

registerUniformComponent({
  type: "newsLandingPage",
  component: NewsLandingPage,
});

export default NewsLandingPage;
