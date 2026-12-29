import { type RichTextParamValue } from "@uniformdev/canvas";
import {
  registerUniformComponent,
  UniformRichText,
  UniformText,
  type ComponentProps,
} from "@uniformdev/canvas-react";

type NewsArticlePageProps = ComponentProps<{
  title?: string;
  summary?: string;
  category?: string;
  publishDate?: string;
  body?: RichTextParamValue;
}>;

const formatDate = (date: string) => {
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime())
    ? date
    : parsed.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      });
};

/** One news article. All of its values come from the connected News Article entry. */
const NewsArticlePage: React.FC<NewsArticlePageProps> = ({
  title,
  category,
  publishDate,
}) => (
  <article className="article">
    {title ? null : (
      <p className="article-missing">
        This page has no article content. The connected entry is possibly not
        published.
      </p>
    )}
    <p className="article-meta">
      {category ? <span className="article-category">{category}</span> : null}
      {publishDate ? <time>{formatDate(publishDate)}</time> : null}
    </p>
    <UniformText
      parameterId="title"
      as="h1"
      className="article-title"
      placeholder="Article title"
    />
    <UniformText
      parameterId="summary"
      as="p"
      className="article-summary"
      placeholder="Article summary"
    />
    <UniformRichText parameterId="body" className="article-body" />
  </article>
);

registerUniformComponent({
  type: "newsArticlePage",
  component: NewsArticlePage,
});

export default NewsArticlePage;
