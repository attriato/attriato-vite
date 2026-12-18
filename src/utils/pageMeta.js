/**
 * Page metadata and schema definitions
 * Separated for better code splitting and lazy loading
 */
import { RESOURCE_TOPICS } from "../data/resourceTopics.js";
import {
  RESOURCE_ARTICLE_CONTENT,
  slugifyResourceQuestion,
} from "../data/resourceArticles.js";

const resourceArticlePages = RESOURCE_TOPICS.flatMap((topic) =>
  topic.questions.map((question) => {
    const path = `${topic.path}/${slugifyResourceQuestion(question.question)}`;
    const article = RESOURCE_ARTICLE_CONTENT[question.question];

    return [
      path,
      {
        title: `${question.question} | ${topic.shortName} Guide | Attriato`,
        description: article.summary,
      },
    ];
  }),
);

const resourceArticleSchemas = RESOURCE_TOPICS.flatMap((topic) =>
  topic.questions.map((question) => {
    const path = `${topic.path}/${slugifyResourceQuestion(question.question)}`;
    const article = RESOURCE_ARTICLE_CONTENT[question.question];
    const canonicalUrl = `https://www.attriato.com${path}`;
    const featuredVideo = topic.videos[question.video];
    const additionalVideo = topic.videos.find(
      (video) => video.creator !== featuredVideo.creator,
    );
    const videos = [featuredVideo, additionalVideo].filter(Boolean);

    return [
      path,
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article",
            headline: question.question,
            description: article.summary,
            articleSection: topic.name,
            articleBody: [
              question.answer,
              article.overview,
              ...article.steps,
              ...article.checks,
            ].join(" "),
            citation: [
              ...question.sources.map(([, sourceUrl]) => sourceUrl),
              ...(topic.relatedSources || []).map(([, sourceUrl]) => sourceUrl),
            ],
            mainEntityOfPage: canonicalUrl,
            url: canonicalUrl,
            author: {
              "@type": "Organization",
              name: "Attriato",
              url: "https://www.attriato.com/",
            },
            publisher: {
              "@type": "Organization",
              name: "Attriato",
              url: "https://www.attriato.com/",
            },
            video: videos.map((video) => ({
              "@type": "VideoObject",
              name: video.title,
              description: `${video.title} by ${video.creator}, embedded from YouTube.`,
              thumbnailUrl: `https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`,
              embedUrl: `https://www.youtube-nocookie.com/embed/${video.videoId}`,
              publisher: {
                "@type": "Organization",
                name: video.creator,
              },
            })),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Resources",
                item: "https://www.attriato.com/resources",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: topic.name,
                item: `https://www.attriato.com${topic.path}`,
              },
              {
                "@type": "ListItem",
                position: 3,
                name: question.question,
                item: canonicalUrl,
              },
            ],
          },
        ],
      },
    ];
  }),
);

export const pageMeta = {
  "/": {
    title: "Attriato | GA4 & GTM Analytics Consulting",
    description:
      "Attriato helps businesses improve GA4 implementation, GTM setup, conversion tracking, and analytics reporting with clear, actionable insight.",
  },
  "/services": {
    title: "Analytics Services | GA4, GTM & Reporting Support | Attriato",
    description:
      "Explore Attriato's analytics services, including GA4 setup, GTM implementation, conversion tracking, and executive reporting for growth-focused teams.",
  },
  "/resources": {
    title: "Analytics Resources | GA4, Google Tag Manager & Looker Studio | Attriato",
    description:
      "Browse practical answers, Google support documentation, independent guides, and video tutorials for GA4, Google Tag Manager, and Looker Studio.",
  },
  ...Object.fromEntries(
    RESOURCE_TOPICS.map((topic) => [
      topic.path,
      {
        title: topic.title,
        description: topic.description,
      },
    ]),
  ),
  ...Object.fromEntries(resourceArticlePages),
  "/about": {
    title: "About Attriato | Analytics Strategy & Measurement Experts",
    description:
      "Learn about Attriato's approach to measuring marketing performance, improving tracking accuracy, and turning complex analytics data into business clarity.",
  },
  "/contact": {
    title: "Contact Attriato | Book a GA4 & GTM Consultation",
    description:
      "Book a consultation with Attriato for GA4 setup, GTM implementation, conversion tracking audits, and analytics strategy support.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Attriato",
    description:
      "Read Attriato's privacy policy for website analytics, cookies, advertising pixels, and data collection practices.",
  },
};

export const pageSchemas = {
  "/": {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Attriato",
    url: "https://www.attriato.com/",
    description:
      "Attriato helps businesses improve GA4 implementation, GTM setup, conversion tracking, and analytics reporting.",
    email: "rich@attriato.com",
    areaServed: "United States",
    skills: [
      "GA4",
      "Google Analytics 4",
      "Google Tag Manager",
      "Conversion Tracking",
      "Analytics Reporting",
      "Marketing Attribution",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "rich@attriato.com",
      availableLanguage: ["en"],
    },
  },
  "/services": {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Attriato Analytics Services",
    serviceType: [
      "GA4 Setup",
      "Google Tag Manager Implementation",
      "Conversion Tracking",
      "Analytics Reporting",
      "Dashboard Design",
    ],
    areaServed: "United States",
    description:
      "Attriato provides Google Analytics, GTM, conversion tracking, and reporting services to help businesses make better marketing decisions.",
  },
  "/resources": {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Analytics Resources",
    url: "https://www.attriato.com/resources",
    description:
      "A curated collection of support resources for Google Analytics 4, Google Tag Manager, and Looker Studio.",
    isPartOf: {
      "@type": "WebSite",
      name: "Attriato",
      url: "https://www.attriato.com/",
    },
  },
  ...Object.fromEntries(
    RESOURCE_TOPICS.map((topic) => [
      topic.path,
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        name: `${topic.name} FAQs and support guides`,
        url: `https://www.attriato.com${topic.path}`,
        description: topic.description,
        mainEntity: topic.questions.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Resources",
              item: "https://www.attriato.com/resources",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: topic.name,
              item: `https://www.attriato.com${topic.path}`,
            },
          ],
        },
      },
    ]),
  ),
  ...Object.fromEntries(resourceArticleSchemas),
  "/about": {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Attriato",
    url: "https://www.attriato.com/about",
    description:
      "Attriato helps teams improve their measurement stack, reporting, and marketing performance through cleaner analytics foundations.",
    mainEntity: {
      "@type": "Organization",
      name: "Attriato",
      email: "rich@attriato.com",
      url: "https://www.attriato.com/",
    },
  },
  "/contact": {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Attriato",
    url: "https://www.attriato.com/contact",
    description:
      "Contact Attriato for GA4 setup, GTM consulting, reporting support, and analytics strategy guidance.",
    mainEntity: {
      "@type": "Organization",
      name: "Attriato",
      email: "rich@attriato.com",
      url: "https://www.attriato.com/",
    },
  },
  "/privacy-policy": {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Privacy Policy",
    url: "https://www.attriato.com/privacy-policy",
    description:
      "Attriato's privacy policy covering analytics, cookies, pixels, advertising data collection, and website tracking practices.",
    publisher: {
      "@type": "Organization",
      name: "Attriato",
      url: "https://www.attriato.com/",
    },
  },
};
