import seoImg from "@/assets/blog/seo.webp";
import ppcImg from "@/assets/blog/ppc.webp";
import landingImg from "@/assets/blog/landing.webp";
import contentImg from "@/assets/blog/content.webp";
import analyticsImg from "@/assets/blog/analytics.webp";
import socialImg from "@/assets/blog/social.webp";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  /** Set when the content has really changed; used for sitemap lastmod and dateModified. */
  updated?: string;
  author: string;
  metaTitle: string;
  metaDescription: string;
  /** Optional featured image URL. When omitted, a branded cover is shown. */
  image?: string;
  /** Internal links shown at the end of the post. */
  related?: { label: string; href: string }[];
  body: { heading: string; paragraphs: string[] }[];
}

export const posts: BlogPost[] = [
  {
    slug: "local-seo-checklist",
    image: seoImg,
    title: "The local SEO checklist we run before touching anything else",
    excerpt:
      "Before we chase keywords, we fix the boring things: business listings, service pages and the internal links nobody audits. Here's the exact order we work in.",
    category: "SEO",
    date: "2026-07-28",
    updated: "2026-12-25",
    related: [
      { label: "Our SEO services", href: "/services/seo" },
      { label: "Local SEO case studies", href: "/case-studies/category/local-seo" },
    ],
    author: "Kishan Parmar",
    metaTitle: "Local SEO Checklist for Small Businesses | Race Digital",
    metaDescription:
      "The practical local SEO checklist we run for small businesses: listings, service pages, internal links and the tracking that proves it worked.",
    body: [
      {
        heading: "Start with what already ranks",
        paragraphs: [
          "Most sites we inherit already rank for something useful — it's just buried on page two with a page nobody has touched in three years. We pull Search Console data first and sort by impressions, not clicks. That gap is the cheapest growth in the account.",
          "Fixing an existing page is faster than writing a new one, and it compounds: better titles, tighter intros, one honest FAQ block, and the page moves within weeks.",
        ],
      },
      {
        heading: "Fix the listings nobody owns",
        paragraphs: [
          "Google Business Profile, Bing Places, Apple Business Connect, Yelp, the industry directories — half of them carry an old phone number or a closed address. Every mismatch costs you trust in local packs.",
          "We build one source of truth for name, address, hours and categories, then push it everywhere before we spend anything on content.",
        ],
      },
      {
        heading: "One page per service, written like a human",
        paragraphs: [
          "A single 'Services' page trying to rank for six things will rank for none of them. Split them, give each one a real intro, real proof points, and a real next step.",
          "Then link them to each other from the body copy, not just the footer. Internal links are the most under-used lever on small business sites.",
        ],
      },
    ],
  },
  {
    slug: "cut-wasted-google-ads-spend",
    image: ppcImg,
    title: "Google Ads audit checklist: 10 checks that find wasted spend",
    excerpt:
      "The checks we run on a Google Ads account, in order, and what to do when one fails. You can do most of them yourself in an afternoon.",
    category: "PPC",
    date: "2026-07-12",
    updated: "2026-12-25",
    author: "Ritesh Priyankar",
    metaTitle: "Google Ads Audit Checklist: 10 Checks | Race Digital",
    metaDescription:
      "A 10-step Google Ads audit checklist: conversion tracking, search terms, brand split, Performance Max, locations and budget, with the fix for each problem.",
    related: [
      { label: "Get a free audit of your account", href: "/contact" },
      { label: "Google Ads management", href: "/services/ppc" },
      { label: "Google Ads for UK businesses", href: "/services/google-ads-uk" },
      { label: "How Albionshire cut ad spend by 81%", href: "/case-studies/google-ads-albionshire" },
    ],
    body: [
      {
        heading: "Before you start",
        paragraphs: [
          "Set the date range to the last 90 days, or longer if the account is small. Short ranges make normal ups and downs look like problems.",
          "Work through the checks in order. Tracking comes first, because every other number in the account depends on it.",
        ],
      },
      {
        heading: "1. Is conversion tracking counting the right things?",
        paragraphs: [
          "Open Goals and look at every action marked as primary. These are what Google's bidding works towards. Page views, time on site and button clicks should not be there.",
          "Then test it. Submit your own form or place a test order and check it is counted once. Double counting makes a losing account look profitable.",
          "Fix: keep real leads and sales as primary, and set everything else to secondary.",
        ],
      },
      {
        heading: "2. Are phone calls being counted?",
        paragraphs: [
          "For many service businesses the phone call is the conversion. If calls aren't tracked, the campaigns that drive them look like waste and get cut.",
          "Fix: track calls from ads and from the website, and only count calls longer than a sensible minimum, such as 60 seconds.",
        ],
      },
      {
        heading: "3. What did people actually search for?",
        paragraphs: [
          "Open the search terms report and sort by cost. Read the top 50. You're looking for searches you would never choose to pay for: jobs, free, DIY, other companies' names and services you don't offer.",
          "Fix: add those words as negative keywords, and check again every week. This is often the quickest saving in the account.",
        ],
      },
      {
        heading: "4. Is broad match running without limits?",
        paragraphs: [
          "Broad match can work well when the account has reliable conversion data and a solid negative list. Without them, it spends your budget learning the wrong lesson.",
          "Fix: if you have few conversions, start with exact and phrase match. Add broad match later as a separate test.",
        ],
      },
      {
        heading: "5. Is brand mixed with everything else?",
        paragraphs: [
          "People who search for your business name were probably going to find you anyway. When brand and non-brand sit in one campaign, the average looks great and hides what a new customer really costs.",
          "Fix: put brand in its own campaign and judge non-brand on its own numbers.",
        ],
      },
      {
        heading: "6. Which campaigns have never produced a sale?",
        paragraphs: [
          "List every campaign with its spend and conversions. Look for the ones that have spent several times your target cost per sale with nothing to show for it.",
          "When we looked at Albionshire Diagnostics' account history, two campaigns had spent £1,467 without a single recorded conversion. They were part of a set of 11. We relaunched with 2.",
          "Fix: pause them and move the budget to the campaigns that already sell.",
        ],
      },
      {
        heading: "7. Is Performance Max spending where you think it is?",
        paragraphs: [
          "Performance Max can lean on your brand searches and on cheap display placements, then report a healthy total. Check the channel and search term insights to see where results come from.",
          "Fix: exclude your brand terms if you run a separate brand campaign, and split products by margin or best sellers instead of putting the whole catalogue in one place.",
        ],
      },
      {
        heading: "8. Are your ads showing in the right places?",
        paragraphs: [
          "Check the location settings. The default option includes people who have only shown interest in your area, so a local business can end up paying for clicks from another country.",
          "Fix: switch to people in or regularly in your locations, then check the location report for anything odd.",
        ],
      },
      {
        heading: "9. Do your landing pages match the search?",
        paragraphs: [
          "Click your own top ads on a phone. Does the page repeat what the person searched for? Can you see the price, the proof and the next step without scrolling far? If every ad goes to the homepage, that is your problem.",
          "Fix: give each main service or product group its own page, starting with the one that spends the most.",
        ],
      },
      {
        heading: "10. Has anyone been in the account lately?",
        paragraphs: [
          "Open the change history. If an agency manages the account and there are only a few changes in the last 90 days, ask what you're paying for. Look for work on search terms, ads and budgets, not only automatic changes.",
          "Fix: agree on a weekly routine and ask for a monthly report that says what changed and why.",
        ],
      },
      {
        heading: "What to fix first",
        paragraphs: [
          "Fix tracking before anything else. Then add negative keywords, pause what has never sold, and separate brand from non-brand. Those four steps usually show you what the account is really doing.",
          "After that, give the changes two to four weeks before you judge them. If you'd like a second pair of eyes, we audit accounts for free and you keep the findings.",
        ],
      },
    ],
  },
  {
    slug: "landing-pages-that-convert",
    image: landingImg,
    title: "A landing page is a conversation, not a brochure",
    excerpt:
      "Most pages answer questions nobody asked and skip the three that matter. Here's the structure we use when a campaign has to earn its budget back.",
    category: "Web Design",
    date: "2026-06-30",
    author: "Race Digital Team",
    metaTitle: "Landing Pages That Convert — Structure We Use | Race Digital",
    metaDescription:
      "The landing page structure Race Digital uses for paid campaigns: one promise, proof early, objections handled and a single obvious next step.",
    body: [
      {
        heading: "One promise, above the fold",
        paragraphs: [
          "If a visitor can't repeat your offer back after four seconds, the page has failed. Say the specific thing, to the specific person, in plain language.",
        ],
      },
      {
        heading: "Proof before persuasion",
        paragraphs: [
          "Numbers, names and screenshots beat adjectives. Put one piece of real proof within the first scroll and the rest of the page gets easier to write.",
        ],
      },
      {
        heading: "Handle the objection you're avoiding",
        paragraphs: [
          "Price, timelines, contract length — the thing you'd rather not mention is exactly what stalls the form fill. Answer it and conversion rates move.",
        ],
      },
    ],
  },
  {
    slug: "content-that-earns-links",
    image: contentImg,
    title: "Why most 'link building' fails before the first email",
    excerpt:
      "Outreach doesn't fix weak assets. If the page you're pitching has nothing worth citing, the reply rate tells you exactly that.",
    category: "Content",
    date: "2026-06-14",
    author: "Kishan Parmar",
    metaTitle: "Content That Earns Links — Link Building | Race Digital",
    metaDescription:
      "Why link building campaigns fail, and the kinds of assets — original data, useful tools, honest guides — that editors actually cite.",
    body: [
      {
        heading: "Editors link to information, not opinions",
        paragraphs: [
          "A blog post restating what three other blogs said earns nothing. Original numbers from your own operations, however small, get cited.",
        ],
      },
      {
        heading: "Relevance beats domain rating",
        paragraphs: [
          "One link from a trade publication your buyers read is worth ten from a general-interest site with a nice metric attached.",
        ],
      },
    ],
  },
  {
    slug: "ga4-reporting-that-leadership-reads",
    image: analyticsImg,
    title: "Build the one report your leadership actually opens",
    excerpt:
      "Nobody reads a 40-tab dashboard. We ship a single page: what we spent, what came back, what changed, and what happens next month.",
    category: "Analytics",
    date: "2026-05-29",
    author: "Ritesh Priyankar",
    metaTitle: "GA4 Reporting Leadership Reads — Race Digital",
    metaDescription:
      "How to build a one-page marketing report from GA4: spend, return, what changed and next month's plan — without the dashboard clutter.",
    body: [
      {
        heading: "Four questions, one page",
        paragraphs: [
          "What did we spend, what did it return, what changed since last month, and what are we doing about it. Everything else is an appendix.",
        ],
      },
      {
        heading: "Name the misses out loud",
        paragraphs: [
          "Reports that only show wins stop being believed. We list what underperformed and what we're retiring — it buys credibility for the parts that worked.",
        ],
      },
    ],
  },
  {
    slug: "meta-ads-creative-testing",
    image: socialImg,
    title: "How we test Meta creative without burning the budget",
    excerpt:
      "Three hooks, one offer, a hard stop at the learning threshold. A simple loop beats a clever one you can't repeat every week.",
    category: "Paid Social",
    date: "2026-05-08",
    author: "Ritesh Priyankar",
    metaTitle: "Meta Ads Creative Testing Framework — Race Digital",
    metaDescription:
      "A repeatable Meta ads creative testing loop: three hooks, one offer, clear thresholds and weekly iteration that keeps CPA under control.",
    body: [
      {
        heading: "Test hooks, not colours",
        paragraphs: [
          "The first three seconds carry the result. Change the angle — problem, proof, price — before you change the button shade.",
        ],
      },
      {
        heading: "Decide the kill rule before launch",
        paragraphs: [
          "Write down the spend and the signal that ends the test. Without it, every losing ad gets 'one more day' and the month disappears.",
        ],
      },
    ],
  },
];

export function formatPostDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const WORDS_PER_MINUTE = 200;

export function getReadTime(post: BlogPost) {
  const wordCount = post.body.reduce((total, section) => {
    const headingWords = section.heading.split(/\s+/).filter(Boolean).length;
    const bodyWords = section.paragraphs.reduce(
      (sum, p) => sum + p.split(/\s+/).filter(Boolean).length,
      0,
    );
    return total + headingWords + bodyWords;
  }, 0);
  const minutes = Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE));
  return `${minutes} min read`;
}
