import { GENERATED_RESOURCE_ARTICLES } from "./generatedResourceArticles.js";
import { RESOURCE_ARTICLE_VIDEOS } from "./resourceArticleVideos.js";

const BASE_RESOURCE_TOPICS = [
  {
    id: "ga4",
    path: "/resources/ga4",
    number: "01",
    name: "Google Analytics 4",
    shortName: "GA4",
    title: "GA4 Help & FAQs | Google Analytics 4 Resources | Attriato",
    description:
      "Practical Google Analytics 4 answers with Google support references, community examples, independent guides, and video tutorials.",
    intro:
      "Troubleshoot setup, events, consent, conversions, and reporting with practical answers linked to Google documentation and independent GA4 experts.",
    communityUrl: "https://support.google.com/analytics/threads",
    videos: [
      {
        title: "Google Analytics 4 Beginners Course",
        creator: "MeasureSchool",
        videoId: "ZaBycjPJztk",
      },
      {
        title: "What is GA4 and Why Should You Use It?",
        creator: "MeasureSchool",
        videoId: "roKKxsOW0aY",
      },
      {
        title: "10 Must-Know GA4 Reports",
        creator: "MeasureSchool",
        videoId: "bF1I753Jtis",
      },
      {
        title: "Setting up GA4 for the First Time",
        creator: "MeasureSchool",
        videoId: "6NlKlkPi93Y",
      },
      {
        title: "Cross Domain Measurement in Google Analytics 4",
        creator: "Google Analytics",
        videoId: "LA2dPVj5y4Y",
      },
    ],
    questions: [
      {
        question: "Why aren't my GA4 events showing up in reports?",
        answer:
          "Check Realtime first to confirm that events are arriving. Standard reports can take longer to process; also verify the property, date range, and active data filters.",
        sources: [
          ["Google: About events and Realtime reporting", "https://support.google.com/analytics/answer/9322688?hl=en"],
          ["Analytics Mania: GA4 events not showing up in reports", "https://www.analyticsmania.com/post/google-analytics-4-events-not-showing-up-in-reports/"],
          ["Google Analytics Community: Website not tracking sales", "https://support.google.com/analytics/thread/481683615/i-need-help-with-figuring-out-why-my-website-isnt-tracking-sales?hl=en"],
        ],
      },
      {
        question: "How do I install Google Analytics on my website?",
        answer:
          "Create a GA4 property and web data stream, then install the Google tag directly or deploy it through Google Tag Manager. Verify the setup in Realtime.",
        sources: [
          ["Google: Set up Analytics for a website", "https://support.google.com/analytics/answer/9304153?hl=en"],
          ["Analytics Mania: Track events with GA4 and GTM", "https://www.analyticsmania.com/post/how-to-track-events-with-google-analytics-4-and-google-tag-manager/"],
        ],
      },
      {
        question: "What is the difference between an event and a key event?",
        answer:
          "An event records an interaction or occurrence. A key event is an event you designate as important to your business, such as a completed lead form or purchase.",
        sources: [
          ["Google: About events", "https://support.google.com/analytics/answer/9322688?hl=en"],
          ["Analytics Mania: Track events with GA4 and GTM", "https://www.analyticsmania.com/post/how-to-track-events-with-google-analytics-4-and-google-tag-manager/"],
        ],
      },
      {
        question: "How can I test whether GA4 is collecting the right data?",
        answer:
          "Use Realtime for a quick collection check and DebugView to inspect a test user's event sequence and parameters. Enable debug mode for the test session.",
        sources: [
          ["Google: About events and DebugView", "https://support.google.com/analytics/answer/9322688?hl=en"],
          ["Analytics Mania: GA4 events not showing up in reports", "https://www.analyticsmania.com/post/google-analytics-4-events-not-showing-up-in-reports/"],
          ["Google Analytics Community: Realtime user snapshot is blank", "https://support.google.com/analytics/thread/481694069/ga4-realtime-user-snapshot-is-blank-despite-active-users-api-returns-http-500-error-code-101?hl=en"],
        ],
      },
      {
        question: "Why do GA4 and Universal Analytics report different numbers?",
        answer:
          "GA4 uses an event-based data model and differs from Universal Analytics in how some events, sessions, users, and attribution are measured. Compare equivalent definitions and date ranges before interpreting gaps.",
        sources: [
          ["Google: Introducing Google Analytics", "https://support.google.com/analytics/answer/10089681?hl=en"],
          ["Analytics Mania: GA4 events not showing up in reports", "https://www.analyticsmania.com/post/google-analytics-4-events-not-showing-up-in-reports/"],
        ],
      },
      {
        question: "What does Enhanced Measurement track automatically?",
        answer:
          "Enhanced Measurement can collect supported website interactions such as page views, scrolls, outbound clicks, site search, and video engagement without extra code. Review the options and avoid collecting personally identifiable information.",
        sources: [
          ["Google: Enhanced measurement events", "https://support.google.com/analytics/answer/9216061?hl=en"],
          ["Analytics Mania: Track events with GA4 and GTM", "https://www.analyticsmania.com/post/how-to-track-events-with-google-analytics-4-and-google-tag-manager/"],
        ],
      },
      {
        question: "How do I measure visitors across multiple domains?",
        answer:
          "Configure cross-domain measurement for the domains in the same customer journey so GA4 can preserve the user's measurement across those sites.",
        sources: [
          ["Google: Set up cross-domain measurement", "https://support.google.com/analytics/answer/10071811?hl=en"],
          ["Google Analytics Community: Website not tracking sales", "https://support.google.com/analytics/thread/481683615/i-need-help-with-figuring-out-why-my-website-isnt-tracking-sales?hl=en"],
        ],
      },
      {
        question: "Why did conversions change after adding a consent banner?",
        answer:
          "Consent settings can change whether tags run and what data is available for reporting. Check that the consent platform updates the correct consent states and that tags respond as intended.",
        sources: [
          ["Google Analytics Community: Conversions changed after a consent rollout", "https://support.google.com/analytics/thread/481531012/ga4-google-ads-conversions-down-30-after-onetrust-consent-rollout-on-shopify?hl=en"],
          ["Simo Ahava: Basic Consent Mode guide", "https://www.simoahava.com/analytics/basic-consent-mode-the-guide/"],
        ],
      },
      {
        question: "Why does a page show as 'Page Not Found' in my reports?",
        answer:
          "Compare the page path and title being collected with the site's actual URLs, then check whether redirects, query parameters, or a not-found template are being measured as expected.",
        sources: [
          ["Google Analytics Community: Page Not Found in top pages", "https://support.google.com/analytics/thread/481864710/how-do-i-determine-the-url-that-is-being-input-when-my-top-pages-screens-says-page-not-found?hl=en"],
          ["Google: About events and page views", "https://support.google.com/analytics/answer/9322688?hl=en"],
        ],
      },
      {
        question: "How do I mark an event as a key event?",
        answer:
          "Choose the event that represents an important outcome and mark it as a key event in the GA4 property. Confirm the event is being collected before relying on it in reports.",
        sources: [
          ["Google: About events", "https://support.google.com/analytics/answer/9322688?hl=en"],
          ["Google Analytics Community: Conversions changed after a consent rollout", "https://support.google.com/analytics/thread/481531012/ga4-google-ads-conversions-down-30-after-onetrust-consent-rollout-on-shopify?hl=en"],
        ],
      },
    ],
  },
  {
    id: "google-tag-manager",
    path: "/resources/google-tag-manager",
    number: "02",
    name: "Google Tag Manager",
    shortName: "GTM",
    title: "Google Tag Manager FAQs & Guides | Attriato",
    description:
      "Practical Google Tag Manager answers with Google support, Simo Ahava and Analytics Mania references, community examples, and video tutorials.",
    intro:
      "Get help with containers, tags, triggers, variables, consent, preview mode, and releases, with references from Google and experienced GTM practitioners.",
    communityUrl: "https://support.google.com/tagmanager/threads",
    videos: [
      {
        title: "Google Tag Manager Tutorial for Beginners (2025)",
        creator: "Analytics Mania",
        videoId: "JeFPvUehQ-E",
      },
      {
        title: "Google Tag Manager Tutorial for Beginners (2026)",
        creator: "Analytics Mania",
        videoId: "hc4EOTiCpA4",
      },
      {
        title: "Preview the Workspace",
        creator: "Google Tag Manager",
        videoId: "c2YRhGT4sqY",
      },
      {
        title: "Add the Google Tag to Your Website",
        creator: "Google Tag Manager",
        videoId: "F8_sbW63sH0",
      },
    ],
    questions: [
      {
        question: "How do I get started with Google Tag Manager?",
        answer:
          "Create a Tag Manager account and a web container for your site, then install the container code. A single website normally uses one web container across its pages.",
        sources: [
          ["Google: Create a Tag Manager account and container", "https://support.google.com/tagmanager/answer/14842164?hl=en"],
          ["Analytics Mania: Google Tag Manager beginner course", "https://www.youtube.com/watch?v=JeFPvUehQ-E"],
        ],
      },
      {
        question: "Why isn't my tag firing?",
        answer:
          "Preview the workspace and inspect the event timeline in Tag Assistant. Check the container, trigger conditions, consent state, and browser settings.",
        sources: [
          ["Google: Preview and debug containers", "https://support.google.com/tagmanager/answer/6107056?hl=en"],
          ["Analytics Mania: Fix GTM Preview Mode problems", "https://www.analyticsmania.com/post/google-tag-manager-preview-mode-not-working/"],
          ["Simo Ahava: Basic Consent Mode guide", "https://www.simoahava.com/analytics/basic-consent-mode-the-guide/"],
          ["Tag Manager Community: Tag Assistant reports no hits", "https://support.google.com/tagmanager/thread/480648729/ga4-tag-fires-in-tag-assistant-on-blogger-but-hits-sent-shows-no-hits-were-sent-by-this-tag?hl=en"],
        ],
      },
      {
        question: "What are tags, triggers, and variables?",
        answer:
          "Tags send data to tools, triggers decide when a tag runs, and variables provide values that tags and triggers can use. Test the combination in Preview mode before publishing.",
        sources: [
          ["Google: Create a Tag Manager account and container", "https://support.google.com/tagmanager/answer/14842164?hl=en"],
          ["Simo Ahava: The Data Layer", "https://www.simoahava.com/analytics/data-layer/"],
          ["Simo Ahava: Settings variables for GA4 in GTM", "https://www.simoahava.com/analytics/settings-variables-for-ga4-in-google-tag-manager/"],
        ],
      },
      {
        question: "Should I publish a container as soon as I finish editing?",
        answer:
          "Test changes in Preview mode first. When they behave as expected, publish a named version with a useful description so the change can be reviewed or restored later.",
        sources: [
          ["Google: Preview and debug containers", "https://support.google.com/tagmanager/answer/6107056?hl=en"],
          ["Google: Publish, versions, and approvals", "https://support.google.com/tagmanager/answer/6107163?hl=en"],
          ["Simo Ahava: Automatically generate version information in GTM", "https://www.simoahava.com/gtmtips/automatically-generate-version-information-in-gtm/"],
        ],
      },
      {
        question: "What should I check if Tag Assistant won't connect?",
        answer:
          "Confirm the correct container is installed and use the same browser session to preview. Browser extensions, cookies, consent tools, and site security settings can interfere with the connection.",
        sources: [
          ["Google: Preview and debug containers", "https://support.google.com/tagmanager/answer/6107056?hl=en"],
          ["Analytics Mania: Fix GTM Preview Mode problems", "https://www.analyticsmania.com/post/google-tag-manager-preview-mode-not-working/"],
        ],
      },
      {
        question: "What is the data layer, and when should I use it?",
        answer:
          "The data layer is a structured way for a site to provide information and events to Tag Manager. Use it when tags need reliable business data that is not safely available from page elements alone.",
        sources: [
          ["Google: Tag Manager help", "https://support.google.com/tagmanager/?hl=en"],
          ["Simo Ahava: The Data Layer", "https://www.simoahava.com/analytics/data-layer/"],
        ],
      },
      {
        question: "Can consent settings prevent a tag from firing?",
        answer:
          "Yes. Consent-aware tags and additional consent checks can hold or change tag behavior until the required consent state is present. Verify both the consent update and the tag's consent configuration.",
        sources: [
          ["Google: Tag Manager help", "https://support.google.com/tagmanager/?hl=en"],
          ["Simo Ahava: Basic Consent Mode guide", "https://www.simoahava.com/analytics/basic-consent-mode-the-guide/"],
        ],
      },
      {
        question: "How do I give a teammate access to a GTM container?",
        answer:
          "Add the teammate's Google account in Tag Manager user management and grant only the account and container permissions they need.",
        sources: [
          ["Google: Add or remove users in Tag Manager", "https://support.google.com/tagmanager/answer/6107011?hl=en"],
          ["Tag Manager Community", "https://support.google.com/tagmanager/threads"],
        ],
      },
      {
        question: "How do I configure GA4 event parameters in GTM?",
        answer:
          "Create a Google Analytics: GA4 Event tag, set the event name and parameters, and use variables to supply values. Test the event in Preview and GA4 DebugView.",
        sources: [
          ["Google: Google tag settings variables", "https://support.google.com/tagmanager/answer/13438166?hl=en"],
          ["Simo Ahava: Settings variables for GA4 in GTM", "https://www.simoahava.com/analytics/settings-variables-for-ga4-in-google-tag-manager/"],
        ],
      },
      {
        question: "How do I restore a previous container version?",
        answer:
          "Open the container's Versions area, select the version you need, and restore it to a workspace before publishing. Review the changes before making them live.",
        sources: [
          ["Google: Publish, versions, and approvals", "https://support.google.com/tagmanager/answer/6107163?hl=en"],
          ["Simo Ahava: Automatically generate version information in GTM", "https://www.simoahava.com/gtmtips/automatically-generate-version-information-in-gtm/"],
        ],
      },
    ],
  },
  {
    id: "looker-studio",
    path: "/resources/looker-studio",
    number: "03",
    name: "Looker Studio",
    shortName: "Looker Studio",
    title: "Looker Studio FAQs & Reporting Guides | Attriato",
    description:
      "Practical Looker Studio answers with current Google documentation, independent tutorials, and video walkthroughs.",
    intro:
      "Learn how to connect data, build charts, calculate metrics, blend sources, and share reports using Google's current Looker Studio documentation.",
    documentationUrl: "https://docs.cloud.google.com/data-studio",
    relatedSources: [
      [
        "Analytics Mania: Looker Studio tutorial for Google Analytics 4",
        "https://www.analyticsmania.com/post/looker-studio-tutorial-for-google-analytics-4/",
      ],
    ],
    videos: [
      {
        title: "Looker Studio Tutorial for Beginners",
        creator: "Loves Data",
        videoId: "Coe_f79Xc2o",
      },
      {
        title: "Looker Studio (formerly Google Data Studio) Complete Tutorial",
        creator: "Porter Metrics",
        videoId: "YemkRaFy5VI",
      },
      {
        title: "Visualize Data with Looker Studio",
        creator: "Google Cloud Tech",
        videoId: "roD6IiEhA9c",
      },
      {
        title: "Calculated Fields in Looker Studio",
        creator: "Google Cloud",
        videoId: "suAa8QtPBJY",
      },
    ],
    questions: [
      {
        question: "How do I connect a data source to a report?",
        answer:
          "Create or open a report, choose Connect to data, select a connector, and authorize access if prompted. You can also add a data source you already have permission to use.",
        sources: [
          ["Google: Data Studio quick start guide", "https://docs.cloud.google.com/data-studio/quick-start-guide.md.txt"],
          ["Google: About data sources", "https://docs.cloud.google.com/data-studio/data-source.md.txt"],
        ],
      },
      {
        question: "Why can't a teammate edit my report?",
        answer:
          "Check the report's sharing permissions. View access does not include editing; the owner can grant edit access or, when allowed, let viewers make a copy.",
        sources: [
          ["Google: Data Studio quick start guide", "https://docs.cloud.google.com/data-studio/quick-start-guide.md.txt"],
          ["Google Data Studio documentation", "https://docs.cloud.google.com/data-studio"],
        ],
      },
      {
        question: "What is the difference between an embedded and reusable data source?",
        answer:
          "An embedded data source belongs to one report. A reusable data source can be used across reports, helping teams maintain a consistent data model.",
        sources: [
          ["Google: About data sources", "https://docs.cloud.google.com/data-studio/data-source.md.txt"],
          ["Google Data Studio documentation", "https://docs.cloud.google.com/data-studio"],
        ],
      },
      {
        question: "How do I create a calculated field?",
        answer:
          "In the data source or report editor, add a field and write a formula using available dimensions, metrics, and supported functions. Check the field's type and aggregation.",
        sources: [
          ["Google: About calculated fields", "https://docs.cloud.google.com/data-studio/about-calculated-fields.md.txt"],
          ["Google: Function list", "https://docs.cloud.google.com/data-studio/function-list.md.txt"],
        ],
      },
      {
        question: "How can I combine data from two sources?",
        answer:
          "Use data blending to join sources on shared dimensions, then validate the join keys, date ranges, and metric aggregation to avoid unexpected totals.",
        sources: [
          ["Google Data Studio documentation", "https://docs.cloud.google.com/data-studio"],
          ["Google: About data sources", "https://docs.cloud.google.com/data-studio/data-source.md.txt"],
        ],
      },
      {
        question: "How do I add a date range or filter control?",
        answer:
          "Add a control from the report toolbar and configure the dimension or date range it should affect. Test it in view mode and check whether charts use the intended data source.",
        sources: [
          ["Google: Data Studio quick start guide", "https://docs.cloud.google.com/data-studio/quick-start-guide.md.txt"],
          ["Google Data Studio documentation", "https://docs.cloud.google.com/data-studio"],
        ],
      },
      {
        question: "Why is my report showing stale or missing data?",
        answer:
          "Check that the data source connection and credentials are valid, the report uses the intended date range, and the connector has refreshed its data.",
        sources: [
          ["Google: About data sources", "https://docs.cloud.google.com/data-studio/data-source.md.txt"],
          ["Google Data Studio documentation", "https://docs.cloud.google.com/data-studio"],
        ],
      },
      {
        question: "How do I share or export a Looker Studio report?",
        answer:
          "Use the report's sharing options to grant access to specific people or groups. Review the data credentials and permissions before sharing or exporting.",
        sources: [
          ["Google: Data Studio quick start guide", "https://docs.cloud.google.com/data-studio/quick-start-guide.md.txt"],
          ["Google Data Studio documentation", "https://docs.cloud.google.com/data-studio"],
        ],
      },
      {
        question: "How do I copy a report template without changing the original?",
        answer:
          "If the owner allows copies, use Make a copy and select or create data sources for the new report. Confirm that the copied report points to the correct data.",
        sources: [
          ["Google: Data Studio quick start guide", "https://docs.cloud.google.com/data-studio/quick-start-guide.md.txt"],
          ["Google: About data sources", "https://docs.cloud.google.com/data-studio/data-source.md.txt"],
        ],
      },
      {
        question: "Which Google Analytics data can I use in Looker Studio?",
        answer:
          "Connect using the Google Analytics connector and select an authorized GA4 property. Review available dimensions and metrics and make sure they support the report's questions.",
        sources: [
          ["Google: Data Studio quick start guide", "https://docs.cloud.google.com/data-studio/quick-start-guide.md.txt"],
          ["Google Data Studio documentation", "https://docs.cloud.google.com/data-studio"],
        ],
      },
    ],
  },
];

