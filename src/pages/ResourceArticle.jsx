import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import {
  legacySlugifyResourceQuestion,
  RESOURCE_ARTICLE_CONTENT,
  slugifyResourceQuestion,
} from "../data/resourceArticles.js";
import { RESOURCE_TOPICS } from "../data/resourceTopics.js";

function ResourceLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
      <span aria-hidden="true"> ↗</span>
    </a>
  );
}

export default function ResourceArticle({ topicId }) {
  const { questionSlug } = useParams();
  const { hash, search } = useLocation();
  const topic = RESOURCE_TOPICS.find((item) => item.id === topicId);
  const question = topic?.questions.find(
    (item) =>
      slugifyResourceQuestion(item.question) === questionSlug ||
      legacySlugifyResourceQuestion(item.question) === questionSlug,
  );

  if (!topic || !question) {
    return (
      <section className="section">
        <div className="container resource-article">
          <h1>Support guide not found</h1>
          <p>That question does not match a published resource guide.</p>
          <Link to="/resources">Browse all analytics resources</Link>
        </div>
      </section>
    );
  }

  const canonicalSlug = slugifyResourceQuestion(question.question);
  if (questionSlug !== canonicalSlug) {
    return (
      <Navigate
        to={{ pathname: `${topic.path}/${canonicalSlug}`, search, hash }}
        replace
      />
    );
  }

  const article = RESOURCE_ARTICLE_CONTENT[question.question];

  if (!article) {
    return (
      <section className="section">
        <div className="container resource-article">
          <h1>This support guide is not available</h1>
          <p>The guide content is missing. Please return to the topic FAQ.</p>
          <Link to={topic.path}>Browse {topic.shortName} FAQs</Link>
        </div>
      </section>
    );
  }

  const sources = [
    ...new Map(
      [...question.sources, ...(topic.relatedSources || [])].map(([label, url]) => [
        url,
        [label, url],
      ]),
    ).values(),
  ];

  return (
    <>
      <section className="section resources-hero">
        <div className="container">
          <nav className="resource-breadcrumb" aria-label="Breadcrumb">
            <Link to="/resources">Resources</Link>
            <span aria-hidden="true"> / </span>
            <Link to={topic.path}>{topic.name}</Link>
            <span aria-hidden="true"> / </span>
            <span>{question.question}</span>
          </nav>
          <span className="eyebrow">{topic.shortName} support guide</span>
          <h1>{question.question}</h1>
          <p>{article.summary}</p>
        </div>
      </section>

      <article className="section section--raised">
        <div className="container resource-article">
          <p className="resource-article-answer">{question.answer}</p>
          <section aria-labelledby="detailed-answer-heading">
            <h2 id="detailed-answer-heading">Detailed answer</h2>
            <p>{article.overview}</p>
            <h3>Recommended steps</h3>
            <ol>
              {article.steps.map((step) => <li key={step}>{step}</li>)}
            </ol>
            <h3>Important checks</h3>
            <ul>
              {article.checks.map((check) => <li key={check}>{check}</li>)}
            </ul>
          </section>

          <section className="resource-article-sources" aria-labelledby="article-sources-heading">
            <h2 id="article-sources-heading">Sources and further reading</h2>
            <p>
              Use these Google support documents and independent references to
              verify the steps and explore the topic further.
            </p>
            <ul className="resource-source-list">
              {sources.map(([label, url]) => (
                <li key={url}>
                  <ResourceLink href={url}>{label}</ResourceLink>
                </li>
              ))}
            </ul>
          </section>

          <section className="resource-article-videos" aria-labelledby="article-videos-heading">
            <span className="eyebrow">Watch and learn</span>
            <h2 id="article-videos-heading">Video walkthroughs</h2>
            <p>
              These tutorials come from different YouTube channels and offer
              complementary explanations of {topic.shortName}.
            </p>
            <div className="grid grid-2 resource-embedded-videos">
              {question.videos.map((video) => (
                <div className="resource-embedded-video" key={video.videoId}>
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${video.videoId}`}
                    title={`${video.title} — ${video.creator}`}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                  <p>
                    <strong>{video.title}</strong>
                    <span>{video.creator} on YouTube</span>
                  </p>
                </div>
              ))}
            </div>
          </section>

          <p className="resource-back-link">
            <Link to={topic.path}>← All {topic.shortName} FAQs</Link>
          </p>
        </div>
      </article>
    </>
  );
}
