export const GENERATED_RESOURCE_ARTICLES = [
  {
    "topicId": "ga4",
    "week": "2026-12-20",
    "question": "What is the best way to set up GA4 for an e-commerce site?",
    "answer": "To set up GA4 for an e-commerce site, start by creating a new property in the Google Analytics admin section and enabling Enhanced Measurement. Then, set up cross-domain measurement if your site spans multiple domains. Configure your e-commerce events, such as purchase and checkout events, using the Google Tag Manager (GTM) or by manually adding the GA4 tracking code to your site. Ensure that you have the correct data layer setup to track e-commerce events. You can also use the Google Analytics Debugger to verify that your events are being sent correctly. For more information on setting up GA4 for e-commerce, refer to the official Google Analytics documentation and the Analytics Mania guide on tracking events with GA4 and GTM. Be sure to test your setup to ensure that data is being collected accurately. Consider implementing a consent management system to handle user consent for tracking. Check that your e-commerce platform is compatible with GA4 and that you have the necessary permissions to set up and manage GA4. Check the Google Analytics Community for solutions to common issues, such as tracking sales or resolving Realtime user snapshot issues.",
    "article": {
      "summary": "Set up GA4 for e-commerce by creating a property, enabling Enhanced Measurement, and configuring e-commerce events with GTM or manual tracking code setup.",
      "overview": "Setting up Google Analytics 4 (GA4) for an e-commerce site requires careful planning and configuration to ensure accurate data collection. This involves creating a new property, enabling Enhanced Measurement, setting up cross-domain measurement, configuring e-commerce events, and verifying data collection using the Google Analytics Debugger.",
      "steps": [
        "Create a new property in the Google Analytics admin section",
        "Enable Enhanced Measurement for automatic tracking of certain events",
        "Set up cross-domain measurement if your site spans multiple domains",
        "Configure e-commerce events using GTM or manual tracking code setup",
        "Verify data collection using the Google Analytics Debugger"
      ],
      "checks": [
        "Check that your e-commerce platform is compatible with GA4",
        "Check that you have the necessary permissions to set up and manage GA4",
        "Check the Google Analytics Community for solutions to common issues, such as tracking sales or resolving Realtime user snapshot issues"
      ]
    },
    "sources": [
      [
        "Google: Set up Analytics for a website",
        "https://support.google.com/analytics/answer/9304153?hl=en"
      ],
      [
        "Analytics Mania: Track events with GA4 and GTM",
        "https://www.analyticsmania.com/post/how-to-track-events-with-google-analytics-4-and-google-tag-manager/"
      ]
    ],
    "videos": [
      {
        "videoId": "Yqyatmet2_w",
        "title": "How to Set Up GA4 E-commerce Tracking (Complete Guide)",
        "creator": "MeasureSchool",
        "channelUrl": "https://www.youtube.com/@MeasureSchool"
      },
      {
        "videoId": "HkWpdvDYQOY",
        "title": "How to Track Shopify Revenue in Google Analytics 4 (GA4) Correctly",
        "creator": "Ecom Mastery",
        "channelUrl": "https://www.youtube.com/@EcomMasteryYT"
      }
    ],
    "deployedAt": "2026-12-21T16:08:54.851Z"
  },
  {
    "topicId": "google-tag-manager",
    "week": "2026-12-20",
    "question": "How to debug GTM?",
    "answer": "To debug Google Tag Manager (GTM), you can use the built-in Preview mode, which allows you to test and validate your tags before publishing them. According to Google, Preview mode enables you to see the tags that are fired on your website and the data that is sent to Google Analytics (https://support.google.com/tagmanager/answer/6107056?hl=en). Additionally, you can use the Tag Assistant, a Chrome extension that helps you validate and troubleshoot your tags (https://support.google.com/tagmanager/thread/480648729/ga4-tag-fires-in-tag-assistant-on-blogger-but-hits-sent-shows-no-hits-were-sent-by-this-tag?hl=en). You can also check the GTM container version history to see what changes were made and when (https://support.google.com/tagmanager/answer/6107163?hl=en). Furthermore, Simo Ahava provides a comprehensive guide on debugging GTM, including tips on how to use the data layer and settings variables (https://www.simoahava.com/analytics/data-layer/, https://www.simoahava.com/analytics/settings-variables-for-ga4-in-google-tag-manager/).",
    "article": {
      "summary": "Debug GTM using Preview mode, Tag Assistant, and container version history. Check data layer and settings variables.",
      "overview": "Debugging GTM is crucial to ensure that your tags are firing correctly and sending the right data to Google Analytics. By using the built-in Preview mode, Tag Assistant, and container version history, you can identify and fix issues with your tags. Additionally, understanding the data layer and settings variables can help you troubleshoot and optimize your GTM setup.",
      "steps": [
        "Use Preview mode to test and validate your tags",
        "Use Tag Assistant to validate and troubleshoot your tags",
        "Check the GTM container version history to see what changes were made and when",
        "Check the data layer to ensure it is correctly set up and populated",
        "Check the settings variables to ensure they are correctly configured"
      ],
      "checks": [
        "Check that the tag is firing correctly in Preview mode",
        "Check that the data is being sent to Google Analytics correctly",
        "Check the container version history to see if any changes were made that could be causing issues",
        "Check the data layer and settings variables to ensure they are correctly set up and configured"
      ]
    },
    "sources": [
      [
        "Google: Preview and debug containers",
        "https://support.google.com/tagmanager/answer/6107056?hl=en"
      ],
      [
        "Tag Manager Community: Tag Assistant reports no hits",
        "https://support.google.com/tagmanager/thread/480648729/ga4-tag-fires-in-tag-assistant-on-blogger-but-hits-sent-shows-no-hits-were-sent-by-this-tag?hl=en"
      ],
      [
        "Simo Ahava: The Data Layer",
        "https://www.simoahava.com/analytics/data-layer/"
      ],
      [
        "Simo Ahava: Settings variables for GA4 in GTM",
        "https://www.simoahava.com/analytics/settings-variables-for-ga4-in-google-tag-manager/"
      ]
    ],
    "videos": [
      {
        "videoId": "ZU6VEztDo5E",
        "title": "Google Tag Manager Preview and Debug mode | GTM preview mode",
        "creator": "Analytics Mania - Google Analytics & Tag Manager",
        "channelUrl": "https://www.youtube.com/@AnalyticsMania"
      },
      {
        "videoId": "ZRK4ybw2k8A",
        "title": "How to Use Preview Mode in Google Tag Manager | GTM Debug Tutorial #ga4 #googletagmanager #gtm",
        "creator": "digitalriya",
        "channelUrl": "https://www.youtube.com/@digitalriya"
      }
    ],
    "deployedAt": "2026-12-21T16:08:54.851Z"
  },
  {
    "topicId": "looker-studio",
    "week": "2026-12-20",
    "question": "What are the best practices for creating Looker Studio reports?",
    "answer": "To create effective Looker Studio reports, start by defining your reporting goals and identifying the key performance indicators (KPIs) you want to track. Choose a suitable data source, such as Google Analytics, and connect it to your report. Use calculated fields to create custom metrics and dimensions, and apply filters and date ranges to focus on specific data. Organize your report with clear and concise visualizations, and use interactive controls to enable users to explore the data. Regularly review and update your reports to ensure they remain relevant and accurate. For more information, refer to the Google Data Studio documentation and the Analytics Mania Looker Studio tutorial for Google Analytics 4.",
    "article": {
      "summary": "Best practices for creating effective Looker Studio reports, including defining goals and KPIs, choosing data sources, and using calculated fields and filters.",
      "overview": "Looker Studio reports can help you gain insights into your data, but creating effective reports requires careful planning and design. By following best practices, you can create reports that are informative, interactive, and easy to use.",
      "steps": [
        "Define your reporting goals and identify key performance indicators (KPIs)",
        "Choose a suitable data source, such as Google Analytics",
        "Use calculated fields to create custom metrics and dimensions",
        "Apply filters and date ranges to focus on specific data",
        "Organize your report with clear and concise visualizations",
        "Use interactive controls to enable users to explore the data",
        "Regularly review and update your reports to ensure they remain relevant and accurate"
      ],
      "checks": [
        "Verify that your data source is connected correctly and data is up-to-date",
        "Test your report's interactive controls to ensure they are working as expected"
      ]
    },
    "sources": [
      [
        "Google: Data Studio quick start guide",
        "https://docs.cloud.google.com/data-studio/quick-start-guide.md.txt"
      ],
      [
        "Google: About data sources",
        "https://docs.cloud.google.com/data-studio/data-source.md.txt"
      ],
      [
        "Analytics Mania: Looker Studio tutorial for Google Analytics 4",
        "https://www.analyticsmania.com/post/looker-studio-tutorial-for-google-analytics-4/"
      ]
    ],
    "videos": [
      {
        "videoId": "FBuj4n7NCic",
        "title": "How to create automated weekly reports in Looker Studio Full Guide 2026 Step by Step",
        "creator": "How To Solve Pro",
        "channelUrl": "https://www.youtube.com/@HowToSolvePro"
      },
      {
        "videoId": "lturMFtmIsI",
        "title": "Get Started with Looker Studio in 15 Minutes | 2025 Looker Studio Tutorial For Beginners",
        "creator": "Adam Finer - Learn BI",
        "channelUrl": "https://www.youtube.com/@LearnBI"
      }
    ],
    "deployedAt": "2026-12-21T16:08:54.851Z"
  },
  {
    "topicId": "ga4",
    "week": "2026-12-27",
    "question": "How do I set up GA4 for a single-page application?",
    "answer": "Setting up GA4 for a single-page application (SPA) requires additional steps compared to a traditional website. First, ensure you have the GA4 tracking code installed on your website. Then, configure the page_view event to fire on every page change. You can do this by using the gtag.js library and listening for the 'hashchange' event. Additionally, consider using the 'history' library to track page changes. It's also essential to test your setup to ensure that GA4 is collecting the correct data. You can use the DebugView in GA4 to verify that events are being sent correctly. For more information, refer to the official Google Analytics documentation on setting up GA4 for SPAs. You can also find helpful guides on tracking events with GA4 and GTM on Analytics Mania. To ensure accurate tracking, make sure to check that the page_view event is firing on every page change and that the 'page_path' parameter is being set correctly. Also, verify that the 'page_title' parameter is being set correctly to ensure accurate page tracking. Furthermore, consider implementing Enhanced Measurement to automatically track certain events, such as scrolls and video engagement. Lastly, ensure that you have the correct data retention settings in place to comply with any applicable data protection regulations.",
    "article": {
      "summary": "Set up GA4 for a single-page application by installing the tracking code, configuring the page_view event, and testing your setup.",
      "overview": "Setting up GA4 for a single-page application requires careful consideration of how to track page changes and ensure accurate data collection.",
      "steps": [
        "Install the GA4 tracking code on your website",
        "Configure the page_view event to fire on every page change using the gtag.js library and the 'hashchange' event",
        "Use the 'history' library to track page changes",
        "Test your setup using the DebugView in GA4",
        "Implement Enhanced Measurement to automatically track certain events",
        "Ensure correct data retention settings are in place"
      ],
      "checks": [
        "Verify that the page_view event is firing on every page change",
        "Check that the 'page_path' parameter is being set correctly",
        "Verify that the 'page_title' parameter is being set correctly"
      ]
    },
    "sources": [
      [
        "Google: About events",
        "https://support.google.com/analytics/answer/9322688?hl=en"
      ],
      [
        "Analytics Mania: Track events with GA4 and GTM",
        "https://www.analyticsmania.com/post/how-to-track-events-with-google-analytics-4-and-google-tag-manager/"
      ]
    ],
    "videos": [
      {
        "videoId": "BMizfUoY188",
        "title": "Track Single Page Applications with Google Tag Manager and Google Analytics 4 (GA4) (2025)",
        "creator": "Analytics Mania - Google Analytics & Tag Manager",
        "channelUrl": "https://www.youtube.com/@AnalyticsMania"
      },
      {
        "videoId": "b-txJyH2fnY",
        "title": "How to Track Single Page Applications with GA4 & GTM",
        "creator": "Masters Academy Encyclopedias",
        "channelUrl": "https://www.youtube.com/@MastersAcademyEncyclopedias"
      }
    ],
    "deployedAt": "2026-12-28T02:34:31.678Z"
  },
  {
    "topicId": "google-tag-manager",
    "week": "2026-12-27",
    "question": "What is the best way to debug a tag in Google Tag Manager?",
    "answer": "To debug a tag in Google Tag Manager, you can use the built-in Preview and Debug mode. This mode allows you to test and debug your tags in real-time, without affecting your live website. You can access Preview and Debug mode by clicking on the 'Preview' button in the top right corner of the Google Tag Manager interface. Once you are in Preview and Debug mode, you can use the 'Tags' tab to see which tags are firing and when, and the 'Variables' tab to see which variables are being set. You can also use the 'Debug' tab to see detailed information about each tag, including any errors that may have occurred. Additionally, you can use the Tag Assistant to help you debug your tags. The Tag Assistant is a Chrome extension that allows you to see which tags are firing on a webpage and when. You can use the Tag Assistant to identify any issues with your tags and to debug them. For more information on how to use Preview and Debug mode and the Tag Assistant, you can refer to the Google Tag Manager help center and the Tag Manager Community. You can also check the official Google documentation on how to debug tags in Google Tag Manager, as well as independent sources such as Analytics Mania and Simo Ahava's blog.",
    "article": {
      "summary": "Debugging tags in Google Tag Manager can be done using Preview and Debug mode and the Tag Assistant",
      "overview": "Debugging tags in Google Tag Manager is an important step in ensuring that your tags are firing correctly and that your data is accurate. By using Preview and Debug mode and the Tag Assistant, you can identify and fix any issues with your tags, and ensure that your data is accurate and reliable.",
      "steps": [
        "Use Preview and Debug mode to test and debug your tags in real-time",
        "Use the 'Tags' tab to see which tags are firing and when",
        "Use the 'Variables' tab to see which variables are being set",
        "Use the 'Debug' tab to see detailed information about each tag, including any errors that may have occurred",
        "Use the Tag Assistant to help you debug your tags"
      ],
      "checks": [
        "Check that you are in Preview and Debug mode before testing your tags",
        "Check that you have the Tag Assistant installed and enabled in your Chrome browser"
      ]
    },
    "sources": [
      [
        "Google: Preview and debug containers",
        "https://support.google.com/tagmanager/answer/6107056?hl=en"
      ],
      [
        "Analytics Mania: Fix GTM Preview Mode problems",
        "https://www.analyticsmania.com/post/google-tag-manager-preview-mode-not-working/"
      ],
      [
        "Simo Ahava: Basic Consent Mode guide",
        "https://www.simoahava.com/analytics/basic-consent-mode-the-guide/"
      ]
    ],
    "videos": [
      {
        "videoId": "1igvZkIhx9c",
        "title": "10 common Server-side Google Tag Manager mistakes",
        "creator": "Analytics Mania - Google Analytics & Tag Manager",
        "channelUrl": "https://www.youtube.com/@AnalyticsMania"
      },
      {
        "videoId": "uUAKkgQGBT0",
        "title": "Google Tag Manager Debug Console explained - Debugging Google Tag Manager",
        "creator": "MeasureSchool",
        "channelUrl": "https://www.youtube.com/@MeasureSchool"
      }
    ],
    "deployedAt": "2026-12-28T02:34:31.678Z"
  },
  {
    "topicId": "looker-studio",
    "week": "2026-12-27",
    "question": "How do I create a reusable data source?",
    "answer": "To create a reusable data source in Looker Studio, you can follow these steps: First, create a new data source by clicking on the 'Create' button and selecting the data source type. Then, configure the data source settings as desired. Next, click on the 'Save' button to save the data source. After saving, click on the 'Make reusable' button to make the data source reusable. This will allow you to use the data source in multiple reports without having to recreate it each time. For more information, see the Google Data Studio documentation. You can also check the data source settings to ensure they are correct and test the data source to ensure it is working as expected. Additionally, you can check the report settings to ensure the reusable data source is properly connected. According to Google: Data Studio quick start guide, reusable data sources can be used to simplify report creation and reduce errors. Analytics Mania also provides a Looker Studio tutorial for Google Analytics 4 that covers creating reusable data sources.",
    "article": {
      "summary": "Create a reusable data source in Looker Studio to simplify report creation and reduce errors.",
      "overview": "Looker Studio allows users to create reusable data sources, which can be used in multiple reports. This feature simplifies report creation and reduces errors. To create a reusable data source, users can follow a series of steps, including creating a new data source, configuring the settings, saving the data source, and making it reusable. For more information, users can refer to the Google Data Studio documentation or the Analytics Mania Looker Studio tutorial for Google Analytics 4.",
      "steps": [
        "Create a new data source by clicking on the 'Create' button and selecting the data source type.",
        "Configure the data source settings as desired.",
        "Click on the 'Save' button to save the data source.",
        "Click on the 'Make reusable' button to make the data source reusable."
      ],
      "checks": [
        "Check the data source settings to ensure they are correct.",
        "Check the report settings to ensure the reusable data source is properly connected."
      ]
    },
    "sources": [
      [
        "Google: Data Studio quick start guide",
        "https://docs.cloud.google.com/data-studio/quick-start-guide.md.txt"
      ],
      [
        "Analytics Mania: Looker Studio tutorial for Google Analytics 4",
        "https://www.analyticsmania.com/post/looker-studio-tutorial-for-google-analytics-4/"
      ]
    ],
    "videos": [
      {
        "videoId": "39xunWJAi8c",
        "title": "How to make your data sources reusable in Looker Studio?",
        "creator": "Catchr",
        "channelUrl": "https://www.youtube.com/@catchrio"
      },
      {
        "videoId": "e3VKRcyL9YM",
        "title": "Looker Studio Data Connectors & Data Sources",
        "creator": "Growth Learner",
        "channelUrl": "https://www.youtube.com/@GrowthLearner"
      }
    ],
    "deployedAt": "2026-12-28T02:34:31.678Z"
  }
];