function assertArticleVideos(question, videos) {
  if (!Array.isArray(videos) || videos.length < 2) {
    throw new Error(`Missing multiple-channel video recommendations for: ${question}`);
  }

  const videoIds = new Set();
  const channels = new Set();

  for (const video of videos) {
    if (
      !video.title ||
      !video.creator ||
      !video.channelUrl ||
      !/^[A-Za-z0-9_-]{11}$/.test(video.videoId || "") ||
      videoIds.has(video.videoId) ||
      channels.has(video.channelUrl.toLowerCase())
    ) {
      throw new Error(`Invalid or duplicate video recommendations for: ${question}`);
    }

    videoIds.add(video.videoId);
    channels.add(video.channelUrl.toLowerCase());
  }

  return videos;
}

export function mergeGeneratedResourceArticles(topics, articles) {
  const mergedTopics = topics.map((topic) => ({
    ...topic,
    questions: [
      ...topic.questions.map((question) => ({
        ...question,
        videos: assertArticleVideos(
          question.question,
          RESOURCE_ARTICLE_VIDEOS[question.question],
        ),
      })),
      ...articles.filter((article) => article.topicId === topic.id).map(
        ({ question, answer, sources, videos }) => ({
          question,
          answer,
          sources,
          videos: assertArticleVideos(question, videos),
        }),
      ),
    ],
  }));

  const usedVideoIds = new Set();

  for (const topic of mergedTopics) {
    for (const question of topic.questions) {
      for (const video of question.videos) {
        if (usedVideoIds.has(video.videoId)) {
          throw new Error(`A video is assigned to multiple articles: ${video.videoId}`);
        }

        usedVideoIds.add(video.videoId);
      }
    }
  }

  return mergedTopics;
}

export const RESOURCE_TOPICS = mergeGeneratedResourceArticles(
  BASE_RESOURCE_TOPICS,
  GENERATED_RESOURCE_ARTICLES,
);
