import agfCoverImg from "@/assets/cases/agf-cover.webp";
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
  /** External sources, listed at the end of the post. */
  sources?: { label: string; href: string }[];
  body: BlogSection[];
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
  /** Number the list, for steps. */
  ordered?: boolean;
  table?: { head: string[]; rows: string[][] };
  /** Paragraphs shown after the list or table. */
  after?: string[];
}

export const posts: BlogPost[] = [
  {
    slug: "google-ads-management-cost-uk",
    title: "How much does Google Ads management cost in the UK?",
    excerpt:
      "What UK agencies and freelancers charge in 2026, what the fee should cover, and how to tell whether you can afford it before you sign anything.",
    category: "PPC",
    date: "2026-12-25",
    author: "Race Digital Team",
    metaTitle: "Google Ads Management Cost UK (2026) | Race Digital",
    metaDescription:
      "Google Ads management costs £300 to £800 a month for a small UK account, or 10% to 20% of ad spend. See pricing models, setup fees and a simple budget test.",
    related: [
      { label: "Google Ads management for UK businesses", href: "/services/google-ads-uk" },
      { label: "Run our 10-step Google Ads audit yourself", href: "/blog/cut-wasted-google-ads-spend" },
      { label: "How Albionshire cut ad spend by 81%", href: "/case-studies/google-ads-albionshire" },
      { label: "Get a free audit and a written quote", href: "/contact" },
    ],
    sources: [
      {
        label: "Sayu: Google Ads costs and management fees, UK",
        href: "https://www.sayu.co.uk/blog/how-much-does-google-ads-cost-ad-spend-and-management-fees-explained",
      },
      {
        label: "Praxia: PPC management pricing, UK",
        href: "https://praxia.uk/blog/ppc-management-cost-uk.html",
      },
      {
        label: "TLC Ads: Google Ads agency pricing guide, UK",
        href: "https://tlcads.co.uk/ppc-agency-advice/how-much-does-a-google-ads-agency-cost-in-the-uk-2026-pricing-guide/",
      },
      {
        label: "WiseGuyXL: Google Ads management cost, UK",
        href: "https://wiseguyxl.uk/google-ads-management-cost-uk/",
      },
    ],
    body: [
      {
        heading: "The short answer",
        paragraphs: [
          "For a small UK account, expect to pay roughly £300 to £800 a month for management, or 10% to 20% of your ad spend. Mid-sized accounts usually cost £800 to £2,000 a month. That's the fee only. The money for clicks goes to Google and is separate.",
          "There's no official survey of these prices. We compared the guides UK agencies publish, and they broadly agree. Some set their floor higher, at £500 or £750 a month.",
          "Our own management starts at £200 a month. That's lower than most because our team is in India, and we'd rather tell you that up front.",
        ],
      },
      {
        heading: "What you're paying for",
        paragraphs: [
          "There are up to three costs, and a good quote shows each one separately.",
        ],
        table: {
          head: ["Cost", "Typical UK price", "Paid to"],
          rows: [
            ["Clicks (ad spend)", "Your choice, set by a daily budget", "Google"],
            ["Management, small account", "£300 to £800 a month", "Agency or freelancer"],
            ["Management, mid-sized account", "£800 to £2,000 a month", "Agency"],
            ["Account setup or rebuild", "£0 to £1,000, once", "Agency or freelancer"],
            ["One-off written audit", "£300 to £750, or free from some agencies", "Agency or freelancer"],
          ],
        },
        after: ["Ask whether VAT is included. Many published prices leave it out."],
      },
      {
        heading: "The four ways agencies charge",
        paragraphs: ["The model matters as much as the number, because it shapes what the agency is rewarded for."],
        table: {
          head: ["Model", "Good for", "Watch out for"],
          rows: [
            ["Flat monthly fee", "A cost you can plan around", "Check what happens to the fee when your spend grows"],
            ["Percentage of ad spend", "Larger or seasonal budgets", "The agency earns more when you spend more, even if results don't improve"],
            ["Base fee plus a percentage", "Accounts that are growing", "Ask exactly when the percentage starts"],
            ["Day rate or project", "Audits, setups and one-off fixes", "Nobody is watching the account afterwards"],
          ],
        },
        after: [
          "Percentage deals nearly always have a minimum fee. On a small budget the minimum is what you'll really pay, so ask for it in pounds.",
        ],
      },
      {
        heading: "What the fee looks like next to your ad spend",
        paragraphs: [
          "Here's the same account on two common deals: 15% of spend with a £300 minimum, and a flat £500.",
        ],
        table: {
          head: ["Monthly ad spend", "15%, £300 minimum", "Flat £500"],
          rows: [
            ["£500", "£300 (60% of spend)", "£500 (100% of spend)"],
            ["£1,000", "£300 (30%)", "£500 (50%)"],
            ["£3,000", "£450 (15%)", "£500 (17%)"],
            ["£10,000", "£1,500 (15%)", "£500 (5%)"],
          ],
        },
        after: [
          "Below about £1,000 a month in spend, the fee takes up a large share of the total. If that's you, look for a low flat fee, or pay for a one-off setup and run the account yourself.",
        ],
      },
      {
        heading: "How much should you spend on the ads?",
        paragraphs: [
          "Click prices vary hugely. In November 2026, one UK agency listed Google's figures at £62.39 for \"personal injury solicitor\", £17.34 for \"emergency plumber\", £3.95 for \"roofer near me\" and 57p for \"running shoes\". An average across all of them would tell you nothing.",
          "So start from your own numbers. Look up your main searches in Google's Keyword Planner, then work through this example:",
        ],
        list: [
          "Ad spend of £1,000 at £4 a click buys 250 clicks.",
          "If 5% of those visitors enquire, that's about 12 leads.",
          "Add a £300 management fee and the total is £1,300, or about £108 a lead.",
          "If you win one lead in four, each new customer costs about £430.",
        ],
        after: [
          "Now compare that last figure with the profit you make from a customer, not the sale price. If a customer is worth £150 to you, this doesn't work at any fee. If they're worth £2,000, it probably does.",
        ],
      },
      {
        heading: "What a management fee should include",
        paragraphs: ["Prices only compare fairly when the work is the same. For a monthly fee, we'd expect all of this:"],
        list: [
          "Conversion tracking set up and checked, including phone calls",
          "Search terms reviewed and negative keywords added every week",
          "Bids, budgets and ads adjusted based on leads or sales",
          "New ads tested regularly",
          "A monthly report that says what changed, why, and what happens next",
          "Your account in your name, with full admin access",
        ],
        after: [
          "Landing pages, creative and extra platforms are often charged separately. That's reasonable, as long as you know before you sign.",
        ],
      },
      {
        heading: "Is a cheap fee a false economy?",
        paragraphs: [
          "It can be. If £150 a month buys one look at the account every few weeks, you'll lose more in wasted clicks than you save on the fee.",
          "An expensive fee doesn't guarantee good work either. Before Albionshire Diagnostics came to us, its account had spent £9,978 across 11 campaigns at a 293% return, and two of those campaigns never recorded a sale. We rebuilt it around 2 campaigns, and £1,939 of spend brought in £29,218 of conversion value in three and a half months.",
          "What to ask is simple: how many hours a month will someone spend in my account, and what will they do in the first 30 days? If the answer is vague, the price doesn't matter.",
        ],
      },
      {
        heading: "Seven questions to ask before you sign",
        paragraphs: [],
        list: [
          "What's the total monthly cost, including any minimum fee and VAT?",
          "Is there a setup fee, and what does it cover?",
          "How long is the contract, and how much notice do I give to leave?",
          "Who owns the account and its data if I leave?",
          "Who will actually work on it, and how often?",
          "Do I pay Google directly, or does the money go through you?",
          "Can I see a case study with spend, dates and results?",
        ],
        after: [
          "Walk away if you can't own the account, or if you can't see what's being spent with Google.",
        ],
      },
      {
        heading: "Agency, freelancer or do it yourself?",
        paragraphs: [
          "Do it yourself if you spend under about £500 a month and have a few hours a week to learn. Start with one campaign, exact and phrase match keywords, and working conversion tracking.",
          "A freelancer suits a simple account and usually costs less. The risk is cover: ask what happens when they're ill or on holiday.",
          "An agency makes sense when you also need tracking, landing pages or several campaigns looked after. Whichever you choose, get the account audited first so you know what you're paying someone to fix.",
        ],
      },
    ],
  },
  {
    slug: "google-ad-grants-guide",
    image: agfCoverImg,
    title: "Google Ad Grants: a practical guide for nonprofits",
    excerpt:
      "Who can get up to $10,000 a month in free Google Search ads, how to apply, the rules that get accounts suspended, and what results to expect.",
    category: "PPC",
    date: "2026-12-25",
    author: "Race Digital Team",
    metaTitle: "Google Ad Grants Guide for Nonprofits (2026) | Race Digital",
    metaDescription:
      "Google Ad Grants gives eligible nonprofits up to $10,000 a month in free search ads. Learn who qualifies, how to apply and how to avoid being suspended.",
    related: [
      { label: "Google Ad Grants management", href: "/services/google-ad-grants-nonprofits" },
      {
        label: "How we revived a grant that sat unused for over eight years",
        href: "/case-studies/google-ad-grants-american-go-foundation",
      },
      { label: "Ask us to check your grant account", href: "/contact" },
    ],
    sources: [
      {
        label: "Google: Ad Grants overview",
        href: "https://support.google.com/nonprofits/answer/18865830?hl=en",
      },
      {
        label: "Google: eligibility guidelines",
        href: "https://support.google.com/nonprofits/answer/3215869?hl=en",
      },
      {
        label: "Google: policy compliance guide",
        href: "https://support.google.com/nonprofits/answer/9314402?hl=en",
      },
      {
        label: "Google: account management policy",
        href: "https://support.google.com/nonprofits/answer/117827?hl=en",
      },
      {
        label: "Google: website policy",
        href: "https://support.google.com/nonprofits/answer/1657899?hl=en",
      },
      {
        label: "Google: budgets and bidding",
        href: "https://support.google.com/nonprofits/answer/1332166?hl=en",
      },
    ],
    body: [
      {
        heading: "What Google Ad Grants is",
        paragraphs: [
          "Google Ad Grants gives eligible nonprofits up to US$10,000 a month of advertising on Google Search at no cost. It works out at about $329 a day. You get a normal Google Ads account with the budget already in it, and you don't add a card to pay for the ads.",
          "It comes with limits. The ads are text only and appear on Google Search, so there are no image, video or Shopping ads. The budget is a ceiling, not a promise, and most of the work is in using it well.",
        ],
      },
      {
        heading: "Who can apply",
        paragraphs: [
          "Your organisation must be a registered charity or nonprofit in a country where Google for Nonprofits is available. That includes the US, UK, Canada and Australia. Google's partner, Goodstack, checks your status.",
          "These can't apply:",
        ],
        list: [
          "Government bodies",
          "Hospitals and healthcare organisations, although their charitable foundations can",
          "Schools, colleges and universities, which have a separate Google programme",
        ],
        after: [
          "Have your registration number ready. In the US that's your EIN. In the UK it's your Charity Commission, OSCR or CCNI number, depending on the nation.",
        ],
      },
      {
        heading: "Fix your website before you apply",
        paragraphs: [
          "Google reviews your website as part of the application, and a weak site is a common reason for being turned down. The rejection often doesn't say which page is the problem, so check these first:",
        ],
        list: [
          "You own the domain, and the site sits directly on it",
          "Every page loads over HTTPS",
          "The homepage says plainly what you do and who you help",
          "Your legal name, nonprofit status and registration number are easy to find",
          "No broken links, and pages load quickly on a phone",
          "No Google AdSense or heavy affiliate links",
          "There's something useful to do: donate, volunteer, register or get help",
        ],
      },
      {
        heading: "How to apply, step by step",
        paragraphs: [],
        list: [
          "Request an account at google.com/nonprofits with your registration number.",
          "Wait for verification. Google says most requests take 2 to 14 working days.",
          "In your Google for Nonprofits account, activate Google Ad Grants and submit your website.",
          "Once approved, accept the invitation to your new Ads account.",
          "Set up conversion tracking before you launch your first campaign.",
        ],
        ordered: true,
      },
      {
        heading: "The rules that get accounts suspended",
        paragraphs: [
          "Ad Grants accounts have stricter rules than paid ones, and Google can suspend an account without warning. These are the ones to watch:",
        ],
        table: {
          head: ["Rule", "How to stay safe"],
          rows: [
            ["5% click-through rate each month", "Pause keywords that get lots of views and few clicks. Two months in a row below 5% can get you suspended."],
            ["No single-word keywords", "Use phrases. Your own brand name and some medical conditions are allowed."],
            ["No overly generic keywords", "Avoid terms like \"free videos\" that say nothing about your mission."],
            ["No Quality Score of 1 or 2", "Set an automated rule to pause them."],
            ["Conversion-based Smart Bidding", "Required for accounts created since 22 April 2019. Maximise Conversions is the usual choice."],
            ["Real conversion tracking", "At least one a month, on something that matters. Homepage visits and time on site don't count."],
            ["Account structure", "At least 2 ad groups in each campaign and at least 2 sitelinks."],
            ["Sensible locations", "Only show ads where people can use your services or support you."],
            ["Program survey", "Answer it when Google emails you. Missing it can cost you the account."],
          ],
        },
        after: ["Google updates these rules, so check its policy pages, linked below, before making big changes."],
      },
      {
        heading: "What to advertise first",
        paragraphs: [
          "The grant works best on searches where someone wants help or information you already offer. It's weaker on short, popular terms like \"donate to charity\", where you're up against organisations paying for their ads.",
          "Start with three campaigns:",
        ],
        list: [
          "Your name: people already looking for you, which also lifts your click-through rate",
          "Your programmes: specific searches, such as \"free chess club for kids in Leeds\" instead of \"chess\"",
          "Your knowledge: the guides and answers people search for in your field",
        ],
        after: [
          "Send each ad to the page that answers that search. Sending everything to the homepage is the quickest way to waste the grant.",
        ],
      },
      {
        heading: "What results can you expect?",
        paragraphs: [
          "Probably not $10,000 of spend a month. Many nonprofits don't have enough relevant searches to use it all, and chasing the full amount pushes you towards keywords that break the rules.",
          "Here's a real one. The American Go Foundation's account hadn't shown an ad since early 2018 and had been deactivated. After we rebuilt it, it used US$4,831 of grant money between 1 September and 15 December 2026. That brought 2,204 clicks at a 7.32% click-through rate and 1,149 tracked actions, such as visits to its Learn to Play page.",
          "It took time. Each action cost US$8.62 in September and US$1.75 by the first half of December, an average of US$4.20 over the whole period. Judge a grant account after three months, not three weeks.",
        ],
      },
      {
        heading: "What to do if your account is suspended",
        paragraphs: [],
        list: [
          "Read the email from Google and note which policy it names.",
          "Check the account against every rule above, not only the one named.",
          "If it's the website policy, check that every ad and sitelink goes to your approved domain and that no page is broken.",
          "Fix everything, then submit the reinstatement request and list what you changed.",
          "If the reply is vague, keep the support case open and ask which item is still failing.",
        ],
        ordered: true,
        after: [
          "The American Go Foundation was suspended twice. The first case took three weeks and six follow-ups. The second was reinstated about five and a half hours after the fix was confirmed.",
        ],
      },
      {
        heading: "Should you manage it yourself?",
        paragraphs: [
          "You can, if someone has a couple of hours a week and will check the click-through rate every month. The rules aren't difficult. They're just easy to forget when everyone has another job.",
          "Get help if the account is suspended, has sat unused, or spends money without anyone knowing what came back. That's the work we do on grant accounts, and we'll look at yours for free first.",
        ],
      },
    ],
  },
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
      { label: "What Google Ads management costs in the UK", href: "/blog/google-ads-management-cost-uk" },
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
    const text = [
      ...section.paragraphs,
      ...(section.list ?? []),
      ...(section.table?.rows.flat() ?? []),
      ...(section.after ?? []),
    ];
    const bodyWords = text.reduce(
      (sum, p) => sum + p.split(/\s+/).filter(Boolean).length,
      0,
    );
    return total + headingWords + bodyWords;
  }, 0);
  const minutes = Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE));
  return `${minutes} min read`;
}
