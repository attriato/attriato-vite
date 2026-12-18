import { Link } from "react-router-dom";
import { RESOURCE_TOPICS } from "../data/resourceTopics.js";

export default function Resources() {
  return (
    <>
      <section className="section resources-hero">
        <div className="container">
          <span className="eyebrow">Learning library</span>
          <h1>Analytics resources and FAQs</h1>
          <p>
            Find practical answers, source-backed guides, and video
            walkthroughs for Google Analytics 4, Google Tag Manager, and
            Looker Studio.
          </p>
        </div>
      </section>

      <section className="section section--raised">
        <div className="container">
          <h2>Choose a topic</h2>
          <p className="resources-intro">
            Each question links to a dedicated support page with a detailed
            answer, source citations, and video walkthroughs from multiple channels.
          </p>
          <div className="grid grid-3 resource-topic-cards">
            {RESOURCE_TOPICS.map((topic) => (
              <article className="card resource-topic-card" key={topic.id}>
                <span className="index">{topic.number}</span>
                <h3>{topic.name}</h3>
                <p>{topic.intro}</p>
                <Link
                  className="resource-topic-link"
                  to={topic.path}
                  data-gtm-id={`resources-${topic.id}`}
                >
                  Browse {topic.shortName} FAQs <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
