import { Link } from "react-router-dom";
import { RESOURCE_TOPICS } from "../data/resourceTopics.js";
import { slugifyResourceQuestion } from "../data/resourceArticles.js";

function ResourceLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
      <span aria-hidden="true"> ↗</span>
    </a>
  );
}

export default function ResourceTopic({ topicId }) {
  const topic = RESOURCE_TOPICS.find((item) => item.id === topicId);

  if (!topic) {
    return null;
  }

  return (
    <>
      <section className="section resources-hero">
        <div className="container">
          <nav className="resource-breadcrumb" aria-label="Breadcrumb">
            <Link to="/resources">Resources</Link>
            <span aria-hidden="true"> / </span>
            <span>{topic.name}</span>
          </nav>
          <span className="eyebrow">{topic.number} · Learning library</span>
          <h1>{topic.name} FAQs and support guides</h1>
          <p>{topic.intro}</p>
          <p className="resource-origin">
            <ResourceLink href={topic.communityUrl || topic.documentationUrl}>
              {topic.communityUrl
                ? `Browse Google ${topic.shortName} Help Community questions`
                : "Browse Google Data Studio documentation"}
            </ResourceLink>
          </p>
        </div>
      </section>

      <section className="section section--raised">
        <div className="container">
          <span className="eyebrow">Help center</span>
          <h2>Frequently asked {topic.shortName} questions</h2>
          <div className="resource-question-list">
            {topic.questions.map((item) => {
              const articlePath = `${topic.path}/${slugifyResourceQuestion(item.question)}`;

              return (
                <article className="resource-question" key={item.question}>
                  <h3>
                    <Link to={articlePath}>{item.question}</Link>
                  </h3>
                  <p>{item.answer}</p>
                  <Link className="resource-article-link" to={articlePath}>
                    Read the full guide <span aria-hidden="true">→</span>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Watch and learn</span>
          <h2>Recommended {topic.shortName} videos</h2>
          <div className="grid grid-3 resource-video-grid">
            {topic.videos.slice(0, 3).map((video) => (
              <a
                className="resource-video-card"
                href={`https://www.youtube.com/watch?v=${video.videoId}`}
                key={video.videoId}
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span className="resource-video-play" aria-hidden="true">
                  Play video
                </span>
                <strong>{video.title}</strong>
                <span>{video.creator} on YouTube</span>
              </a>
            ))}
          </div>
          <p className="resource-back-link">
            <Link to="/resources">← All analytics resources</Link>
          </p>
        </div>
      </section>
    </>
  );
}
