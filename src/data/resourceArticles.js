import { GENERATED_RESOURCE_ARTICLES } from "./generatedResourceArticles.js";

export function slugifyResourceQuestion(question) {
  return question
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function legacySlugifyResourceQuestion(question) {
  return question
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const BASE_RESOURCE_ARTICLE_CONTENT = {
  "Why aren't my GA4 events showing up in reports?": {
    summary:
      "Trace missing GA4 events from collection through processing, and check the property, filters, date range, and reporting delay.",
    overview:
      "A missing event can mean it was never sent, was sent to a different property, or has not yet been processed into a standard report. Realtime and DebugView help separate collection problems from reporting delays.",
    steps: [
      "Open the correct GA4 property and use Realtime while performing the action on your site. Look for the event name, not only the active user.",
      "If it is absent, inspect the Google tag or GTM preview session and confirm that the event tag fires with the expected measurement ID.",
      "If it appears in Realtime, open DebugView for a test session and verify its name and parameters. Standard reports may take 24–48 hours to reflect new data.",
      "Check the report date range, comparisons, and property data filters. Internal-traffic or developer-traffic filters can exclude data from reports.",
    ],
    checks: [
      "Do not send test events to a production property if your team excludes developer traffic.",
      "Avoid renaming events just to make them appear; first verify the collected event name and destination property.",
    ],
  },
  "How do I install Google Analytics on my website?": {
    summary:
      "Create a GA4 web data stream, install its Google tag directly or through GTM, then verify that page views reach the intended property.",
    overview:
      "A GA4 property receives website data through a web data stream and its measurement ID. The Google tag can be installed in the site's code or deployed with Google Tag Manager; choose one controlled implementation to avoid duplicate page views.",
    steps: [
      "In Analytics, create or select a property, then add a Web data stream for the canonical website URL.",
      "Copy the stream's measurement ID. Install the Google tag using Google's instructions, or create a Google tag in GTM and configure it with that ID.",
      "Publish code or the GTM container only after testing on the site. Check that the tag loads on the pages you intend to measure.",
      "Visit the site and confirm activity in Realtime. Use Tag Assistant or GTM Preview to diagnose a missing or duplicated tag.",
    ],
    checks: [
      "Use the same production measurement ID across the pages belonging to that property.",
      "Check for an existing CMS integration, hard-coded tag, or other container before installing a second copy.",
    ],
  },
  "What is the difference between an event and a key event?": {
    summary:
      "An event records an interaction; a key event is an event you designate as important to a business outcome in GA4.",
    overview:
      "GA4 uses events to describe activity such as page views, form submissions, and purchases. Marking an event as a key event highlights that outcome in reporting and integrations; it does not create or collect the event for you.",
    steps: [
      "Decide which measurable action represents a meaningful outcome, such as a completed purchase or qualified lead submission.",
      "Confirm that the event fires once at the intended point and that its event name and useful parameters are consistent.",
      "In the GA4 Events area, mark the existing event as a key event. In some interfaces, you can also create a key event from an existing event name.",
      "Trigger a test and verify the event in Realtime or DebugView before using key-event totals for decisions.",
    ],
    checks: [
      "Do not mark every interaction as a key event; prioritize outcomes that matter to the business.",
      "A key event designation does not backfill data from before the event was collected or designated.",
    ],
  },
  "How can I test whether GA4 is collecting the right data?": {
    summary:
      "Test a real browser session with Realtime and DebugView, checking event names, parameters, and the destination property.",
    overview:
      "A useful validation checks both that data arrives and that it describes the interaction correctly. Realtime gives a quick collection signal; DebugView provides a more detailed event sequence for a debug-enabled test device.",
    steps: [
      "Open the correct property and start Realtime. Use a fresh browser session to perform one clearly identifiable test action.",
      "If you use GTM, connect Preview and follow the event timeline. Confirm the intended tag fired once and sent data to the correct measurement ID.",
      "Enable debug mode for the test device through Tag Assistant or the supported tag configuration, then inspect DebugView.",
      "Open each event and verify its name, timestamp, and expected parameters. Compare values with the source page or data layer.",
      "Repeat the test for important journeys, including consent acceptance or rejection where relevant.",
    ],
    checks: [
      "Exclude or label internal test traffic so validation does not contaminate production analysis.",
      "A browser extension or consent choice can block collection; test in the same conditions as real users.",
    ],
  },
  "Why do GA4 and Universal Analytics report different numbers?": {
    summary:
      "GA4 and Universal Analytics use different data models and counting methods, so compare equivalent events, scopes, filters, and time periods.",
    overview:
      "GA4 is event-based, while Universal Analytics used a different session and hit model. Differences in identity, session boundaries, attribution, event definitions, consent, and processing mean historical totals are not expected to match automatically.",
    steps: [
      "Choose one metric and define it precisely in both systems. For example, compare purchases to purchases, not all events to sessions.",
      "Align the property time zone, date range, filters, internal-traffic rules, and any reporting identity settings that can be aligned.",
      "Check implementation parity: confirm the same pages and outcomes are tagged and that GA4 events are not duplicated or omitted.",
      "Compare smaller slices, such as one day or one traffic source, then inspect event-level differences before looking at totals.",
    ],
    checks: [
      "Document known definition changes; do not apply a blanket multiplier to make the systems appear equal.",
      "Universal Analytics properties have been sunset; use historical exports or reports where available for legacy comparisons.",
    ],
  },
  "What does Enhanced Measurement track automatically?": {
    summary:
      "Enhanced Measurement can collect supported page and interaction events automatically; review each setting and validate its behavior before relying on it.",
    overview:
      "Enhanced Measurement is configured on a GA4 web data stream. Depending on the enabled options and site implementation, it can collect page views, scrolls, outbound clicks, site search, form interactions, and embedded-video engagement.",
    steps: [
      "Open the web data stream settings and review the Enhanced Measurement options individually.",
      "Enable only interactions that fit the site's design and measurement plan; check Google's current documentation for the exact event names and conditions.",
      "Use DebugView or Realtime while testing a representative page, link, search, form, or supported video interaction.",
      "If you also send equivalent events through GTM or custom code, disable one implementation or otherwise prevent duplicate measurement.",
    ],
    checks: [
      "Custom-coded elements, single-page applications, and third-party embeds may not behave like standard links or forms.",
      "Never send personally identifiable information in page URLs, search terms, form fields, or event parameters.",
    ],
  },
  "How do I measure visitors across multiple domains?": {
    summary:
      "Configure GA4 cross-domain measurement for every domain in one journey and test that link decoration preserves the same user journey.",
    overview:
      "Cross-domain measurement helps GA4 recognize navigation between related domains as part of the same journey instead of starting a separate referral session. The domains must send data to the same GA4 property.",
    steps: [
      "List the domains that users actually cross during the journey, including checkout or booking domains you control.",
      "In the GA4 web data stream, configure cross-domain measurement with those domains and save the changes.",
      "Open the journey in a test browser and click through between domains. Check that the destination URL receives the linker parameter when appropriate.",
      "Use DebugView and acquisition reports to confirm the same journey is measured without an unexpected self-referral.",
    ],
    checks: [
      "Cross-domain linking requires the destination domain to use the same GA4 property and support the measurement setup.",
      "Do not add unrelated domains or third-party sites that are not part of the controlled user journey.",
    ],
  },
  "Why did conversions change after adding a consent banner?": {
    summary:
      "A consent rollout can change whether measurement tags run and which signals are available; audit consent defaults, updates, and tag behavior.",
    overview:
      "Consent settings affect analytics and advertising storage behavior. A change in the banner, consent mode, tag sequencing, or user choices can alter observed events and modeled reporting, so compare the implementation and the reporting window before attributing the entire change to user behavior.",
    steps: [
      "Record the rollout date, affected regions, banner configuration, and the consent states your implementation is expected to use.",
      "Use Tag Assistant to inspect the default consent state before a choice and the update after accept, reject, or preference changes.",
      "Confirm GA4 and advertising tags respond to the intended states, and that the consent platform signals updates on every relevant page.",
      "Compare like-for-like periods and segments, while checking tag errors, event volume, traffic mix, and key-event definitions.",
    ],
    checks: [
      "Consent requirements vary by jurisdiction and business context; have the policy and implementation reviewed appropriately.",
      "Do not bypass a user's choice to recover measurement volume. Follow Google's current Consent Mode documentation.",
    ],
  },
  "Why does a page show as 'Page Not Found' in my reports?": {
    summary:
      "Inspect the page path, page title, and page_view timing to find whether the reported value comes from a 404 template, redirect, or SPA route.",
    overview:
      "A report label such as “Page Not Found” may be a page title rather than the URL itself. GA4 records values provided by the site and tag, so inspect the actual page_location, page_title, and event sequence to find their source.",
    steps: [
      "Open an Exploration or event detail that includes page_location and page_title, then identify the affected path and date.",
      "Load that URL and confirm whether it returns a real not-found response, redirects, or renders a custom 404 page.",
      "For single-page applications, check that route changes send one page_view with the updated URL and title.",
      "Review GTM or site code for hard-coded titles, duplicate history-change tracking, or page_view events firing before the route updates.",
    ],
    checks: [
      "A not-found page can be a valid user journey; track it deliberately rather than simply filtering it out.",
      "Avoid sending sensitive query-string values in page_location.",
    ],
  },
  "How do I mark an event as a key event?": {
    summary:
      "First confirm that GA4 collects the event, then designate that event name as a key event in the property settings.",
    overview:
      "Key events identify the interactions your organization considers important. The setting applies to the event name in the property; it does not repair an event that is missing, duplicated, or incorrectly named.",
    steps: [
      "Open the Events report or DebugView and confirm the exact event name is arriving in the intended GA4 property.",
      "Review whether the event represents a meaningful outcome and whether it fires at the correct point in the user journey.",
      "In Admin or the Events area, locate the event and choose the option to mark it as a key event. Labels may differ as the interface changes.",
      "Trigger a test after saving, then verify the event and key-event reporting after processing.",
    ],
    checks: [
      "Historical data is not retroactively changed by marking an event as a key event.",
      "Use separate, clearly named events for outcomes that need distinct reporting.",
    ],
  },
  "How do I get started with Google Tag Manager?": {
    summary:
      "Create a GTM account and web container, install the container snippet, test your first tags in Preview, and publish a reviewed version.",
    overview:
      "A web container is the workspace for tags that run on a website. Plan ownership and access before deployment, and coordinate installation with whoever manages the site's code or CMS.",
    steps: [
      "Create or select a Tag Manager account for the organization, then create a web container for the site.",
      "Copy both parts of the installation snippet and add them to the locations specified by Google's instructions, or use a supported CMS integration.",
      "Create a workspace change for the tag you need. Configure its trigger and variables instead of pasting unreviewed scripts into production.",
      "Use Preview to test on the live or staging site, inspect the event timeline, then publish a named version with a clear change description.",
    ],
    checks: [
      "Check for an existing container before adding another; multiple containers can cause duplicated tags or conflicting ownership.",
      "Keep at least two trusted administrators and grant other users only the access they need.",
    ],
  },
  "Why isn't my tag firing?": {
    summary:
      "Use GTM Preview and Tag Assistant to identify whether the tag, trigger conditions, consent requirements, or container installation is blocking execution.",
    overview:
      "A tag fires only when the correct container is loaded, an event reaches GTM, trigger conditions match, and consent or exception rules permit it. Preview mode narrows down which condition is failing.",
    steps: [
      "Connect Preview to the exact page and environment where the issue occurs; confirm Tag Assistant is connected to the expected container ID.",
      "Select the event when you expected the tag to fire. Check whether the tag appears under Tags Fired or Tags Not Fired.",
      "Open the tag's trigger details and compare each condition with the event values shown in the preview timeline.",
      "Inspect consent requirements, blocking triggers, exceptions, and the tag's configuration values. Correct one cause at a time and retest.",
      "After a successful test, submit and publish the reviewed workspace version.",
    ],
    checks: [
      "Ad blockers, browser privacy settings, CSP rules, and consent choices can affect browser-side tags.",
      "A fired tag in Preview does not guarantee a request was accepted by the destination; verify in that platform too.",
    ],
  },
  "What are tags, triggers, and variables?": {
    summary:
      "Tags send data or load tools, triggers determine when tags run, and variables supply values used by tags and trigger rules.",
    overview:
      "These three building blocks work together: a trigger listens for an event, variables expose event or page values, and a tag performs an action when the trigger matches. Keeping each role clear makes containers easier to test and maintain.",
    steps: [
      "Define the business event you need to measure, such as a successful form submission, and identify a reliable signal for it.",
      "Create variables for values the tag needs, such as an event name, form identifier, or data-layer parameter.",
      "Create a trigger that matches only the intended event and conditions; avoid broad click triggers when a success event is available.",
      "Configure the tag with the destination and required fields, then use Preview to inspect variables and verify the tag fires once.",
    ],
    checks: [
      "Use descriptive names and document assumptions so another maintainer can understand the setup.",
      "Do not expose sensitive form values or personal data in variables sent to analytics tools.",
    ],
  },
  "Should I publish a container as soon as I finish editing?": {
    summary:
      "No. Validate changes in Preview, review their impact, then publish a clearly named version so you can audit or restore the release.",
    overview:
      "Publishing makes a container version live for site visitors. A small test and a clear release record reduce the risk of duplicate tracking, broken tags, or undocumented production changes.",
    steps: [
      "Review the workspace summary and inspect each changed tag, trigger, and variable.",
      "Connect Preview to representative pages and test the expected behavior, including negative cases where the tag should not fire.",
      "Ask a second reviewer to check high-impact tags, consent behavior, and changes that affect conversions or advertising.",
      "Submit a version with a descriptive name and notes, then publish it to the correct environment.",
      "After publishing, verify key requests and events on the live site and retain a rollback plan.",
    ],
    checks: [
      "Use separate workspaces and environments when teams or release processes require isolation.",
      "If a release causes problems, restore a known-good version only after reviewing the differences and dependencies.",
    ],
  },
  "What should I check if Tag Assistant won't connect?": {
    summary:
      "Confirm the correct container is installed, reconnect Preview to the exact page, and check browser, cookie, consent, and security restrictions.",
    overview:
      "Preview connects a Tag Assistant session to a page that loads the selected GTM container. A connection failure can come from an incorrect URL or container, a browser restriction, a redirect, or site security settings.",
    steps: [
      "Start Preview from the correct GTM container and enter the full page URL, including the correct protocol and subdomain.",
      "Check that the page source or Tag Assistant detects the expected GTM container ID and that the container is not blocked by a consent choice.",
      "Allow the preview connection's required cookies and pop-ups for the test, and temporarily test without extensions that block scripts.",
      "Check redirects, cross-domain transitions, CSP rules, and network errors in browser developer tools if the connection still drops.",
      "Retry with a clean browser profile or a staging URL to isolate browser-specific behavior.",
    ],
    checks: [
      "Do not weaken production security headers as a permanent workaround; ask the site administrator to review required policies.",
      "Google's Preview interface can change, so consult the current Tag Assistant help page if the labels differ.",
    ],
  },
  "What is the data layer, and when should I use it?": {
    summary:
      "The data layer is a structured interface for sharing page and business events with GTM; use it for reliable values that are difficult to infer from markup.",
    overview:
      "A data layer carries key-value information and event messages from a site to Tag Manager. It is especially useful for ecommerce details, authenticated state, or form outcomes that should not be guessed from button text or CSS selectors.",
    steps: [
      "Work with the developer to define stable event names and a documented schema for the information GTM needs.",
      "Push the event and its values to the data layer when the underlying action actually occurs, such as after a successful purchase.",
      "Create matching GTM data layer variables and a custom event trigger using the agreed names.",
      "Use Preview to inspect the data layer state at the event and confirm that values are present, correctly typed, and sent once.",
    ],
    checks: [
      "Push ecommerce and other sensitive values only when permitted, and never include unnecessary personal information.",
      "Changing the schema can break tags; coordinate versioning and test changes before publishing.",
    ],
  },
  "Can consent settings prevent a tag from firing?": {
    summary:
      "Yes. Consent requirements and consent-aware tag behavior can block or alter tag execution until the required consent state is present.",
    overview:
      "GTM consent settings can influence whether a tag runs and what storage it may use. A consent platform must set an appropriate default and send updates after the user's choice; tags then need configuration that matches the organization's policy.",
    steps: [
      "Document the required consent categories and the default state before a user makes a choice.",
      "Use Tag Assistant to verify the default consent state is set before relevant tags run and that accept, reject, and preference changes update it.",
      "Review each tag's built-in consent checks and any additional consent requirements configured in GTM.",
      "Test all consent paths on representative pages and inspect whether tags behave as intended.",
    ],
    checks: [
      "Consent implementation must follow applicable laws and the site's policy; technical configuration is not legal advice.",
      "Do not use a tag exception or custom code to defeat a user's consent choice.",
    ],
  },
  "How do I give a teammate access to a GTM container?": {
    summary:
      "Add the teammate's Google account in Tag Manager user management and grant the narrowest account and container permissions needed.",
    overview:
      "GTM separates account-level and container-level permissions. Account access can expose multiple containers, while container access can be limited to a specific implementation.",
    steps: [
      "Open Admin and review whether the teammate needs access to one container or the entire account.",
      "Invite their individual Google account email; avoid shared logins so changes remain attributable.",
      "Choose the appropriate permission level for reading, editing, approving, or publishing. Reserve publishing rights for trusted operators.",
      "Ask the teammate to accept the invitation, then confirm they can access only the intended containers.",
      "Review the access list periodically and remove access when it is no longer required.",
    ],
    checks: [
      "Keep trusted account administrators available to prevent lockout.",
      "Follow your organization's access approval and offboarding process.",
    ],
  },
  "How do I configure GA4 event parameters in GTM?": {
    summary:
      "Create a GA4 event tag with the correct event name, map parameters to GTM variables, and verify values in Preview and GA4 DebugView.",
    overview:
      "Event parameters provide context for an event, such as a form identifier or item category. Define names and value formats consistently, and send only data that is permitted and useful for analysis.",
    steps: [
      "Confirm the event occurs at the correct point and identify the parameter values available in the data layer or page.",
      "Create a Google Analytics: GA4 Event tag (or the current equivalent in your GTM interface) and select the Google tag or measurement destination.",
      "Enter a stable event name and add parameter rows that map parameter names to GTM variables.",
      "Use Preview to confirm the tag fires once and each variable resolves to the expected value.",
      "Check the event in GA4 DebugView. Register a custom dimension or metric only if you need that custom parameter available in standard reporting.",
    ],
    checks: [
      "Respect GA4's naming and collection limits, and avoid sending personally identifiable information.",
      "Custom parameters may not appear in every report automatically; allow for processing and configure reporting definitions where needed.",
    ],
  },
  "How do I restore a previous container version?": {
    summary:
      "Select a known-good GTM version, restore it into a workspace, review the resulting changes, and publish only after testing.",
    overview:
      "GTM keeps published container versions that can be compared and restored. Restoring is a new change to the current workspace; reviewing it first avoids unintentionally removing later fixes or unrelated configuration.",
    steps: [
      "Open the container's Versions area and identify the last known-good version by its name, notes, and timestamp.",
      "Compare that version with the current live version to understand which tags, triggers, and variables would change.",
      "Choose the restore action so the selected version is brought into a workspace for review.",
      "Use Preview on the affected pages and confirm the rollback resolves the issue without breaking current requirements.",
      "Submit and publish a clearly documented version, then validate live behavior.",
    ],
    checks: [
      "A restore does not replace the need to identify the root cause or communicate the rollback to stakeholders.",
      "Check concurrent workspace changes before publishing to avoid overwriting another team's work.",
    ],
  },
  "How do I connect a data source to a report?": {
    summary:
      "Add a connector from the report editor, authorize the account, select the dataset, and verify fields and credentials before building charts.",
    overview:
      "Looker Studio reports use data sources to define a connection and expose fields for charts. Connector availability, credentials, and data access depend on the provider and your account permissions.",
    steps: [
      "Open the report and choose Add data or Connect to data, then select the appropriate Google or partner connector.",
      "Authorize the account that has access to the data and choose the intended property, account, file, or dataset.",
      "Review the data source fields, types, and credential settings before adding it to the report.",
      "Create a simple table or scorecard and compare its date range and totals with the source system.",
    ],
    checks: [
      "Use the least-privileged account that can maintain the report and its connection.",
      "If a connector is missing or fails, check provider permissions, quotas, and Google's current connector documentation.",
    ],
  },
  "Why can't a teammate edit my report?": {
    summary:
      "Check whether the teammate has Editor access to the report and whether organization or data-source permissions restrict collaboration.",
    overview:
      "Viewing and editing are different permissions. A person may also be able to open a report but lack access to its underlying reusable data source or connected data, which can limit what they can change or see.",
    steps: [
      "Open the report's Share settings and check that the teammate's exact Google account is listed.",
      "Grant Editor access if they need to modify the report; use Viewer access for people who only need to consume it.",
      "Check whether link sharing or organization policies prevent the intended permission from being applied.",
      "If they can edit the report but see data errors, review the data source access and credential model separately.",
      "Ask them to reopen the report after the permission change and confirm the correct account is active.",
    ],
    checks: [
      "Grant access to named people or groups instead of making reports public unless public access is explicitly intended.",
      "Sharing a report does not necessarily grant access to the underlying data platform.",
    ],
  },
  "What is the difference between an embedded and reusable data source?": {
    summary:
      "An embedded data source is managed within one report; a reusable data source can be connected to multiple reports and managed centrally.",
    overview:
      "Embedded sources keep a report's configuration close to that report and are useful for self-contained work. Reusable sources can improve consistency across reports, but changes and access need deliberate governance.",
    steps: [
      "Use an embedded source when the connection and field definitions are specific to one report.",
      "Use a reusable source when multiple reports should share the same connector, fields, and maintenance process.",
      "Review who owns the source and how its credentials are managed before sharing reports that depend on it.",
      "If converting or replacing a source, verify field types, calculated fields, chart compatibility, and permissions.",
    ],
    checks: [
      "A reusable source does not automatically make every viewer an authorized user of the underlying data.",
      "Test downstream reports after modifying a shared source because field changes can affect many charts.",
    ],
  },
  "How do I create a calculated field?": {
    summary:
      "Add a calculated field in the report or data source, write a supported formula, and validate its type and aggregation with sample records.",
    overview:
      "Calculated fields derive dimensions or metrics from existing fields using Looker Studio's formula functions. The field's scope determines where it is reusable and which operations or blended data it can use.",
    steps: [
      "Decide whether the formula belongs in one report or should be reused from the data source.",
      "Create the field, give it a clear name, and enter a formula using fields available at that scope.",
      "Check the formula syntax and select the correct data type, such as text, number, or date.",
      "Set or confirm the aggregation for numeric metrics, then test the field in a table with known records.",
      "Compare totals and edge cases against the source system before using the field in scorecards.",
    ],
    checks: [
      "Aggregation changes can alter results; distinguish row-level calculations from aggregated metrics.",
      "Consult the current function reference for supported functions and connector-specific limitations.",
    ],
  },
  "How can I combine data from two sources?": {
    summary:
      "Create a blended data source using shared join dimensions, then validate the join grain, date ranges, and metric aggregation.",
    overview:
      "Blending joins data sets inside a report. A chart's result depends on the join keys and the level of detail on each side; mismatched grain or non-unique keys can duplicate or omit values.",
    steps: [
      "Identify the specific question the combined chart should answer and choose dimensions that exist consistently in both sources.",
      "Create a blend and select the join keys, date range dimensions, and required metrics from each source.",
      "Build a small table using the join keys and compare row counts and totals before creating a summary chart.",
      "Check for duplicate keys, unmatched rows, different time zones, and different definitions of the same metric.",
      "Keep only necessary fields in the blend and document the intended grain and join behavior.",
    ],
    checks: [
      "A blend is not a substitute for a properly modeled warehouse when the logic is complex or reused widely.",
      "Do not assume totals from two systems can be added together without checking their definitions.",
    ],
  },
  "How do I add a date range or filter control?": {
    summary:
      "Insert a date-range or filter control, configure its field and scope, and test that the intended charts respond in view mode.",
    overview:
      "Controls let report viewers change the date window or filter a dimension interactively. Their effect depends on chart data sources, page/report scope, and whether the selected field is available to each chart.",
    steps: [
      "In edit mode, add a date range control or the appropriate filter control from the toolbar.",
      "For a date control, confirm the report's default date range and the date dimension used by each chart.",
      "For a filter control, choose the dimension viewers should filter, such as campaign or region.",
      "Set the control's scope to the intended page or report and check grouping or interaction settings.",
      "Switch to view mode, change the control, and verify which charts update and whether totals remain sensible.",
    ],
    checks: [
      "Charts using incompatible sources or date fields may not respond to the same control.",
      "Make the default range explicit so viewers understand the period represented when they open the report.",
    ],
  },
  "Why is my report showing stale or missing data?": {
    summary:
      "Check source credentials, connector refresh behavior, date ranges, filters, and field errors to isolate stale or missing report data.",
    overview:
      "A report can look stale because the underlying source has not updated, cached results are being displayed, credentials expired, or the report filters out the expected records. Check the connector and source before rebuilding the chart.",
    steps: [
      "Confirm the selected date range includes records that exist in the source system and review page, chart, and control filters.",
      "Open the data source and check its connection status, credentials, field configuration, and any connector error messages.",
      "Compare a simple unfiltered table with the source system using the same time zone and metric definition.",
      "Review the connector's refresh or caching behavior and refresh data where the connector supports it.",
      "If only one chart is wrong, inspect its data source, filters, calculated fields, and blend rather than changing the whole report.",
    ],
    checks: [
      "Some sources update on their own schedules or impose quotas; report refresh cannot make upstream data arrive sooner.",
      "Changing credentials may change who can see data; review sharing settings before applying it.",
    ],
  },
  "How do I share or export a Looker Studio report?": {
    summary:
      "Use the report's Share or download options, grant appropriate viewer access, and check data credentials before distributing the report.",
    overview:
      "Sharing controls who can open or edit a report, while data credentials determine how connected data is accessed. Exporting a PDF creates a snapshot and may not preserve interactive filters or live updates.",
    steps: [
      "Open Share and add specific people or groups with Viewer or Editor access appropriate to their role.",
      "Review link-sharing settings and organization restrictions before copying a link outside your team.",
      "Check whether the data source uses owner or viewer credentials and confirm that this matches your access policy.",
      "For a static copy, use the download/export option and select the pages and format needed.",
      "Open the shared link or exported file as a recipient would to verify the report and data appear as intended.",
    ],
    checks: [
      "A public link can expose report data; do not enable public access unless it is approved.",
      "A PDF export is a point-in-time copy and will not reflect later data or filter changes.",
    ],
  },
  "How do I copy a report template without changing the original?": {
    summary:
      "Use Make a copy when the owner permits it, choose the new report's data sources, and verify the copy before editing or sharing.",
    overview:
      "A copy creates a separate report, but it may still rely on shared or original data sources. Confirm both the report ownership and the data connections so edits do not affect the template and data remains accessible.",
    steps: [
      "Open the template and choose Make a copy. If the option is unavailable, ask the owner to grant copying permission.",
      "Give the copy a distinct name and select replacement or existing data sources when prompted.",
      "Open the copied report and check each page, chart, filter, and calculated field for broken fields or references.",
      "Confirm credentials and access are appropriate for the new owner and intended viewers.",
      "Make edits in the copied report and share its URL, not the original template URL.",
    ],
    checks: [
      "A copied report does not necessarily copy ownership or grant data-platform access.",
      "If changes appear in the original, verify that you edited the copy's URL and not a shared source configuration.",
    ],
  },
  "Which Google Analytics data can I use in Looker Studio?": {
    summary:
      "Connect an authorized GA4 property with the Google Analytics connector and select supported dimensions and metrics for your reporting needs.",
    overview:
      "The Google Analytics connector exposes fields available for the selected GA4 property, subject to connector and API limitations. Field compatibility, cardinality, attribution, and reporting identity can affect what a chart returns.",
    steps: [
      "Add the Google Analytics connector and authorize an account with access to the intended GA4 property.",
      "Choose the property and inspect the available dimensions and metrics in the data source field list.",
      "Build a small validation table with the date, key dimensions, and metrics, then compare it with a GA4 report using equivalent definitions.",
      "Check field compatibility when combining dimensions and metrics; remove incompatible fields or split the question into separate charts.",
      "Document filters, attribution settings, and date ranges so report viewers understand how values are calculated.",
    ],
    checks: [
      "Connector data can differ from GA4 interface reports because of API limits, scope, thresholds, or reporting definitions.",
      "Do not assume every GA4 custom field is immediately available; check its registration, processing, and connector support.",
    ],
  },
};

export const RESOURCE_ARTICLE_CONTENT = {
  ...BASE_RESOURCE_ARTICLE_CONTENT,
  ...Object.fromEntries(
    GENERATED_RESOURCE_ARTICLES.map(({ question, article }) => [question, article]),
  ),
};
