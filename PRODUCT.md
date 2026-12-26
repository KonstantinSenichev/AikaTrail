# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

This repository is the public website for AikaTrail, a native iPhone and iPad app that is developed in a separate repository.

## Users

**Primary:** everyday self-trackers. Individuals who want to see where their own time goes, across study, work, practice, and hobbies. They track for themselves, not for a team or an employer.

Example groups: students splitting study between courses, language learners, writers and researchers, musicians logging practice, and desk workers weighing meetings against focus time.

**On the website** they come to decide whether to get the app, or, as existing users, to find an answer, read the privacy policy, or contact support. The site is also the support and privacy URL in the App Store listing.

## Product Purpose

AikaTrail shows people where their time goes. They pick an activity, start a session, pause for breaks, and stop when done; Insights then shows how the time adds up.

The website succeeds when a visitor understands the app and gets it from the App Store, and when an existing user finds an answer without having to write to support.

## Positioning

Simple to use, private, and offline, in that order:

- **Simple to use:** tap an activity and start. Pause, resume, or stop with one tap.
- **Private:** no account, ads, or analytics. Tracking data is stored on the device and is not sent to the developer.
- **Offline:** tracking works without a connection.

Pricing supports this but does not lead: core tracking is free, and Premium is a one-time purchase with no subscription.

## Operating Context

- Visitors arrive from the App Store listing, search, AI answers, and shared links, on phones and larger screens.
- Links into the page are part of the product: section and question links (`#faq`, `#export`) and gallery links (`#duo`, `#ipad-3`) must keep working, and switching language keeps the visitor's place.
- The main address opens in the browser's first supported language, else English. Chinese opens in Traditional for Taiwan, Hong Kong, and Macau, otherwise in Simplified. Addresses with a language (`/fi/`) never redirect, and the menu's English link (`?lang=en`) stays on English. Nothing is stored.
- The site is updated with app releases. `tools/prepare-images.sh` builds the screenshots from the app repository's App Store captures, except the Lock Screen shot (`10-reminder`): it is captured separately on a plain wallpaper, because the App Store one shows Apple's, and the script keeps the existing images.

## Capabilities and Constraints

**For personal use:** study hours, work hours by project, practice, reading, and hobbies. It is not a payroll, attendance, Pomodoro, or habit app, and the timer only counts up. Each page title starts with the app's name in that language's App Store listing.

**Free:** tracking, activities, tags, and same-name activity groups; Sessions with calendar, search, filters, and sessions added by hand; Day and Week insights and sharing them as images; JSON export; backup and restore; custom day start.

**Premium:** Month, Year, and All time insights; Insights filters; sharing longer periods and filtered views; CSV export; session reminders; and, on iPhone, a Live Activity on the Lock Screen and in the Dynamic Island on supported models.

**Trial and purchase:** an optional 30-day trial that ends without a charge, then a one-time purchase with Family Sharing. When the trial ends, data and settings stay. People who bought the app before it became free have Premium for life.

**Limits to state honestly:** iPhone and iPad only. No sync between devices; backup and restore moves data. Every shared Insights image carries the AikaTrail watermark.

**Website rules (confirmed):**

- Static HTML, CSS, and JavaScript on GitHub Pages, with no build step.
- No third-party requests: no external fonts, scripts, styles, or analytics.
- English, Finnish, Swedish, German, Spanish, Simplified Chinese, Traditional Chinese, Japanese, and Korean pages stay in step, with the same content and localized screenshots. Simplified and Traditional Chinese are two separate translations, never converted from each other. The privacy policy is currently in English only, and the other pages say so where they link to it in the footer.

**Wording rules (confirmed for price):**

- Never state a price; the App Store shows the local one.
- Never call the whole app free. It is free to download and core tracking is free; Premium is a one-time purchase.
- Mark Premium features as Premium wherever they appear.
- Say "tracking works offline", not that the whole app is offline: the trial, purchases, and restoring purchases go through the App Store.

**Terminology:** activity, tag, group, session, Today, Sessions, Insights, Premium, Live Activity. Use the app's own localized labels in each language.

## Brand Commitments

- **Name:** AikaTrail. The full App Store name in English is "AikaTrail: Time Tracker"; each page localizes the descriptor.
- **Voice:** calm, plain, honest, and understated. Short sentences that say what the app does.
- **Origin:** "Made in Finland", by an individual developer.
- **Assets:** the app icon (`images/app-icon.png`) and Apple's localized App Store badges (`images/app-store-badge*.svg`).

## Evidence on Hand

- Localized app screenshots for iPhone, iPhone Duo, and iPad: ten per device and language, in `images/`, with full-size copies in `images/full/`.
- Feature descriptions and answers in `index.html` and its localized versions, and the privacy policy in `privacy.html`.
- The App Store listing: https://apps.apple.com/app/id6830088450

There are no testimonials, ratings, download numbers, press quotes, or case studies in this repository. Do not invent any.

## Product Principles

1. **Simplicity comes first.** Lead with how little it takes to track time, then privacy and offline use.
2. **The site keeps the app's promise.** A page about a private app makes no third-party requests and collects nothing.
3. **Be exact about what is free.** A visitor should never be surprised by what needs Premium.
4. **Every language is a first-class page.** A change is finished when all nine languages have it. A new page also gets a line in `sitemap.xml`.
5. **Show the real app.** Use real screens and true behavior, and claim nothing that is not on hand.

## Accessibility & Inclusion

The target is WCAG 2.2 AA in both light and dark appearance, in all nine languages. This is a target: the current site has not been audited against it.
