export type ServiceFaq = { q: string; a: string };

export type ServiceContent = {
  slug: string;
  nav: string;
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  bullets: string[];
  aside: string;
  lead: { heading: string; body: string[] };
  offerings: { title: string; note: string }[];
  offeringsHeading: string;
  offeringsAside: string;
  reasons: { title: string; note: string }[];
  reasonsHeading: string;
  faqs: ServiceFaq[];
  faqNote: string;
  metaTitle: string;
  metaDescription: string;
  /** Case studies shown as proof, in order. Falls back to the first matching case study. */
  proofSlugs?: string[];
  /** Overrides the default "Results from real accounts." heading above the proof. */
  proofHeading?: string;
  /** One of the four main services. Listed first in the menu, homepage and services page. */
  primary?: boolean;
  /** Set on a market version of a service (e.g. UK). Left out of menus and service lists. */
  parent?: string;
  /** ISO country code for a market page, used in Service schema. */
  areaServed?: string;
  /** Date of the last real content change (YYYY-MM-DD), used as sitemap lastmod. */
  updated?: string;
  /** Extra sections such as pricing or process. */
  details?: {
    eyebrow: string;
    heading: string;
    intro?: string;
    items: { title: string; note: string }[];
    table?: { head: string[]; rows: string[][] };
  }[];
  /** Extract from one real, named audit. */
  auditFindings?: {
    heading: string;
    intro: string;
    comparisons: { title: string; total: number; rows: { label: string; value: number; client?: boolean }[] }[];
    source: string;
    tableTitle: string;
    table: { head: string[]; rows: string[][] };
    note: string;
    caseStudySlug: string;
  };
  /** Internal links to closely related pages. */
  related?: { label: string; href: string }[];
  /** Show approved sites from src/lib/portfolio.ts. */
  showPortfolio?: boolean;
};

export const services: ServiceContent[] = [
  {
    slug: "ppc",
    primary: true,
    updated: "2026-12-26",
    proofSlugs: ["icebeanie", "google-ads-albionshire", "google-ad-grants-american-go-foundation"],
    nav: "Google Ads",
    eyebrow: "Google Ads & PPC management",
    title: "Google Ads management that",
    accent: "cuts wasted spend.",
    intro:
      "We manage Google Ads for small and mid-sized businesses. First we find what your account is wasting. Then we put that budget behind the searches and products that sell.",
    bullets: [
      "Search, Shopping, Performance Max and remarketing",
      "Conversion tracking fixed before we scale anything",
      "You own the account, the data and the history",
    ],
    aside: "Fewer clicks, better clicks. That's usually where the profit is.",
    lead: {
      heading: "Most accounts don't need more budget. They need less waste.",
      body: [
        "Budget usually leaks in the same few places: broad match with no negative keywords, brand and non-brand searches mixed together, campaigns that have never recorded a sale, and tracking that can't tell a lead from a page view.",
        "IceBeanie, a US online store, is a good example. In October 2024 its Google Ads returned 91% of what they cost. We audited the account, rebuilt the campaigns around profitable products and fixed the pages the ads led to. By December the return was 218%.",
        "We work the same way on every account: check the tracking, cut what isn't earning, rebuild around buying intent, then review search terms and cost per lead every week.",
      ],
    },
    offeringsHeading: "What Google Ads management includes",
    offeringsAside: "Everything between the search and the sale.",
    offerings: [
      {
        title: "Google Ads audit",
        note: "We check tracking, search terms, match types, campaign structure and wasted spend, then give you a prioritised list of fixes.",
      },
      {
        title: "Search campaigns",
        note: "Ads on the searches people make when they're ready to buy or enquire, with negative keywords that keep the rest out.",
      },
      {
        title: "Shopping & Performance Max",
        note: "Product feeds, campaign structure and budgets built around your best sellers and margins, not your whole catalogue at once.",
      },
      {
        title: "Remarketing & Display",
        note: "Ads that bring back people who already visited. We switch them off when they don't pay for themselves.",
      },
      {
        title: "Conversion tracking",
        note: "Calls, forms and sales measured in GA4 and Google Ads, so every decision rests on real results.",
      },
      {
        title: "Landing pages",
        note: "We write and build pages that match the ad and the search, because a click only pays when it converts.",
      },
      {
        title: "Microsoft (Bing) Ads",
        note: "Where the numbers support it, we extend your winning search campaigns to Microsoft Ads.",
      },
    ],
    reasonsHeading: "Why businesses hire us for Google Ads",
    reasons: [
      {
        title: "Results you can check",
        note: "Our case studies show spend, conversions and date ranges, with the before and after side by side.",
      },
      {
        title: "Your account stays yours",
        note: "We work inside your Google Ads account. If you leave, you keep everything.",
      },
      {
        title: "Weekly work, monthly report",
        note: "Search terms and bids are reviewed every week. You get one clear report a month with the next month's plan.",
      },
      {
        title: "Straight answers",
        note: "If Google Ads isn't right for your margins, we'll tell you before you spend anything.",
      },
    ],
    details: [
      {
        eyebrow: "What it costs",
        heading: "How Google Ads pricing works",
        items: [
          {
            title: "Your ad spend",
            note: "You pay this directly to Google. We never mark it up.",
          },
          {
            title: "Our management fee",
            note: "From £200, US$250, C$350 or A$375 a month, separate from your ad spend. We confirm the exact fee in writing after the free audit, based on the size of the account and the work it needs.",
          },
          {
            title: "Your starting budget",
            note: "We work it out from real click costs in your market and the cost per lead you can afford, before you commit.",
          },
        ],
      },
    ],
    related: [
      { label: "Google Ads for UK businesses", href: "/services/google-ads-uk" },
      { label: "Outsource Google Ads to India", href: "/services/outsource-google-ads-to-india" },
      { label: "Google Ad Grants for nonprofits", href: "/services/google-ad-grants-nonprofits" },
      { label: "Google Ads audit checklist", href: "/blog/cut-wasted-google-ads-spend" },
      { label: "All Google Ads case studies", href: "/case-studies/category/google-ads" },
    ],
    faqNote: "Quick answers about Google Ads management.",
    faqs: [
      {
        q: "How much does Google Ads management cost?",
        a: "You pay two things: your ad spend, which goes to Google, and a monthly management fee to us, which starts at £200, US$250, C$350 or A$375 a month. We confirm the fee after a free audit, based on account size and the work involved, so there are no surprise charges.",
      },
      {
        q: "How quickly will I see results from Google Ads?",
        a: "Campaigns can bring traffic within days of launch. It usually takes two to four weeks to collect enough data to optimise properly.",
      },
      {
        q: "What budget do I need to start?",
        a: "It depends on your industry and competition. We model a realistic starting budget from keyword costs and your target cost per lead before you commit.",
      },
      {
        q: "Can you audit my existing Google Ads account?",
        a: "Yes, and it's free. We look at tracking, search terms, match types, structure and wasted spend, then tell you what to fix first.",
      },
      {
        q: "Who owns the Google Ads account?",
        a: "You do, always. We work inside your account so the history and data stay with your business.",
      },
      {
        q: "Do you write the ads and build landing pages?",
        a: "Yes. Ad copy, creative and landing pages are part of the work.",
      },
      {
        q: "Where is your team based?",
        a: "Our team is in Ahmedabad, India, and we work remotely with clients in the UK, US, Canada and Australia. Calls and reports are in English.",
      },
    ],
    metaTitle: "Google Ads Management Services | Race Digital",
    metaDescription:
      "Google Ads management for small businesses: Search, Shopping and Performance Max, with your tracking fixed first. From US$250 a month. Get a free account audit.",
  },
  {
    slug: "seo",
    primary: true,
    updated: "2026-12-26",
    proofSlugs: ["naan-kabob", "beatroute", "london-door-company"],
    nav: "SEO",
    eyebrow: "SEO services",
    title: "SEO services for",
    accent: "small businesses.",
    intro:
      "We help small and mid-sized businesses in the US, UK, Canada and Australia get found by people who are ready to buy. We fix the technical problems, build the pages your customers search for and earn links from relevant sites.",
    bullets: [
      "Technical SEO, content and link building in one team",
      "Local, national and ecommerce SEO",
      "Reported in leads and sales, not just rankings",
    ],
    aside: "Rankings are the by-product. Qualified traffic is the point.",
    lead: {
      heading: "SEO that starts with what your customers search",
      body: [
        "Most small business sites have the same problem. One services page tries to rank for six things, a few blog posts target nothing in particular, and nobody has checked what Google can actually see.",
        "We start with your Search Console data, your competitors and the searches that lead to enquiries. Then we work in order: fix what blocks the site, improve pages that already have impressions, build the missing ones, and earn links to the pages that matter.",
        "That approach took NAAN KABOB, a new Toronto restaurant, from no organic traffic to about 30,000 visits a month. It also grew BeatRoute's organic traffic by 266% and its demo bookings by 367%.",
      ],
    },
    offeringsHeading: "What our SEO services include",
    offeringsAside: "Seven moving parts. One compounding outcome.",
    offerings: [
      {
        title: "SEO audit",
        note: "A full check of indexing, site structure, content, links and competitors, ending in a prioritised fix list.",
      },
      {
        title: "Keyword research",
        note: "We find the searches that bring customers, then give each one a single page to rank with.",
      },
      {
        title: "Technical SEO",
        note: "Crawling, indexing, speed, mobile, redirects and structured data, fixed at the source.",
      },
      {
        title: "On-page SEO & content",
        note: "Service pages, guides and product copy that answer the search and give people a reason to choose you.",
      },
      {
        title: "Link building",
        note: "Relevant links earned through manual outreach. No private blog networks and no link farms.",
      },
      {
        title: "Local SEO",
        note: "Google Business Profile, reviews, citations and location pages that help you show up in the map results.",
      },
      {
        title: "Reporting",
        note: "A monthly report on rankings, traffic, enquiries and the work completed, with next month's plan.",
      },
    ],
    reasonsHeading: "Why small businesses choose us for SEO",
    reasons: [
      {
        title: "Proof across markets",
        note: "We've published SEO results for businesses in Toronto, Ontario and London, as well as global SaaS.",
      },
      {
        title: "Priorities, not a checklist",
        note: "You get the few fixes that will move your site first, not a 90-page automated report.",
      },
      {
        title: "Work that lasts",
        note: "We follow Google's guidelines, so growth doesn't vanish at the next update.",
      },
      {
        title: "Built for AI search too",
        note: "We can track how often AI assistants name your business and fix the gaps alongside Google.",
      },
    ],
    details: [
      {
        // Site crawls of Green Leaf Linens (named with their permission) on 21 August and 1 September 2025, 770 pages each time.
        eyebrow: "Technical SEO, before and after",
        heading: "Cleaning up a store that was competing with itself",
        intro:
          "Green Leaf Linens, a Shopify store, had hundreds of near-duplicate pages chasing the same searches. We blocked about 450 of them from being crawled, and site errors fell from 2,748 to 2 in 11 days. Part of that drop comes from blocking those pages, which was the point of the work.",
        items: [],
        table: {
          head: ["Issue", "21 Aug 2025", "1 Sep 2025"],
          rows: [
            ["Site errors", "2,748", "2"],
            ["Duplicate page titles", "457", "2"],
            ["Duplicate descriptions", "506", "0"],
            ["Pages more than 3 clicks deep", "319", "0"],
            ["Pages blocked from crawling", "3", "454"],
          ],
        },
      },
      {
        eyebrow: "What to expect",
        heading: "The first six months of SEO",
        items: [
          {
            title: "Month 1: audit and fixes",
            note: "Technical audit, keyword map, tracking set up, and the first fixes to pages that already get impressions.",
          },
          {
            title: "Months 2–3: build",
            note: "New and rewritten service pages, internal links, local listings and the first outreach.",
          },
          {
            title: "Months 3–6: grow",
            note: "Rankings usually start to move in this window. We put more work behind what's gaining and change what isn't.",
          },
        ],
      },
    ],
    related: [
      { label: "Local SEO results for a Calgary contractor", href: "/case-studies/local-seo-calgary-drywall-contractor" },
      { label: "Ecommerce SEO results for a UK store", href: "/case-studies/seo-albionshire" },
      { label: "Outsource SEO to India", href: "/services/outsource-seo-to-india" },
      { label: "Link building", href: "/services/link-building" },
      { label: "Content marketing", href: "/services/content-marketing" },
      { label: "AI search visibility audit", href: "/services/ai-search-visibility-audit" },
      { label: "Local SEO checklist", href: "/blog/local-seo-checklist" },
      { label: "All SEO case studies", href: "/case-studies/category/seo" },
    ],
    faqNote: "Quick answers about our SEO services.",
    faqs: [
      {
        q: "How long does SEO take to work?",
        a: "Results typically begin to show within 3 to 6 months, depending on competition and the scope of work. New sites and competitive markets take longer.",
      },
      {
        q: "How much do your SEO services cost?",
        a: "SEO starts at £200, US$250, C$350 or A$375 a month. We confirm your fee after a free audit, based on the size of your site, your competition and how much content and outreach it needs.",
      },
      {
        q: "Do you guarantee first-page rankings?",
        a: "No credible agency can. We commit to clear priorities, honest reporting and work that follows Google's guidelines.",
      },
      {
        q: "Do you handle technical SEO as well as content?",
        a: "Yes. We fix site speed, crawling, indexing and mobile issues alongside content and internal linking.",
      },
      {
        q: "Can you help a local business rank in its area?",
        a: "Yes. We work on your Google Business Profile, reviews, citations and location pages. Two roofing contractors we worked with in Ontario reached #1 in the Google Map Pack.",
      },
      {
        q: "What will I see in the reports?",
        a: "Rankings, organic traffic, enquiries and the work completed that month, plus the plan for the next one. We can walk you through it on a call.",
      },
    ],
    metaTitle: "SEO Services for Small Businesses | Race Digital",
    metaDescription:
      "SEO services for small businesses in the US, UK, Canada and Australia. Technical SEO, content, local SEO and link building. Get a free SEO audit.",
  },
  {
    slug: "social-media",
    primary: true,
    updated: "2026-12-25",
    proofSlugs: ["meta-ads-vintage-classic-car-hire", "warranty67"],
    proofHeading: "What our social media team has done.",
    nav: "Social Media",
    eyebrow: "Social media management",
    title: "Social media management,",
    accent: "done for you.",
    intro:
      "We plan, create, schedule and manage your social media so your accounts stay active and on brand. When you want more reach, the same team can run the paid ads.",
    bullets: [
      "Content calendar, posts and reels made for you",
      "Scheduling and engagement handled",
      "Organic and paid social planned together",
    ],
    aside: "Three good posts beat thirty that nobody needed.",
    lead: {
      heading: "Regular, useful content without it taking over your week",
      body: [
        "Most small businesses don't fail at social media for lack of ideas. They run out of time. Posting stops during a busy month, and the account goes quiet just as new customers start checking it.",
        "We take the work off your desk. You approve a content calendar, and we write the posts, design the graphics, edit the reels, schedule everything and keep an eye on comments and messages.",
        "We also tell you what social can and can't do. If you need leads this month, paid social will usually get you there faster than organic posting, and we'll say so.",
      ],
    },
    offeringsHeading: "What social media management includes",
    offeringsAside: "One calendar. One team. No last-minute posting.",
    offerings: [
      {
        title: "Strategy & content calendar",
        note: "A monthly plan built around your offers, seasons and the questions customers ask you.",
      },
      {
        title: "Post design & copywriting",
        note: "Graphics, carousels and captions in your brand style and tone of voice.",
      },
      {
        title: "Reels & short video editing",
        note: "Send us your raw clips. We cut them into short videos made for Reels, TikTok and Shorts.",
      },
      {
        title: "Scheduling & publishing",
        note: "Approved posts go out on time across the platforms your customers use.",
      },
      {
        title: "Engagement",
        note: "We watch comments and messages, reply to the routine ones and pass sales enquiries to you.",
      },
      {
        title: "Monthly reporting",
        note: "What we posted, what worked, what it led to, and what changes next month.",
      },
    ],
    reasonsHeading: "Why hand your social media to us",
    reasons: [
      {
        title: "A real production team",
        note: "A content creator, a designer and a video editor work on your content together.",
      },
      {
        title: "You approve everything",
        note: "Nothing goes live until you've seen it.",
      },
      {
        title: "Paid and organic together",
        note: "Posts that do well can become ads, and winning ads can shape the next month's posts.",
      },
      {
        title: "Measured on business results",
        note: "We report enquiries, clicks and sales where they can be tracked, not just likes.",
      },
    ],
    details: [
      {
        eyebrow: "How it works",
        heading: "From first call to first post",
        items: [
          {
            title: "1. We learn your business",
            note: "Your offers, customers, brand style, and what has and hasn't worked so far.",
          },
          {
            title: "2. You approve the calendar",
            note: "We share a month of planned content. You comment, we adjust.",
          },
          {
            title: "3. We create, post and report",
            note: "We run the accounts day to day and send you one clear report each month.",
          },
        ],
      },
    ],
    related: [
      {
        label: "Outsource social media to India",
        href: "/services/outsource-social-media-to-india",
      },
      { label: "Facebook & Instagram ads", href: "/services/paid-social-ads" },
      { label: "Content marketing", href: "/services/content-marketing" },
      { label: "How we test Meta creative", href: "/blog/meta-ads-creative-testing" },
    ],
    faqNote: "Quick answers about social media management.",
    faqs: [
      {
        q: "Which social media platforms do you manage?",
        a: "Mainly Instagram, Facebook and LinkedIn, plus short video for TikTok and YouTube. We recommend the platforms your customers actually use, which is often two, not five.",
      },
      {
        q: "How much does social media management cost?",
        a: "It starts at £200, US$250, C$350 or A$375 a month. The exact fee depends on the number of platforms, posts and videos. We agree the scope with you and confirm it in writing.",
      },
      {
        q: "Do you create the content or do we?",
        a: "We create it. Raw photos and video from you make it much better, and we'll tell you exactly what to capture.",
      },
      {
        q: "Do you run paid social ads as well?",
        a: "Yes. We run Facebook, Instagram and LinkedIn ads as a separate service, and we can manage both together.",
      },
      {
        q: "Will I get to approve posts before they go live?",
        a: "Yes. You see and approve the content calendar before anything is published.",
      },
      {
        q: "How long before social media brings in business?",
        a: "Organic social builds trust over months. If you need leads sooner, we'd suggest running paid social alongside it.",
      },
    ],
    metaTitle: "Social Media Management Services | Race Digital",
    metaDescription:
      "Social media management for small businesses: content calendar, posts, reels, scheduling and engagement, all done for you. Get a free social media review.",
  },
  {
    slug: "web-design",
    primary: true,
    updated: "2026-12-25",
    proofSlugs: ["icebeanie", "naan-kabob", "wordpress-malware-recovery"],
    showPortfolio: true,
    nav: "Website Development",
    eyebrow: "Website design & development",
    title: "Website design and development",
    accent: "for growing businesses.",
    intro:
      "We design and build fast websites, set up to be found on Google and to turn visitors into enquiries. WordPress sites, online stores and landing pages, from the first wireframe to launch and support.",
    bullets: [
      "WordPress, Shopify and custom builds",
      "SEO and tracking built in from day one",
      "Clear scope and price agreed in writing",
    ],
    aside: "Your website is the front door. Most of them slam shut in five seconds.",
    lead: {
      heading: "Built by the people who have to make it perform",
      body: [
        "A lot of websites look good on launch day and never bring in a customer. The design was signed off, but nobody planned what the pages should rank for, what the visitor should do next or how to measure it.",
        "We also run SEO and Google Ads, so we build differently. Every page has one job, a clear next step and tracking that shows whether it works.",
        "You deal directly with the designer and developer doing the work. We agree the scope and price before we start, and you own the finished site.",
      ],
    },
    offeringsHeading: "Website development services",
    offeringsAside: "Design, build, launch, and keep improving.",
    offerings: [
      {
        title: "Business website development",
        note: "Custom-designed sites for service businesses, with a proper page for each service you want to sell.",
      },
      {
        title: "WordPress development",
        note: "New builds, rebuilds and custom features on a site your own team can edit.",
      },
      {
        title: "Ecommerce development",
        note: "Online stores with clear product pages, a simple checkout and tracking ready for Shopping ads.",
      },
      {
        title: "Website redesign",
        note: "A faster, clearer version of your current site, with redirects in place to protect the rankings you already have.",
      },
      {
        title: "Landing pages",
        note: "Focused pages for Google and Meta campaigns, built to match the ad and convert the click.",
      },
      {
        title: "Website care & security",
        note: "Updates, fixes, malware clean-up and hardening, so the site stays online and trusted.",
      },
    ],
    reasonsHeading: "Why businesses build with us",
    reasons: [
      {
        title: "Designed to be found",
        note: "Site structure, headings, speed and schema are planned with our SEO team before anything is built.",
      },
      {
        title: "Mobile first",
        note: "We design for the phone screen first, then scale up to the desktop.",
      },
      {
        title: "Easy to run",
        note: "You can change text, images and prices yourself, without calling a developer.",
      },
      {
        title: "Help after launch",
        note: "We stay available for fixes, new pages and improvements once the site is live.",
      },
    ],
    details: [
      {
        eyebrow: "How it works",
        heading: "How a website project runs",
        items: [
          {
            title: "1. Scope",
            note: "We agree the pages, features, timeline and price in writing before work begins.",
          },
          {
            title: "2. Design",
            note: "Wireframes first, then the full design for desktop and mobile. You give feedback at each step.",
          },
          {
            title: "3. Build & test",
            note: "We develop the site on a private link and test speed, forms, tracking and mobile layouts.",
          },
          {
            title: "4. Launch & support",
            note: "We handle redirects, Search Console and analytics, then stay on hand for changes.",
          },
        ],
      },
    ],
    related: [
      { label: "SEO services", href: "/services/seo" },
      {
        label: "Outsource web development to India",
        href: "/services/outsource-web-development-to-india",
      },
      { label: "Google Ads management", href: "/services/ppc" },
      { label: "Landing pages that convert", href: "/blog/landing-pages-that-convert" },
      { label: "Web case studies", href: "/case-studies/category/web-design" },
    ],
    faqNote: "Quick answers about website design and development.",
    faqs: [
      {
        q: "How much does a new website cost?",
        a: "A small website of up to five pages starts at £400, US$500, C$700 or A$750. The final price depends on the number of pages, the design work, and features such as online payments or bookings. We agree the scope with you and quote in writing before any work begins.",
      },
      {
        q: "How long does it take to build a website?",
        a: "It depends on the size of the site and how quickly content and feedback come back. We give you a timeline with the quote.",
      },
      {
        q: "Which platforms do you build on?",
        a: "Mostly WordPress and Shopify, plus custom builds where a project needs one. We recommend whatever your team will find easiest to run.",
      },
      {
        q: "Will I own the website?",
        a: "Yes. The domain, hosting, design and content belong to you.",
      },
      {
        q: "Can you redesign my site without losing rankings?",
        a: "We plan for it. We map every existing URL, keep the pages that already earn traffic and set up redirects before launch. Some short-term movement is normal after any redesign.",
      },
      {
        q: "Can you fix a hacked website?",
        a: "Yes. We removed 117 casino spam pages from a hacked WordPress site and left it with no Google security issues or manual actions.",
      },
    ],
    metaTitle: "Website Design & Development Company | Race Digital",
    metaDescription:
      "Website design and development for growing businesses. Fast WordPress, Shopify and custom sites with SEO and tracking built in. Get a free website audit.",
  },
  {
    slug: "paid-social-ads",
    updated: "2026-12-25",
    proofSlugs: ["meta-ads-vintage-classic-car-hire", "warranty67"],
    nav: "Facebook & Instagram Ads",
    eyebrow: "Paid social advertising",
    title: "Facebook and Instagram ads",
    accent: "that bring in leads and sales.",
    intro:
      "We run Facebook, Instagram and LinkedIn ads for small and mid-sized businesses. We test creative on a small budget, then scale the ads that bring in leads and sales at a cost you can afford.",
    bullets: [
      "Full-funnel campaign architecture",
      "Creative and copy built per platform",
      "Real-time optimisation, never set-and-forget",
    ],
    aside: "We don't chase impressions. We chase outcomes you can count.",
    lead: {
      heading: "Campaigns that drive targeted traffic and conversions",
      body: [
        "We don't just run ads — we create social strategies tailored to your audience. Every bit of ad spend is pushed toward maximum ROI, whether the goal is awareness, leads or direct sales. From Meta to LinkedIn, we place your brand where your customers scroll.",
        "Creative storytelling meets precise targeting. Every campaign is monitored, tested and optimised in real time, so you get results you can measure rather than reach you can't use.",
      ],
    },
    offeringsHeading: "Our paid social expertise",
    offeringsAside: "Insight first, creative second, iteration always.",
    offerings: [
      {
        title: "Full-funnel campaign strategy",
        note: "We go beyond boosting posts — full-funnel plans built around audience behaviour and business goals, backed by insight rather than guesswork.",
      },
      {
        title: "Ad creative & messaging",
        note: "Scroll-stopping visuals and copy, A/B tested by audience and adapted across single image, carousel, video and story placements.",
      },
      {
        title: "Audience targeting & retargeting",
        note: "Layered segmentation, lookalike modelling and platform-native tools connect you with the people most likely to convert.",
      },
      {
        title: "Platform coverage",
        note: "Facebook, Instagram, LinkedIn, X and YouTube — we choose platforms based on where your audience actually spends time.",
      },
      {
        title: "Landing & conversion flow",
        note: "The ad is half the job. We make sure the destination page, offer and form finish it.",
      },
      {
        title: "Monitoring & reporting",
        note: "Platform dashboards, UTM tracking and custom reports keep reach, CTR and cost-per-conversion in plain view.",
      },
    ],
    reasonsHeading: "Why choose us for paid social",
    reasons: [
      {
        title: "Data-driven strategy",
        note: "Smart targeting backed by real-time analytics — from audience segmentation to bid strategy.",
      },
      {
        title: "Performance-focused creative",
        note: "Ads built for each stage of the customer journey, designed to be remembered as well as seen.",
      },
      {
        title: "Transparent reporting",
        note: "Clear, timely reporting on the metrics that matter, with no vanity padding.",
      },
      {
        title: "Full-funnel expertise",
        note: "From awareness to re-engagement, we build cohesive funnels that are cost-effective and conversion-optimised.",
      },
    ],
    faqNote: "Quick answers for your paid social advertising queries.",
    faqs: [
      {
        q: "What platforms do you run paid social ads on?",
        a: "We run campaigns on Facebook, Instagram, LinkedIn, X and YouTube — choosing platforms based on where your audience spends the most time and what aligns best with your campaign goals.",
      },
      {
        q: "How do you measure the success of a paid social campaign?",
        a: "We track reach, engagement, click-through rate, cost-per-click, conversions and return on ad spend. Our reports focus on business impact, not vanity metrics.",
      },
      {
        q: "What industries do you specialise in?",
        a: "We work across e-commerce, healthcare, education, SaaS and B2B services, tailoring each strategy to the industry's audience and competitive landscape.",
      },
      {
        q: "Do you handle ad creatives and copywriting?",
        a: "Yes. Our team creates visuals, copy and formats specific to each platform, and we A/B test messaging to improve results over time.",
      },
      {
        q: "What's your approach to targeting and retargeting?",
        a: "We build audience segments from behaviour, interests, location and platform data, then use lookalikes and advanced retargeting to re-engage warm users.",
      },
      {
        q: "What's the minimum budget required to start?",
        a: "It depends on the platform, audience and campaign type. We scope a realistic ad budget around your goals and expected returns in your free audit.",
      },
    ],
    metaTitle: "Facebook & Instagram Ads Agency | Race Digital",
    metaDescription:
      "Facebook, Instagram and LinkedIn ads for small businesses. 2,090 leads at $2.65 each for one US client. Get a free audit of your ad account.",
  },
  {
    slug: "google-ad-grants-nonprofits",
    updated: "2026-12-25",
    related: [
      { label: "Google Ad Grants guide for nonprofits", href: "/blog/google-ad-grants-guide" },
      { label: "Google Ads management", href: "/services/ppc" },
    ],
    proofSlugs: ["google-ad-grants-american-go-foundation"],
    nav: "Google Ad Grants",
    eyebrow: "Google Ad Grants, nonprofits",
    title: "Google Ad Grants management for",
    accent: "nonprofits.",
    intro:
      "Eligible nonprofits can run Google Search ads at no media cost through Google Ad Grants. We set up, revive and manage grant accounts so the free budget turns into volunteers, donors and program sign-ups.",
    bullets: [
      "Suspended or underperforming grant accounts revived",
      "Campaigns built around program actions, not clicks",
      "Cost per action tracked from day one",
    ],
    aside: "A free media budget only helps if someone is steering it.",
    lead: {
      heading: "Make the grant work as hard as a paid budget",
      body: [
        "Google Ad Grants gives eligible nonprofits search advertising at no media cost, but the programme has strict account-quality rules, and accounts that slip can be suspended.",
        "We keep the account compliant and aim it at the actions your organisation cares about. For the American Go Foundation that meant resolving two suspensions and producing 1,149 program actions between 1 September and 15 December 2026. Cost per action fell from US$8.62 in September to US$1.75 in December.",
      ],
    },
    offeringsHeading: "What we handle for grant accounts",
    offeringsAside: "Compliance and performance, together.",
    offerings: [
      {
        title: "Suspension recovery",
        note: "We diagnose why an account was suspended, fix the cause and handle the reinstatement.",
      },
      {
        title: "Campaign and keyword rebuild",
        note: "Account structure and keywords rebuilt around the actions that matter to your programmes.",
      },
      {
        title: "Conversion tracking",
        note: "Program actions tracked properly so cost per action is a number you can trust.",
      },
      {
        title: "Monthly reporting",
        note: "Plain-language reports covering actions, cost per action and the next month's plan.",
      },
    ],
    reasonsHeading: "Why nonprofits choose Race Digital",
    reasons: [
      {
        title: "Measured outcomes",
        note: "We report cost per action against a stated baseline and date range.",
      },
      {
        title: "Transparent reporting",
        note: "You see the same account data we do.",
      },
    ],
    faqNote: "Quick answers about Google Ad Grants.",
    faqs: [
      {
        q: "Can any nonprofit use Google Ad Grants?",
        a: "Google sets eligibility rules for the programme. We can review your organisation and account against them before you commit to anything.",
      },
      {
        q: "Do you also manage paid Google Ads for nonprofits?",
        a: "Yes. We can run a paid budget alongside the grant if you want to reach beyond the grant's limits.",
      },
      {
        q: "My grant account was suspended. Can you help?",
        a: "Yes. Resolving suspensions is part of the work. We resolved two for the American Go Foundation.",
      },
    ],
    metaTitle: "Google Ad Grants Management for Nonprofits | Race Digital",
    metaDescription:
      "Google Ad Grants management for nonprofits: suspension recovery, campaign rebuilds and cost-per-action tracking. Cost per action cut from US$8.62 to US$1.75.",
  },
  {
    slug: "content-marketing",
    updated: "2026-12-26",
    nav: "Content Marketing",
    eyebrow: "Content marketing",
    title: "Content marketing",
    accent: "that answers what buyers ask.",
    intro:
      "Race Digital is a data-driven content marketing agency that creates content people search for and want to read. We blend storytelling with strategy to build authority and measurable results.",
    bullets: [
      "SEO-aligned editorial planning",
      "Visual storytelling, not walls of text",
      "Multi-channel distribution built in",
    ],
    aside: "Great content that nobody sees is just an expensive diary entry.",
    lead: {
      heading: "Planning that is purposeful and powerful",
      body: [
        "If your goal is to attract, engage and convert, it starts with a powerful content strategy. We combine storytelling with SEO and analytics to craft content that supports business goals and answers real audience needs.",
        "Every brief begins with the reader: what they're searching for, what's stopping them, and what would genuinely help. Then we write it, design it and put it where they already are.",
      ],
    },
    offeringsHeading: "The pillars we build on",
    offeringsAside: "Four foundations. One editorial engine.",
    offerings: [
      {
        title: "Audience-focused creation",
        note: "Persona development, topic ideation, keyword alignment, intent-driven copywriting and consistent brand voice across every piece.",
      },
      {
        title: "Visual storytelling & branding",
        note: "Graphic-supported blogs, infographics, branded content series and story-based visuals that improve recall and retention.",
      },
      {
        title: "Distribution & publishing",
        note: "Social calendars, email copy, guest blogging, influencer outreach and publishing across owned, earned and paid media.",
      },
      {
        title: "Performance & refresh",
        note: "We audit existing pages for gaps and decay, then refresh and repurpose the content that deserves another run.",
      },
    ],
    reasonsHeading: "Why brands trust our content team",
    reasons: [
      {
        title: "Strategy before words",
        note: "Data-backed plans built on audience insight and competitor analysis — never a random blog calendar.",
      },
      {
        title: "SEO built in",
        note: "Strategic keywords, clean formatting and internal linking are part of the draft, not a retrofit.",
      },
      {
        title: "Editorial standards",
        note: "Written by people who care about a sentence. Reviewed before it ever reaches your brand.",
      },
      {
        title: "Measured on outcomes",
        note: "Traffic, engaged reading time, assisted conversions — we report on what content actually earned.",
      },
    ],
    faqNote: "Quick answers for your content marketing questions.",
    faqs: [
      {
        q: "What types of content do you create?",
        a: "SEO blogs, website copy, landing pages, email campaigns, social media posts, whitepapers and more — tailored to your brand and business goals.",
      },
      {
        q: "How does content marketing help my business grow?",
        a: "Effective content attracts your ideal audience, builds trust and nurtures leads through the funnel. It improves rankings, drives traffic and lifts conversion rates over time.",
      },
      {
        q: "Will the content be SEO-friendly?",
        a: "Yes. Every piece is optimised with strategic keywords, proper formatting and internal linking so it ranks well and matches search intent.",
      },
      {
        q: "Can you help with content strategy too?",
        a: "Absolutely. We develop data-backed strategies based on audience insights, competitor analysis and business objectives to maximise ROI.",
      },
      {
        q: "How often should we publish new content?",
        a: "It depends on your goals and industry, but we typically recommend weekly or bi-weekly publishing for blogs, with regular web and social updates.",
      },
      {
        q: "Do you offer content audits or updates to existing pages?",
        a: "Yes. We audit existing content for gaps and outdated information, then refresh and repurpose it to improve performance and relevance.",
      },
    ],
    metaTitle: "Content Marketing Services | Race Digital",
    metaDescription:
      "Content marketing services for small businesses: planning, blog posts, web copy and updates to old pages, based on what your customers search for. Free audit.",
  },
  {
    slug: "link-building",
    updated: "2026-12-26",
    nav: "Link Building",
    eyebrow: "Link building",
    title: "Link building",
    accent: "on real, relevant sites.",
    intro:
      "We earn links through manual outreach to real sites in your industry, so Google has more reason to trust yours.",
    bullets: [
      "White-hat link building services",
      "Contextual and niche-relevant links",
      "Transparent reporting and affordable plans",
    ],
    aside: "No PBNs. No link farms. Nothing you'd have to disavow later.",
    lead: {
      heading: "Building authority through links that deliver",
      body: [
        "Ranking well isn't just about great content — it's about earning trust and credibility online. One of the most powerful ways to do that is through high-quality backlinks that Google genuinely values.",
        "We focus on acquiring links from real, authoritative websites within your industry. Each placement is chosen to support your SEO goals, using white-hat techniques that deliver long-term results without risking your site's reputation.",
      ],
    },
    offeringsHeading: "The categories we build in",
    offeringsAside: "Manual outreach. Real editors. Real sites.",
    offerings: [
      {
        title: "Guest post outreach",
        note: "Authentic outreach campaigns that place your content on credible, high-traffic sites — earning natural links and targeted referral traffic.",
      },
      {
        title: "Resource page link building",
        note: "Deep research to find relevant resource pages, then outreach positioning your content as a genuine addition worth listing.",
      },
      {
        title: "Broken link building",
        note: "We scan industry sites for dead outbound links and offer your content as the updated replacement — better for them, better for you.",
      },
      {
        title: "Local & niche citations",
        note: "Trusted local sources and industry directories that support map-pack visibility and regional rankings.",
      },
    ],
    reasonsHeading: "Why choose Race Digital for link building",
    reasons: [
      {
        title: "Ethical, white-hat practices",
        note: "Manual outreach and editorial placements, fully compliant with Google's guidelines.",
      },
      {
        title: "Strong publisher network",
        note: "Contextual, niche-relevant links from sites with real audiences and real traffic.",
      },
      {
        title: "Transparent reporting",
        note: "Every link reported with its metrics, so you can verify the value of each placement.",
      },
      {
        title: "85% client retention",
        note: "Results-driven strategy at competitive rates — most clients stay long after the first campaign.",
      },
    ],
    faqNote: "Quick answers for your link building and SEO queries.",
    faqs: [
      {
        q: "What is link building and why does it matter?",
        a: "Link building is the process of acquiring backlinks from other websites to yours. It improves domain authority, boosts search rankings and drives organic traffic.",
      },
      {
        q: "Do you use white-hat link building techniques?",
        a: "Yes. We strictly follow ethical white-hat practices including manual outreach, editorial placements and compliance with Google's guidelines.",
      },
      {
        q: "How long does it take to see results?",
        a: "Results vary by industry, but most clients begin to see measurable improvements in rankings and traffic within 2–3 months.",
      },
      {
        q: "Can you guarantee a specific number of backlinks?",
        a: "We offer customised packages based on your goals. Each campaign ensures high-quality, niche-relevant backlinks with transparent monthly reporting.",
      },
      {
        q: "Do you offer local link building services?",
        a: "Absolutely. We tailor local backlink strategies that help businesses rank in their specific city or region using trusted, relevant local sources.",
      },
      {
        q: "What industries do you serve?",
        a: "We've worked with e-commerce, tech, healthcare, legal, SaaS and more. Our approach is tailored to your niche to maximise link value.",
      },
    ],
    metaTitle: "Link Building Services | Race Digital",
    metaDescription:
      "Link building services by manual outreach: guest posts, resource pages and broken links, on real sites in your industry. No link farms. Get a free audit.",
  },
  {
    slug: "ai-search-visibility-audit",
    updated: "2026-12-26",
    proofSlugs: ["chatgpt-traffic-albionshire", "search-ai-visibility-audit"],
    related: [
      { label: "How to get your business on ChatGPT: 9 steps", href: "/blog/how-to-get-my-business-on-chatgpt" },
      { label: "Outsource AEO to India: prices and process", href: "/services/outsource-aeo-services-to-india" },
      { label: "SEO services for small businesses", href: "/services/seo" },
      { label: "AEO and GEO case studies", href: "/case-studies/category/ai-visibility" },
    ],
    nav: "AI Search Visibility Audit",
    eyebrow: "AI search audit",
    title: "AI search visibility audit:",
    accent: "be the answer, not just a link.",
    intro:
      "People now ask AI assistants where to book, buy and hire. We audit how often AI answers name your business, how you rank for the non-brand searches that bring new customers, and which fixes matter first.",
    bullets: [
      "Every check logged with a screenshot",
      "Root causes, not a list of symptoms",
      "A prioritised fix list",
    ],
    aside: "Being recommended by AI and being found on Google are different problems.",
    lead: {
      heading: "See where AI and Google disagree about your business",
      body: [
        "A business can be recommended often by AI assistants and still be invisible on Google for the searches that bring new customers. Our audit measures both.",
        "For The Whispering Trails, a motorcycle tour operator in Guatemala, we logged 312 checks (120 Google results and 192 AI answers), confirmed 7 root causes and prioritised 30 fixes. The business was named in 135 of 192 AI answers but reached page one for only 6 of 104 non-brand searches.",
      ],
    },
    auditFindings: {
      heading: "What one audit found: AI recommended them, Google did not",
      intro:
        "The Whispering Trails had been told AI tools could not find it. We tested that, side by side with the leading operator in its market.",
      comparisons: [
        {
          title: "Named in AI answers to six buying questions (of 144)",
          total: 144,
          rows: [
            { label: "Client", value: 106, client: true },
            { label: "Market leader", value: 106 },
          ],
        },
        {
          title: "In Google\u2019s top three results (of 120 checks)",
          total: 120,
          rows: [
            { label: "Client", value: 7, client: true },
            { label: "Market leader", value: 57 },
          ],
        },
      ],
      source:
        "Source: 15 Google searches and 8 AI questions, US and Canada, 26 November to 4 December 2026.",
      tableTitle: "One of the causes: old pages sent visitors to the homepage",
      table: {
        head: ["Old page", "Landed on", "Should land on"],
        rows: [
          ["Main tour page (2,684 visits a year)", "Homepage", "Tours page"],
          ["Trail dates, fleet, team, FAQ, contact, terms", "Homepage", "Matching page or section"],
          ["Partners page", "Homepage, via a section link", "Partners page"],
          ["Current terms page", "Page not found", "Republished terms page"],
        ],
      },
      note: "This was a paid, in-depth audit. The free audit is shorter: a one-page plan with the fixes that matter first.",
      caseStudySlug: "search-ai-visibility-audit",
    },
    offeringsHeading: "What the audit covers",
    offeringsAside: "Evidence first, then fixes.",
    offerings: [
      {
        title: "AI answer tracking",
        note: "We run a fixed set of questions through AI assistants and record whether and how your business is named.",
      },
      {
        title: "Non-brand search check",
        note: "We test the non-brand searches your customers use and record where you rank.",
      },
      {
        title: "Root-cause analysis",
        note: "Findings are grouped into causes so one fix can clear many symptoms.",
      },
      {
        title: "Prioritised fix list",
        note: "Every fix is ranked so your team or ours knows what to ship first.",
      },
    ],
    reasonsHeading: "Why an evidence-led audit",
    reasons: [
      {
        title: "Screenshots for every check",
        note: "Nothing in the report is asserted without evidence you can inspect.",
      },
      {
        title: "Built on real rankings",
        note: "We measure actual search positions, not estimates.",
      },
    ],
    faqNote: "Quick answers about AEO and GEO.",
    faqs: [
      {
        q: "What are AEO and GEO?",
        a: "Answer engine optimisation and generative engine optimisation. Both aim to get your business named in answers from AI assistants and AI search results.",
      },
      {
        q: "Does this replace SEO?",
        a: "No. The audit covers both AI answers and classic Google rankings, because the same fixes often help both.",
      },
      {
        q: "Can you also implement the fixes?",
        a: "Yes. We can hand the list to your team or do the work for you each month, from US$250, £200, C$350 or A$375.",
      },
    ],
    metaTitle: "AI Search Visibility Audit | Race Digital",
    metaDescription:
      "AI search visibility audit: 312 checks, 7 root causes, 30 prioritised fixes. See how often AI names your business and where you rank on non-brand searches.",
  },
  {
    slug: "google-ads-uk",
    parent: "ppc",
    updated: "2026-12-26",
    areaServed: "GB",
    proofSlugs: ["google-ads-albionshire"],
    nav: "Google Ads UK",
    eyebrow: "Google Ads agency, United Kingdom",
    title: "Google Ads agency for",
    accent: "UK businesses.",
    intro:
      "We took one Yorkshire retailer from 293% to 1,507% return on ad spend, using 81% less budget. If your Google Ads cost more than they bring back, we'll show you where the money is going.",
    bullets: [
      "Management from £200 a month, plus ad spend",
      "Available on UK weekday mornings",
      "You keep ownership of your account",
    ],
    aside: "£15 back for every £1 spent. The full numbers are in the case study.",
    lead: {
      heading: "What happened at Albionshire Diagnostics",
      body: [
        "Albionshire sells car, motorcycle and truck diagnostic tools to garages and DIY owners across the UK, on the same searches as Amazon.co.uk. Its previous agency spread £9,978 across 11 campaigns. Two of them spent £1,467 without a single recorded conversion.",
        "We relaunched the account in September 2026 with 2 Performance Max campaigns built around the products that already sold. By 15 December, £1,939 of spend had produced £29,218 in conversion value. The old setup needed about 17 months of active spend to reach the same figure.",
        "Average order value more than doubled, from £92 to £200, and cost per conversion fell from £31.34 to £13.28. Not every account has that much waste in it, but the audit will tell you if yours does.",
      ],
    },
    offeringsHeading: "What we do for UK advertisers",
    offeringsAside: "Built around profit in pounds, not clicks.",
    offerings: [
      {
        title: "Google Ads audit",
        note: "We review tracking, search terms, structure and budget, and show you what to stop, fix and scale.",
      },
      {
        title: "PPC management",
        note: "Search campaigns for service businesses that need calls and enquiries, with weekly search term and bid reviews.",
      },
      {
        title: "Shopping & Performance Max",
        note: "For online retailers: feed fixes, product-led structure and budgets that follow your best sellers.",
      },
      {
        title: "Tracking & consent",
        note: "GA4 and Google Ads conversions set up to work with your cookie banner and Google Consent Mode.",
      },
      {
        title: "Landing pages",
        note: "Pages written in UK English, with your proof, prices and next step up front.",
      },
    ],
    reasonsHeading: "Why UK businesses work with us",
    reasons: [
      {
        title: "UK results you can read in full",
        note: "The Albionshire case study shows spend, conversions, dates and the before and after.",
      },
      {
        title: "Senior attention on smaller budgets",
        note: "Our founder leads strategy, and you deal with the people working on your account.",
      },
      {
        title: "Hours that overlap yours",
        note: "We're online until 1:30pm UK time in winter and 2:30pm in summer, Monday to Friday. Sales enquiries are open 24/7.",
      },
      {
        title: "No mark-up on ad spend",
        note: "You pay Google directly. Our fee is separate and agreed in writing.",
      },
    ],
    details: [
      {
        eyebrow: "The free audit",
        heading: "What we check in your account",
        items: [
          {
            title: "Is the tracking right?",
            note: "Are calls, forms and sales counted once, and are any page views being counted as leads?",
          },
          {
            title: "Where is the waste?",
            note: "Search terms, products, locations and campaigns that spend money and bring nothing back.",
          },
          {
            title: "Is brand hiding the truth?",
            note: "Searches for your own name can make the whole account look healthier than it is. We separate the two.",
          },
          {
            title: "What should happen first?",
            note: "You get a short list of fixes in priority order. Use it with us, your own team or another agency.",
          },
        ],
      },
      {
        eyebrow: "What it costs",
        heading: "What we charge UK businesses",
        items: [
          {
            title: "Ad spend",
            note: "Paid directly to Google from your own account. You set the limit.",
          },
          {
            title: "Management fee",
            note: "From £200 a month. The exact fee depends on the size of the account and the work involved, and we quote it in writing after the free audit.",
          },
        ],
      },
    ],
    related: [
      { label: "Read the Albionshire case study", href: "/case-studies/google-ads-albionshire" },
      { label: "Google Ads management", href: "/services/ppc" },
      { label: "Google Ads audit checklist", href: "/blog/cut-wasted-google-ads-spend" },
      {
        label: "What Google Ads management costs in the UK",
        href: "/blog/google-ads-management-cost-uk",
      },
      { label: "SEO results for a London business", href: "/case-studies/london-door-company" },
    ],
    faqNote: "Quick answers for UK businesses.",
    faqs: [
      {
        q: "Are you based in the UK?",
        a: "No. Our team is in Ahmedabad, India, and we work with UK clients remotely. We're online until 1:30pm UK time in winter and 2:30pm in summer, so calls happen during your morning.",
      },
      {
        q: "How much does Google Ads management cost in the UK?",
        a: "There are two costs: your ad spend, paid directly to Google, and our management fee, which starts at £200 a month. We confirm the exact fee after a free audit, based on the size of your account and the work it needs.",
      },
      {
        q: "What's a sensible starting budget?",
        a: "It depends on what a click costs in your market and what a new customer is worth to you. We'll work out a realistic figure with you before you spend anything.",
      },
      {
        q: "Will I have to give up my current account?",
        a: "No. We work inside your existing account, so you keep the history, the data and the ownership.",
      },
      {
        q: "Do you work with small businesses?",
        a: "Yes. Albionshire spent £1,939 over 3.5 months. What matters is whether your margins and market can support the cost of a click, and we'll tell you honestly if they can't.",
      },
      {
        q: "How long until we see results?",
        a: "Ads can bring traffic within days. Expect two to four weeks before there's enough data to optimise with confidence.",
      },
    ],
    metaTitle: "Google Ads Agency for UK Businesses | Race Digital",
    metaDescription:
      "Google Ads and PPC management for UK businesses. From £200 a month. One retailer went from 293% to 1,507% ROAS. Get a free audit.",
  },
  {
    slug: "outsource-aeo-services-to-india",
    parent: "ai-search-visibility-audit",
    updated: "2026-12-26",
    proofSlugs: ["chatgpt-traffic-albionshire", "search-ai-visibility-audit"],
    proofHeading: "What AI search has done for real clients.",
    nav: "Outsource AEO to India",
    eyebrow: "Outsource AEO and AI SEO to India",
    title: "Outsource AEO to India",
    accent: "and get found in ChatGPT.",
    intro:
      "Your customers now ask ChatGPT and Google's AI who to buy from. We help you show up in those answers, from India, at a price a small business can manage. You see every check, every change and every visit it brings.",
    bullets: [
      "Tested on ChatGPT, Gemini, Perplexity and Copilot",
      "Reported in visits and sales, not just mentions",
      "You own every account and approve every page",
    ],
    aside: "Nobody can promise you the top spot in ChatGPT. We won't either.",
    lead: {
      heading: "AEO, GEO, AI SEO: what you're actually buying",
      body: [
        "Answer engine optimisation (AEO), generative engine optimisation (GEO) and AI SEO are names for the same job: getting your business named when someone asks an AI tool for a recommendation.",
        "Most of that job is good SEO. AI tools lean on pages they can read, facts that agree everywhere, and mentions on sites they trust. So be careful with anyone selling AEO as a secret file or a one-off trick.",
        "For Albionshire, a UK online store, visits from ChatGPT grew from 240 to 842 between two equal 115-day periods in 2026. The later visits brought £2,302 in sales.",
      ],
    },
    offeringsHeading: "What you can hand over",
    offeringsAside: "Give us the work. Keep the decisions.",
    offerings: [
      {
        title: "AI visibility check",
        note: "We ask AI tools the questions your buyers ask, in your country, and record who gets named. You get a screenshot of every answer.",
      },
      {
        title: "Pages that answer buyers",
        note: "Clear service, product, price and comparison pages in UK, US, Canadian or Australian English. You approve them before they go live.",
      },
      {
        title: "Technical fixes",
        note: "We make sure search engines and AI tools can open, read and understand your pages.",
      },
      {
        title: "Facts that match everywhere",
        note: "We correct your name, address, services and prices wherever they disagree, because AI tools repeat what they find.",
      },
      {
        title: "Mentions on other sites",
        note: "Directories, review sites and relevant articles. You see every one.",
      },
      {
        title: "Monthly report",
        note: "The same questions asked again, plus visits, enquiries and sales from AI tools in your own Analytics.",
      },
    ],
    reasonsHeading: "Why hand it to us",
    reasons: [
      {
        title: "Measured in sales",
        note: "We track what AI visitors do on your site, down to orders and enquiries where your tracking allows it.",
      },
      {
        title: "Evidence for every claim",
        note: "For one tour operator we logged 192 AI answers and 120 Google results, each with a screenshot.",
      },
      {
        title: "SEO and AEO together",
        note: "The same fixes often help both, so you don't pay two teams to change the same page.",
      },
      {
        title: "A small team you'll know",
        note: "You deal with the people doing the work, not a rotating account manager.",
      },
    ],
    details: [
      {
        eyebrow: "What it costs",
        heading: "AEO outsourcing prices, honestly",
        table: {
          head: ["Your country", "AEO starts at"],
          rows: [
            ["US", "US$250 a month"],
            ["UK", "£200 a month"],
            ["Canada", "C$350 a month"],
            ["Australia", "A$375 a month"],
          ],
        },
        items: [
          {
            title: "What others charge",
            note: "In December 2026, the smallest AEO plans we found from Indian agencies ran from about US$199 to US$350 a month. Guides to US agency prices put small business plans at US$1,500 or more.",
          },
          {
            title: "What moves the price",
            note: "How many buyer questions we track, how many pages need work, and how many countries you sell in.",
          },
          {
            title: "How we quote",
            note: "A free audit first, then a fixed monthly fee in writing. If basic SEO should come first, we'll tell you.",
          },
        ],
      },
      {
        eyebrow: "Your first 90 days",
        heading: "What happens after you say yes",
        items: [
          {
            title: "Weeks 1 and 2",
            note: "We agree the questions your buyers ask, record today's AI answers and Google results, and set up tracking for AI visits.",
          },
          {
            title: "Weeks 3 to 6",
            note: "We fix pages AI tools can't read, correct facts that disagree, and improve your most important pages.",
          },
          {
            title: "Weeks 7 to 12",
            note: "We add missing answers and work on outside mentions, then ask the same questions again so you can compare.",
          },
        ],
      },
      {
        eyebrow: "Before you hire anyone",
        heading: "Five checks for any AEO agency",
        items: [],
        table: {
          head: ["Ask them", "Good answer", "Warning sign"],
          rows: [
            ["Can you guarantee ChatGPT will recommend us?", "No, and here's why", "Yes, number one in 30 days"],
            ["How will you measure it?", "The same questions every month, plus visits and sales", "A score you can't check"],
            ["What will you change on our site?", "A list of pages, with reasons", "An llms.txt file and little else"],
            ["Who writes the content?", "People, and you approve it", "Hundreds of AI pages a month"],
            ["Who owns the accounts?", "You do", "They do, until you leave"],
          ],
        },
      },
      {
        eyebrow: "Working hours",
        heading: "How our hours fit yours",
        intro:
          "Our office hours are 10am to 7pm India time, Monday to Friday. Sales enquiries are open 24/7.",
        table: {
          head: ["You're in", "Our office hours in your time", "What that means"],
          rows: [
            [
              "London",
              "4:30am to 1:30pm (5:30am to 2:30pm in summer)",
              "We're online for your whole morning",
            ],
            ["Perth", "12:30pm to 9:30pm", "We're online for your whole afternoon"],
            [
              "Sydney or Melbourne",
              "2:30pm to 11:30pm (3:30pm to 12:30am in summer)",
              "Calls in your mid to late afternoon",
            ],
            [
              "New York or Toronto",
              "11:30pm to 8:30am (12:30am to 9:30am in summer)",
              "Work is done overnight. Calls are booked for your morning",
            ],
            [
              "Los Angeles or Vancouver",
              "8:30pm to 5:30am (9:30pm to 6:30am in summer)",
              "Work is done overnight. Calls are booked in advance",
            ],
          ],
        },
        items: [],
      },
    ],
    related: [
      { label: "How to get your business on ChatGPT: 9 steps", href: "/blog/how-to-get-my-business-on-chatgpt" },
      { label: "AI search visibility audit", href: "/services/ai-search-visibility-audit" },
      { label: "Outsource SEO to India", href: "/services/outsource-seo-to-india" },
      { label: "Outsource digital marketing to India: the full guide", href: "/services/outsource-digital-marketing-to-india" },
      { label: "AEO and GEO case studies", href: "/case-studies/category/ai-visibility" },
    ],
    faqNote: "The questions careful buyers ask.",
    faqs: [
      {
        q: "How do I get my business recommended by ChatGPT?",
        a: "Make it easy to find and easy to trust. Publish pages that answer real buyer questions, keep your facts the same everywhere, collect genuine reviews and get mentioned on sites people in your industry use. If ChatGPT business profiles are available to you, claim yours too.",
      },
      {
        q: "How much does it cost to outsource AEO to India?",
        a: "Ours starts at US$250, £200, C$350 or A$375 a month. The smallest plans we found from other Indian agencies in December 2026 ran from about US$199 to US$350 a month.",
      },
      {
        q: "Is it safe to outsource AEO to India?",
        a: "Yes, if you keep control. Own your website, domain and Analytics, and add the agency as a user. Approve content before it's published, and ask to see every outside mention they build.",
      },
      {
        q: "What's the difference between AEO, GEO and SEO?",
        a: "SEO gets your pages found on Google. AEO and GEO get your business named in AI answers. They overlap a lot, and Google treats AEO and GEO for its own AI results as part of SEO.",
      },
      {
        q: "How long does AEO take to work?",
        a: "Usually months, not weeks. Some fixes show sooner, but AI answers change from day to day, so we compare the same questions over time instead of trusting one good result.",
      },
      {
        q: "Can you guarantee we'll appear in ChatGPT?",
        a: "No. Nobody controls what an AI tool says. We commit to the work, the evidence and a clear monthly report.",
      },
    ],
    metaTitle: "Outsource AEO Services to India | Race Digital",
    metaDescription:
      "Outsource AEO and AI SEO to an Indian agency that reports visits and sales from ChatGPT. From US$250, £200, C$350 or A$375 a month.",
  },
  {
    slug: "outsource-seo-to-india",
    parent: "seo",
    updated: "2026-12-25",
    proofSlugs: ["beatroute", "london-door-company", "seo-albionshire"],
    nav: "Outsource SEO to India",
    eyebrow: "Outsource SEO to India",
    title: "Outsource SEO to India",
    accent: "without the usual risks.",
    intro:
      "You've probably had the emails promising page one for $99. This is the other version: a named team, work you can see, links from real sites and reports about enquiries, not just rankings.",
    bullets: [
      "You own every account, page and link",
      "No private blog networks or bulk link packages",
      "A written plan and price before you commit",
    ],
    aside: "If a provider won't show you the links, that's your answer.",
    lead: {
      heading: "What actually goes wrong with outsourced SEO",
      body: [
        "The common story goes like this. The price is low, the monthly report is long and nobody can say what was done. A year later the site has hundreds of links from pages nobody reads, and the enquiries haven't moved.",
        "The cause isn't where the team sits. It's buying activity instead of outcomes. So we agree the pages, the searches and the enquiries we're aiming for first, then report against those.",
        "That's how BeatRoute, a B2B software company, grew organic traffic by 266% and demo bookings by 367%, and how The London Door Company reversed a decline and grew organic traffic by 70% in three months.",
      ],
    },
    offeringsHeading: "What you can hand over",
    offeringsAside: "Give us the work. Keep the decisions.",
    offerings: [
      {
        title: "Technical SEO",
        note: "Crawling, indexing, speed, redirects and structured data, fixed by us or written up for your developer.",
      },
      {
        title: "Keyword and page planning",
        note: "One clear target for each page, based on what your customers search for in your country.",
      },
      {
        title: "On-page work and content",
        note: "Service pages, guides and product copy in UK, US, Canadian or Australian English. You approve them before they go live.",
      },
      {
        title: "Link building",
        note: "Manual outreach to relevant sites. You see every link, every month.",
      },
      {
        title: "Local SEO",
        note: "Google Business Profile, citations and location pages for the areas you serve.",
      },
      {
        title: "Reporting",
        note: "Rankings, traffic, enquiries and the work completed, with next month's plan.",
      },
    ],
    reasonsHeading: "Why hand it to us",
    reasons: [
      {
        title: "Results with numbers",
        note: "Our case studies show the starting point, the timescale and the result.",
      },
      {
        title: "A small team you'll know",
        note: "You deal with the people doing the work, not a rotating account manager.",
      },
      {
        title: "Google's rules, in writing",
        note: "No bought links, no private networks and no copied content.",
      },
      {
        title: "AI search included",
        note: "We check whether ChatGPT and Google's AI answers mention you, and work on the gaps.",
      },
    ],
    details: [
      {
        eyebrow: "Who does what",
        heading: "What to outsource, and what to keep",
        items: [],
        table: {
          head: ["Task", "Who should do it", "Why"],
          rows: [
            [
              "Technical fixes and audits",
              "Us",
              "Specialist work that doesn't need local knowledge",
            ],
            ["Keyword research", "Us, checked by you", "You know which enquiries are worth having"],
            [
              "Writing and page updates",
              "Us, approved by you",
              "You check the facts, tone and local detail",
            ],
            ["Link outreach", "Us, visible to you", "You should be able to veto any site"],
            ["Offers, pricing and brand", "You", "Nobody outside should decide these"],
            ["Account and domain ownership", "You", "Always. Add us as users"],
          ],
        },
      },
      {
        eyebrow: "Your first 90 days",
        heading: "What happens after you say yes",
        items: [
          {
            title: "Week 1",
            note: "You add us to Search Console and Analytics as users. We audit the site and agree the target searches.",
          },
          {
            title: "Weeks 2 to 4",
            note: "We fix what blocks Google, and improve pages that already get impressions.",
          },
          {
            title: "Months 2 and 3",
            note: "New pages, internal links and the first outreach. You get a report and a plan each month.",
          },
        ],
      },
      {
        eyebrow: "Working hours",
        heading: "How our hours fit yours",
        intro:
          "Our office hours are 10am to 7pm India time, Monday to Friday. Sales enquiries are open 24/7.",
        table: {
          head: ["You're in", "Our office hours in your time", "What that means"],
          rows: [
            [
              "London",
              "4:30am to 1:30pm (5:30am to 2:30pm in summer)",
              "We're online for your whole morning",
            ],
            ["Perth", "12:30pm to 9:30pm", "We're online for your whole afternoon"],
            [
              "Sydney or Melbourne",
              "2:30pm to 11:30pm (3:30pm to 12:30am in summer)",
              "Calls in your mid to late afternoon",
            ],
            [
              "New York or Toronto",
              "11:30pm to 8:30am (12:30am to 9:30am in summer)",
              "Work is done overnight. Calls are booked for your morning",
            ],
            [
              "Los Angeles or Vancouver",
              "8:30pm to 5:30am (9:30pm to 6:30am in summer)",
              "Work is done overnight. Calls are booked in advance",
            ],
          ],
        },
        items: [],
      },
      {
        eyebrow: "What it costs",
        heading: "SEO outsourcing prices, honestly",
        table: {
          head: ["Your country", "SEO starts at"],
          rows: [
            ["UK", "£200 a month"],
            ["US", "US$250 a month"],
            ["Canada", "C$350 a month"],
            ["Australia", "A$375 a month"],
          ],
        },
        items: [
          {
            title: "What others charge",
            note: "In December 2026, published starting prices from Indian agencies ran from about US$200 to US$500 a month.",
          },
          {
            title: "What moves the price",
            note: "How many pages need work, how much content you need, and how strong your competitors are.",
          },
          {
            title: "How we quote",
            note: "A free audit first, then a fixed monthly fee in writing. Links and content are itemised, so you can see what you're paying for.",
          },
        ],
      },
    ],
    related: [
      { label: "Outsource AEO to India", href: "/services/outsource-aeo-services-to-india" },
      {
        label: "SEO services for small businesses",
        href: "/services/seo",
      },
      {
        label: "Outsource digital marketing to India: the full guide",
        href: "/services/outsource-digital-marketing-to-india",
      },
      {
        label: "Outsource Google Ads to India",
        href: "/services/outsource-google-ads-to-india",
      },
      {
        label: "SEO case studies",
        href: "/case-studies/category/seo",
      },
    ],
    faqNote: "The questions careful buyers ask.",
    faqs: [
      {
        q: "Is it safe to outsource SEO to India?",
        a: "Yes, if you keep control. Own your domain, website, Search Console and Analytics, and add the agency as a user. Ask to see every link they build. Those two habits prevent most of the horror stories.",
      },
      {
        q: "How much does it cost to outsource SEO to India?",
        a: "Ours starts at £200, US$250, C$350 or A$375 a month. Other Indian agencies published starting prices of US$200 to US$500 when we checked in December 2026. Be careful with packages that promise hundreds of links, because those can harm your site.",
      },
      {
        q: "How do I check an Indian SEO agency before hiring?",
        a: "Ask for a case study with dates, a sample report, a list of recent links and the name of the person doing the work. Then read independent reviews on sites such as Clutch.",
      },
      {
        q: "Will you sign an NDA?",
        a: "Yes. Send us yours, or ask for ours, before you share any access.",
      },
      {
        q: "Who writes the content?",
        a: "Our team writes it, and you approve it before it's published. We follow the spelling and style of your country.",
      },
      {
        q: "Do you guarantee rankings?",
        a: "No. Google says nobody can guarantee a number one position. We commit to the work, the reporting and a clear plan.",
      },
    ],
    metaTitle: "Outsource SEO to India Without the Risks | Race Digital",
    metaDescription:
      "Outsource SEO to India with a named team, visible links and accounts you own. From £200 or US$250 a month. See the hours, prices and process.",
  },
  {
    slug: "outsource-google-ads-to-india",
    parent: "ppc",
    updated: "2026-12-25",
    proofSlugs: ["google-ads-albionshire", "icebeanie", "google-ad-grants-american-go-foundation"],
    nav: "Outsource Google Ads to India",
    eyebrow: "Outsource Google Ads & PPC to India",
    title: "Outsource Google Ads",
    accent: "to a team in India.",
    intro:
      "Hand over the weekly work on your Google Ads and keep the account, the data and the final say. Management starts at £200 or US$250 a month, plus your ad spend.",
    bullets: [
      "You keep admin access and pay Google directly",
      "Search terms and bids reviewed every week",
      "Free account audit before you commit",
    ],
    aside: "The account stays yours. So does the history.",
    lead: {
      heading: "When outsourcing PPC pays off",
      body: [
        "Google Ads is a good job to outsource. It needs steady weekly attention, the results are measurable, and everything happens inside an account you own and can check at any time.",
        "It pays off when your offer already sells but nobody has time to run the account properly. The usual signs are campaigns untouched for months, search terms nobody reads and conversions that don't match your sales.",
        "Albionshire Diagnostics, a UK retailer, came to us like that. Between 1 September and 15 December 2026, £1,939 of spend produced £29,218 of conversion value. Return on ad spend went from 293% to 1,507%.",
      ],
    },
    offeringsHeading: "What you can hand over",
    offeringsAside: "The weekly work most accounts never get.",
    offerings: [
      {
        title: "Account audit and clean-up",
        note: "Tracking, wasted spend, match types and structure, checked and fixed first.",
      },
      {
        title: "Search campaigns",
        note: "Keywords, ads and negatives built around people who are ready to buy or enquire.",
      },
      {
        title: "Shopping and Performance Max",
        note: "Feed fixes and product groups built around your best sellers.",
      },
      {
        title: "Conversion tracking",
        note: "Calls, forms and sales in GA4 and Google Ads, tested before we scale.",
      },
      {
        title: "Landing pages",
        note: "Written and built to match the ad, in your country's English.",
      },
      {
        title: "Google Ad Grants",
        note: "For nonprofits: suspension recovery, rebuilds and monthly management.",
      },
    ],
    reasonsHeading: "Why hand it to us",
    reasons: [
      {
        title: "Proof with dates and spend",
        note: "Read the full numbers behind our Google Ads case studies, including the account screenshots.",
      },
      {
        title: "Small budgets welcome",
        note: "Albionshire spent £1,939 over three and a half months.",
      },
      {
        title: "Direct access",
        note: "You talk to the person in the account.",
      },
      {
        title: "Easy to check",
        note: "Google records every change. Open the change history any time to see our work.",
      },
    ],
    details: [
      {
        eyebrow: "Who controls what",
        heading: "What you keep, and what we do",
        items: [],
        table: {
          head: ["", "You", "Us"],
          rows: [
            ["Google Ads account", "Owner and admin", "Access as a manager, removable at any time"],
            ["Ad spend", "You pay Google directly", "We never handle it"],
            ["Budget", "You set the limit", "We advise, and stay within it"],
            ["Ads and landing pages", "You approve the messaging", "We write, build and test"],
            [
              "Search terms, bids and negatives",
              "See everything in change history",
              "We do the work every week",
            ],
            ["Reporting", "One clear report a month", "We write it, with the next month's plan"],
          ],
        },
      },
      {
        eyebrow: "Your first month",
        heading: "What happens after you say yes",
        items: [
          {
            title: "Days 1 to 5",
            note: "You grant access. We check tracking and list the biggest leaks.",
          },
          {
            title: "Weeks 1 and 2",
            note: "We fix tracking, pause what isn't earning and rebuild the core campaigns.",
          },
          {
            title: "Weeks 3 and 4",
            note: "Weekly search term and bid reviews, then your first report and next month's plan.",
          },
        ],
      },
      {
        eyebrow: "Working hours",
        heading: "How our hours fit yours",
        intro:
          "Our office hours are 10am to 7pm India time, Monday to Friday. Sales enquiries are open 24/7.",
        table: {
          head: ["You're in", "Our office hours in your time", "What that means"],
          rows: [
            [
              "London",
              "4:30am to 1:30pm (5:30am to 2:30pm in summer)",
              "We're online for your whole morning",
            ],
            ["Perth", "12:30pm to 9:30pm", "We're online for your whole afternoon"],
            [
              "Sydney or Melbourne",
              "2:30pm to 11:30pm (3:30pm to 12:30am in summer)",
              "Calls in your mid to late afternoon",
            ],
            [
              "New York or Toronto",
              "11:30pm to 8:30am (12:30am to 9:30am in summer)",
              "Work is done overnight. Calls are booked for your morning",
            ],
            [
              "Los Angeles or Vancouver",
              "8:30pm to 5:30am (9:30pm to 6:30am in summer)",
              "Work is done overnight. Calls are booked in advance",
            ],
          ],
        },
        items: [],
      },
      {
        eyebrow: "What it costs",
        heading: "Outsourced PPC pricing",
        table: {
          head: ["Your country", "Google Ads management starts at"],
          rows: [
            ["UK", "£200 a month"],
            ["US", "US$250 a month"],
            ["Canada", "C$350 a month"],
            ["Australia", "A$375 a month"],
          ],
        },
        items: [
          {
            title: "Our fee",
            note: "The prices above are for small accounts. We confirm your exact fee in writing after the free audit.",
          },
          {
            title: "Your ad spend",
            note: "Paid straight to Google from your own card. We don't add a mark-up.",
          },
          {
            title: "What others charge",
            note: "In December 2026, the lowest published price we found from an Indian provider was US$249 a month for one platform.",
          },
        ],
      },
    ],
    related: [
      {
        label: "Google Ads management",
        href: "/services/ppc",
      },
      {
        label: "Google Ads for UK businesses",
        href: "/services/google-ads-uk",
      },
      {
        label: "What Google Ads management costs in the UK",
        href: "/blog/google-ads-management-cost-uk",
      },
      {
        label: "Audit your own account in 10 steps",
        href: "/blog/cut-wasted-google-ads-spend",
      },
      {
        label: "Outsource digital marketing to India: the full guide",
        href: "/services/outsource-digital-marketing-to-india",
      },
    ],
    faqNote: "The questions careful buyers ask.",
    faqs: [
      {
        q: "Can I outsource Google Ads to India safely?",
        a: "Yes. Keep the account in your name, stay the admin and pay Google directly. Then an agency can never lock you out or hide what was spent.",
      },
      {
        q: "How much does it cost to outsource Google Ads management to India?",
        a: "Our management starts at £200, US$250, C$350 or A$375 a month, plus ad spend. We confirm the exact fee after a free audit.",
      },
      {
        q: "Will your team understand my market?",
        a: "We start from your real search terms, not guesses. You approve the ad copy, so local wording is checked by someone who lives there.",
      },
      {
        q: "What if I already have an agency?",
        a: "We can audit the account first and tell you honestly whether it's being run well. If it is, stay where you are.",
      },
      {
        q: "Do you do white label PPC for agencies?",
        a: "Yes. We work under your brand and sign your NDA before we see any client accounts.",
      },
      {
        q: "How do I stop?",
        a: "Remove our access to the account. You keep the campaigns, the data and the history.",
      },
    ],
    metaTitle: "Outsource Google Ads & PPC to India | Race Digital",
    metaDescription:
      "Outsource Google Ads to India from £200 or US$250 a month. You keep the account and pay Google directly. See our results, hours and prices. Free audit.",
  },
  {
    slug: "outsource-social-media-to-india",
    parent: "social-media",
    updated: "2026-12-25",
    proofSlugs: ["meta-ads-vintage-classic-car-hire", "warranty67"],
    nav: "Outsource Social Media to India",
    eyebrow: "Outsource social media management to India",
    title: "Outsource social media",
    accent: "management to India.",
    intro:
      "We plan, design, write, edit and schedule your social media. You approve the calendar and get your evenings back.",
    bullets: [
      "You approve every post before it goes live",
      "Designer, writer and video editor in one team",
      "Your accounts and logins stay yours",
    ],
    aside: "Local knowledge from you. The hours from us.",
    lead: {
      heading: "What to outsource, and what only you can do",
      body: [
        "Social media goes wrong offshore when the agency has to guess: stock photos, the wrong season and captions no local customer would write. A team thousands of miles away can't take a photo of your shop.",
        "So we split the job. You send raw photos, short clips and what's happening this month. We turn them into a full calendar of posts and reels in your brand style, then schedule them for your time zone.",
        "It takes you minutes instead of hours, and the content still looks and sounds like your business.",
      ],
    },
    offeringsHeading: "What you can hand over",
    offeringsAside: "The making, the posting and the watching.",
    offerings: [
      {
        title: "Monthly calendar",
        note: "Built around your offers, local holidays and the questions customers ask.",
      },
      {
        title: "Design",
        note: "Posts, carousels and stories in your brand colours and style.",
      },
      {
        title: "Reels and short video",
        note: "You film on your phone. We cut, caption and finish it.",
      },
      {
        title: "Captions",
        note: "Written in your country's English and your tone of voice.",
      },
      {
        title: "Scheduling",
        note: "Published at times that suit your customers, not ours.",
      },
      {
        title: "Comments and messages",
        note: "Routine replies handled, sales enquiries passed to you.",
      },
    ],
    reasonsHeading: "Why hand it to us",
    reasons: [
      {
        title: "Made by specialists",
        note: "A writer, a designer and a video editor work on your content together.",
      },
      {
        title: "Nothing goes live unseen",
        note: "You approve the calendar first, every month.",
      },
      {
        title: "Honest about leads",
        note: "Organic posts build trust slowly. If you need enquiries now, we'll suggest ads.",
      },
      {
        title: "Ads from the same team",
        note: "For Warranty67, a US company, our Facebook and Instagram ads brought in 2,090 leads at $2.65 each.",
      },
    ],
    details: [
      {
        eyebrow: "The split",
        heading: "Who does what each month",
        items: [],
        table: {
          head: ["You", "Us"],
          rows: [
            ["Send photos, clips and news from the business", "Plan the calendar around them"],
            ["Approve or change the calendar", "Design, write and edit every post"],
            [
              "Answer questions only you can answer",
              "Schedule posts and reply to routine comments",
            ],
            ["Follow up sales enquiries", "Pass them on and report what worked"],
          ],
        },
      },
      {
        eyebrow: "Your first month",
        heading: "What happens after you say yes",
        items: [
          {
            title: "Week 1",
            note: "A call about your business, customers and style. We agree the platforms and the number of posts.",
          },
          {
            title: "Week 2",
            note: "You get the first calendar with finished designs. You comment and we adjust.",
          },
          {
            title: "Weeks 3 and 4",
            note: "Posts go live. We track what works and plan the next month.",
          },
        ],
      },
      {
        eyebrow: "Working hours",
        heading: "How our hours fit yours",
        intro:
          "Our office hours are 10am to 7pm India time, Monday to Friday. Sales enquiries are open 24/7.",
        table: {
          head: ["You're in", "Our office hours in your time", "What that means"],
          rows: [
            [
              "London",
              "4:30am to 1:30pm (5:30am to 2:30pm in summer)",
              "We're online for your whole morning",
            ],
            ["Perth", "12:30pm to 9:30pm", "We're online for your whole afternoon"],
            [
              "Sydney or Melbourne",
              "2:30pm to 11:30pm (3:30pm to 12:30am in summer)",
              "Calls in your mid to late afternoon",
            ],
            [
              "New York or Toronto",
              "11:30pm to 8:30am (12:30am to 9:30am in summer)",
              "Work is done overnight. Calls are booked for your morning",
            ],
            [
              "Los Angeles or Vancouver",
              "8:30pm to 5:30am (9:30pm to 6:30am in summer)",
              "Work is done overnight. Calls are booked in advance",
            ],
          ],
        },
        items: [],
      },
      {
        eyebrow: "What it costs",
        heading: "Social media outsourcing prices",
        table: {
          head: ["Your country", "Social media management starts at"],
          rows: [
            ["UK", "£200 a month"],
            ["US", "US$250 a month"],
            ["Canada", "C$350 a month"],
            ["Australia", "A$375 a month"],
          ],
        },
        items: [
          {
            title: "What moves the price",
            note: "The number of platforms, posts and videos each month.",
          },
          {
            title: "How we quote",
            note: "We agree the scope with you, then give you a fixed monthly fee in writing.",
          },
          {
            title: "Ad spend is separate",
            note: "If you run ads as well, you pay Meta or LinkedIn directly.",
          },
        ],
      },
    ],
    related: [
      {
        label: "Social media management",
        href: "/services/social-media",
      },
      {
        label: "Facebook and Instagram ads",
        href: "/services/paid-social-ads",
      },
      {
        label: "Outsource digital marketing to India: the full guide",
        href: "/services/outsource-digital-marketing-to-india",
      },
    ],
    faqNote: "The questions careful buyers ask.",
    faqs: [
      {
        q: "Can an Indian team write for my local audience?",
        a: "Yes, with your input. We follow your country's spelling and holidays, and you approve every caption, so nothing odd slips through.",
      },
      {
        q: "Is it safe to give you access to our accounts?",
        a: "Use Meta Business Suite or LinkedIn page roles to add us as users. You never share a password, and you can remove us at any time.",
      },
      {
        q: "What do you need from us each month?",
        a: "Photos, short phone videos and a few notes on offers or news. We'll send you a simple list.",
      },
      {
        q: "How much does it cost?",
        a: "It starts at £200, US$250, C$350 or A$375 a month. The exact fee depends on platforms, posts and video, and we confirm it in writing after a short call.",
      },
      {
        q: "Which platforms do you manage?",
        a: "Mainly Instagram, Facebook and LinkedIn, plus short video for TikTok and YouTube.",
      },
    ],
    metaTitle: "Outsource Social Media Management to India | Race Digital",
    metaDescription:
      "Outsource social media management to India. You send photos and approve the calendar. We do the rest. From £200 or US$250 a month.",
    proofHeading: "What our social media team has done.",
  },
  {
    slug: "outsource-web-development-to-india",
    parent: "web-design",
    updated: "2026-12-25",
    proofSlugs: ["icebeanie", "wordpress-malware-recovery", "naan-kabob"],
    nav: "Outsource Web Development to India",
    eyebrow: "Outsource web development to India",
    title: "Outsource web development",
    accent: "to India, with a clear scope.",
    intro:
      "Business websites, online stores and landing pages, designed and built by a small team in India. Scope and price agreed in writing, and everything in your name from day one.",
    bullets: [
      "Fixed scope and price before work begins",
      "See the build on a private link as it happens",
      "You own the domain, code and content",
    ],
    aside: "Most bad builds start with a vague brief, not a bad developer.",
    lead: {
      heading: "Why outsourced websites go wrong",
      body: [
        'It\'s rarely the code. The scope was three lines in an email, nobody agreed what "finished" meant, and the client first saw the site a week before launch. Then every change became an argument.',
        "We work the other way round. Before we start, you get a written list of pages, features, dates and costs. You see designs before we build, and the working site on a private link as it takes shape.",
        "We also run SEO and Google Ads, so the site is planned to be found and to turn visitors into enquiries. It isn't an afterthought.",
      ],
    },
    offeringsHeading: "What you can hand over",
    offeringsAside: "From a landing page to a full online store.",
    offerings: [
      {
        title: "Business websites",
        note: "A clear page for each service, written to bring in enquiries.",
      },
      {
        title: "WordPress",
        note: "New builds, rebuilds and fixes on a site your team can edit.",
      },
      {
        title: "Shopify and ecommerce",
        note: "Product pages, collections, checkout and tracking for Shopping ads.",
      },
      {
        title: "Redesigns",
        note: "A better site with redirects in place, so you protect the rankings you have.",
      },
      {
        title: "Landing pages",
        note: "Pages for Google and Meta ads, built to match the campaign.",
      },
      {
        title: "Repairs and security",
        note: "Hacked, slow or broken sites cleaned up and hardened.",
      },
    ],
    reasonsHeading: "Why hand it to us",
    reasons: [
      {
        title: "Sites you can visit",
        note: "See websites we've built for businesses in the UK, US and Canada.",
      },
      {
        title: "Designer and developer together",
        note: "You talk to both of them, not a sales layer.",
      },
      {
        title: "SEO built in",
        note: "Structure, speed and redirects are planned before the first page is built.",
      },
      {
        title: "Here after launch",
        note: "Fixes, new pages and updates once the site is live.",
      },
    ],
    details: [
      {
        eyebrow: "How it runs",
        heading: "From brief to launch",
        items: [
          {
            title: "1. Scope",
            note: "A call, then a written list of pages, features, dates and price.",
          },
          {
            title: "2. Contract and NDA",
            note: "Signed before we get access. It says you own the finished work.",
          },
          {
            title: "3. Design and build",
            note: "You approve the design, then watch the build on a private link.",
          },
          {
            title: "4. Launch",
            note: "We test forms, speed, mobile and tracking, set up redirects and hand over the keys.",
          },
        ],
      },
      {
        eyebrow: "Protect yourself",
        heading: "Five things to insist on, with any agency",
        items: [],
        table: {
          head: ["Insist on", "Because"],
          rows: [
            ["The domain and hosting in your name", "If you fall out, you keep the website"],
            ["A written scope", "It settles what's included and what's extra"],
            ["Payment by milestone", "You pay for finished stages, not promises"],
            [
              "Ownership written into the contract",
              "Paying for work doesn't always transfer the rights to it",
            ],
            ["Admin access and a full backup at the end", "You can move to anyone, at any time"],
          ],
        },
      },
      {
        eyebrow: "Working hours",
        heading: "How our hours fit yours",
        intro:
          "Our office hours are 10am to 7pm India time, Monday to Friday. Sales enquiries are open 24/7.",
        table: {
          head: ["You're in", "Our office hours in your time", "What that means"],
          rows: [
            [
              "London",
              "4:30am to 1:30pm (5:30am to 2:30pm in summer)",
              "We're online for your whole morning",
            ],
            ["Perth", "12:30pm to 9:30pm", "We're online for your whole afternoon"],
            [
              "Sydney or Melbourne",
              "2:30pm to 11:30pm (3:30pm to 12:30am in summer)",
              "Calls in your mid to late afternoon",
            ],
            [
              "New York or Toronto",
              "11:30pm to 8:30am (12:30am to 9:30am in summer)",
              "Work is done overnight. Calls are booked for your morning",
            ],
            [
              "Los Angeles or Vancouver",
              "8:30pm to 5:30am (9:30pm to 6:30am in summer)",
              "Work is done overnight. Calls are booked in advance",
            ],
          ],
        },
        items: [],
      },
      {
        eyebrow: "What it costs",
        heading: "Website prices, honestly",
        table: {
          head: ["Your country", "A small website, up to five pages, starts at"],
          rows: [
            ["UK", "£400"],
            ["US", "US$500"],
            ["Canada", "C$700"],
            ["Australia", "A$750"],
          ],
        },
        items: [
          {
            title: "What moves the price",
            note: "The number of pages, custom design, products, bookings, payments and who writes the content.",
          },
          {
            title: "How we quote",
            note: "A fixed price in writing after we've agreed the scope. If you add something, you get a new price first.",
          },
          {
            title: "Running costs",
            note: "Domain, hosting, themes and plugins are paid by you, in your name, so nothing is held back.",
          },
        ],
      },
    ],
    related: [
      {
        label: "Website design and development",
        href: "/services/web-design",
      },
      {
        label: "Landing pages that convert",
        href: "/blog/landing-pages-that-convert",
      },
      {
        label: "Outsource SEO to India",
        href: "/services/outsource-seo-to-india",
      },
      {
        label: "Outsource digital marketing to India: the full guide",
        href: "/services/outsource-digital-marketing-to-india",
      },
    ],
    faqNote: "The questions careful buyers ask.",
    faqs: [
      {
        q: "Is it safe to outsource web development to India?",
        a: "Yes, if you own the domain and hosting, agree a written scope and pay by milestone. Those three things protect you with any agency, anywhere.",
      },
      {
        q: "How much does it cost to outsource a website to India?",
        a: "A small site of up to five pages starts at £400, US$500, C$700 or A$750. Online stores and custom features cost more. You get a fixed price in writing before any work begins.",
      },
      {
        q: "Who owns the code and design?",
        a: "You do. We put it in the contract.",
      },
      {
        q: "Will you sign an NDA?",
        a: "Yes, before you share access or plans.",
      },
      {
        q: "What if I don't like the design?",
        a: "You see and approve the design before we build. Changing a design is quick. Changing a finished site isn't.",
      },
      {
        q: "Can you take over a half-finished website?",
        a: "Often, yes. We review what's there first and tell you whether it's cheaper to finish it or start again.",
      },
    ],
    metaTitle: "Outsource Web Development to India | Race Digital",
    metaDescription:
      "Outsource web development to India from £400 or US$500, with a fixed scope and full ownership. See sites we've built and how to stay protected.",
    showPortfolio: true,
  },
  {
    slug: "outsource-digital-marketing-to-india",
    parent: "services",
    updated: "2026-12-25",
    proofSlugs: ["google-ads-albionshire", "beatroute", "warranty67"],
    nav: "Outsource Digital Marketing to India",
    eyebrow: "Outsource digital marketing to India",
    title: "Outsource digital marketing to India:",
    accent: "a straight guide for buyers.",
    intro:
      "What it costs, what can go wrong and how to choose an agency, written by one. Use it to check us, or anyone else on your list.",
    bullets: [
      "Real prices, collected in December 2026",
      "Ten checks to run before you sign",
      "How the hours work for your country",
    ],
    aside: "A good agency won't mind any of these questions.",
    lead: {
      heading: "Is outsourcing to India a good idea?",
      body: [
        "For most small businesses the answer is: for some of the work, yes. Google Ads, SEO, content production and web development all travel well. The work happens online, and you can check it from anywhere.",
        "What doesn't travel is your knowledge of your customers, your offers and your brand. Businesses that hand those over too are usually the ones who end up disappointed.",
        "The saving is real, but it isn't the best reason. A small budget at home often buys a few hours a month. The same money in India can buy a team that works on your account every week.",
      ],
    },
    offeringsHeading: "What you can outsource",
    offeringsAside: "Four jobs that work well from a distance.",
    offerings: [
      {
        title: "Google Ads and PPC",
        note: "Measurable, weekly work inside an account you own. Often the safest place to start.",
      },
      {
        title: "SEO",
        note: "Technical fixes, content and links. Ask to see every link.",
      },
      {
        title: "Social media",
        note: "Design, editing and scheduling. You supply the photos and the local detail.",
      },
      {
        title: "Web development",
        note: "Works well with a written scope, milestones and everything in your name.",
      },
    ],
    reasonsHeading: "What a good agency does without being asked",
    reasons: [
      {
        title: "Leaves you in control",
        note: "Your accounts, your domain, your data. They're added as users.",
      },
      {
        title: "Names the person",
        note: "You know who does the work and can speak to them.",
      },
      {
        title: "Shows proof with dates",
        note: "Case studies with a start, an end and real numbers.",
      },
      {
        title: "Tells you no",
        note: "They say when a channel won't work for you.",
      },
    ],
    details: [
      {
        eyebrow: "Before you sign",
        heading: "Ten checks for any agency in India",
        items: [],
        table: {
          head: ["Check", "A good sign", "Walk away if"],
          rows: [
            [
              "Reviews",
              "Independent reviews on Clutch or Google that you can verify",
              "The only reviews are on their own website",
            ],
            [
              "Case studies",
              "Dates, spend and before-and-after numbers",
              "Only percentages, with no client or timescale",
            ],
            [
              "Ownership",
              "Everything is in your name",
              "They set up accounts under their own login",
            ],
            ["Who does the work", "You meet them before you sign", "They avoid the question"],
            ["Links", "A list of every link they build", "They call their method a secret"],
            ["Promises", "A plan and a realistic timescale", "Guaranteed number one rankings"],
            [
              "Price",
              "A written scope behind the number",
              "A price with no list of what's included",
            ],
            [
              "Contract",
              "Clear notice period and ownership terms",
              "A long lock-in before you've seen any work",
            ],
            [
              "Hours",
              "A fixed call time that suits you",
              '"We\'re available any time", with no detail',
            ],
            [
              "A small test",
              "They're happy to start with an audit or one project",
              "Pressure to sign for everything today",
            ],
          ],
        },
      },
      {
        eyebrow: "What it costs",
        heading: "What Indian agencies charge in 2026",
        table: {
          head: ["Service", "Prices we found from Indian agencies", "Our starting price"],
          rows: [
            ["SEO", "US$200 to US$500 a month", "£200 a month / US$250 / C$350 / A$375"],
            [
              "Google Ads management",
              "US$249 a month at the one provider we found",
              "£200 a month / US$250 / C$350 / A$375, plus ad spend",
            ],
            [
              "Social media management",
              "US$249 to US$390 a month",
              "£200 a month / US$250 / C$350 / A$375",
            ],
            [
              "Small website, up to five pages",
              "US$100 to US$2,800, mostly US$500 to US$1,500",
              "£400 / US$500 / C$700 / A$750",
            ],
          ],
        },
        items: [
          {
            title: "What a starting price means",
            note: "The smallest scope that's worth doing. Larger sites, tougher markets and bigger ad accounts cost more.",
          },
          {
            title: "What's extra",
            note: "Ad spend is always separate, and you pay Google or Meta directly.",
          },
          {
            title: "How to compare",
            note: "Give every agency the same written scope. Then compare what's included, not only the price.",
          },
        ],
        intro:
          "We checked published starting prices for Indian agencies in December 2026. Many don't show any. The lowest price rarely includes much, so always ask what you get for it.",
      },
      {
        eyebrow: "Working hours",
        heading: "How our hours fit yours",
        intro:
          "Our office hours are 10am to 7pm India time, Monday to Friday. Sales enquiries are open 24/7.",
        table: {
          head: ["You're in", "Our office hours in your time", "What that means"],
          rows: [
            [
              "London",
              "4:30am to 1:30pm (5:30am to 2:30pm in summer)",
              "We're online for your whole morning",
            ],
            ["Perth", "12:30pm to 9:30pm", "We're online for your whole afternoon"],
            [
              "Sydney or Melbourne",
              "2:30pm to 11:30pm (3:30pm to 12:30am in summer)",
              "Calls in your mid to late afternoon",
            ],
            [
              "New York or Toronto",
              "11:30pm to 8:30am (12:30am to 9:30am in summer)",
              "Work is done overnight. Calls are booked for your morning",
            ],
            [
              "Los Angeles or Vancouver",
              "8:30pm to 5:30am (9:30pm to 6:30am in summer)",
              "Work is done overnight. Calls are booked in advance",
            ],
          ],
        },
        items: [],
      },
      {
        eyebrow: "Start small",
        heading: "How to test an agency without much risk",
        items: [
          {
            title: "1. Ask for an audit",
            note: "It shows how they think. Ours is free.",
          },
          {
            title: "2. Give them one job",
            note: "One campaign, one landing page or one month of SEO.",
          },
          {
            title: "3. Judge the working week",
            note: "Were they on time, clear and honest? That tells you more than the first result.",
          },
        ],
      },
    ],
    related: [
      { label: "Outsource AEO to India", href: "/services/outsource-aeo-services-to-india" },
      {
        label: "Outsource Google Ads to India",
        href: "/services/outsource-google-ads-to-india",
      },
      {
        label: "Outsource SEO to India",
        href: "/services/outsource-seo-to-india",
      },
      {
        label: "Outsource social media to India",
        href: "/services/outsource-social-media-to-india",
      },
      {
        label: "Outsource web development to India",
        href: "/services/outsource-web-development-to-india",
      },
      {
        label: "Meet our team",
        href: "/team",
      },
      {
        label: "Read our case studies",
        href: "/case-studies",
      },
    ],
    faqNote: "Quick answers before you shortlist anyone.",
    faqs: [
      {
        q: "Is it safe to outsource digital marketing to India?",
        a: "Yes, if you keep ownership of your accounts, domain and data, and add the agency as a user. Most problems come from handing over control, not from the location.",
      },
      {
        q: "How much can I save?",
        a: "It depends on the agencies you compare. Ask each one for the same written scope, then compare the hours and the work, not just the price.",
      },
      {
        q: "How do Indian agencies take payment from overseas?",
        a: "Usually by bank transfer or a service such as Wise, monthly or by milestone. Never send your ad spend through the agency. Pay Google or Meta directly.",
      },
      {
        q: "Will there be a language problem?",
        a: "Speak to the person who'll do the work before you sign. That call tells you more than any certificate.",
      },
      {
        q: "Who protects my customers' data?",
        a: "You're still responsible for it under your own country's privacy law. Share only what's needed, use user-level access and put confidentiality in the contract.",
      },
      {
        q: "Which service should I outsource first?",
        a: "Usually Google Ads or a landing page. Both are easy to measure, so you'll know within weeks whether the agency is any good.",
      },
    ],
    metaTitle: "Outsource Digital Marketing to India: 2026 Guide | Race Digital",
    metaDescription:
      "Thinking of outsourcing digital marketing to India? See real 2026 prices, ten checks to run before you sign, how the hours work and which jobs to start with.",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug)!;
}

/**
 * How the services fit together. One main page per topic, with narrower pages under it.
 * Drives the menu, the services page and breadcrumbs. A new page must be added here with its own
 * search intent, so two pages never chase the same search.
 */
export const serviceGroups: { main: string; children: string[] }[] = [
  { main: "ppc", children: ["google-ads-uk", "google-ad-grants-nonprofits"] },
  { main: "seo", children: ["content-marketing", "link-building"] },
  { main: "social-media", children: ["paid-social-ads"] },
  { main: "web-design", children: [] },
  { main: "ai-search-visibility-audit", children: [] },
];

export const OUTSOURCE_GUIDE = "outsource-digital-marketing-to-india";

/** Pages under the outsourcing guide, in menu order. */
export const outsourceChildren = [
  { slug: "outsource-seo-to-india", label: "Outsource SEO" },
  { slug: "outsource-google-ads-to-india", label: "Outsource Google Ads" },
  { slug: "outsource-social-media-to-india", label: "Outsource social media" },
  { slug: "outsource-web-development-to-india", label: "Outsource web development" },
  { slug: "outsource-aeo-services-to-india", label: "Outsource AEO (AI search)" },
];

/** One line per page saying when to pick it. Shown wherever related services are listed. */
export const serviceNotes: Record<string, string> = {
  ppc: "Paid clicks from Google Search, Shopping and Performance Max.",
  "google-ads-uk": "The same service for UK accounts, priced in pounds.",
  "google-ad-grants-nonprofits": "Free Google Search ads, for eligible nonprofits only.",
  seo: "Getting found on Google without paying per click: technical fixes, content and links.",
  "content-marketing": "Pick this if you only need the writing: guides, articles and page copy.",
  "link-building": "Pick this if your site is in good shape and only needs links.",
  "social-media": "Posts, reels and replies on your own profiles. No ad spend needed.",
  "paid-social-ads": "Paid campaigns on Facebook, Instagram and LinkedIn, for leads and sales.",
  "web-design": "A new website or a rebuild, on WordPress, Shopify or custom code.",
  "ai-search-visibility-audit": "A check of how often AI tools and Google name your business, with a fix list.",
  [OUTSOURCE_GUIDE]: "New to hiring in India? Start here: prices, checks and working hours.",
  "outsource-seo-to-india": "What handing your SEO to a team in India looks like: prices, hours and process.",
  "outsource-google-ads-to-india": "What you keep, what we do, and what it costs.",
  "outsource-social-media-to-india": "You send photos and approve the calendar. We do the rest.",
  "outsource-web-development-to-india": "Fixed scope, clear stages and full ownership of the site.",
  "outsource-aeo-services-to-india": "Monthly work to help AI tools like ChatGPT find and name you.",
};

const outsourceVersion: Record<string, string> = {
  ppc: "outsource-google-ads-to-india",
  seo: "outsource-seo-to-india",
  "social-media": "outsource-social-media-to-india",
  "web-design": "outsource-web-development-to-india",
  "ai-search-visibility-audit": "outsource-aeo-services-to-india",
};

/** The main page above this one, if it has one. */
export function getMainService(slug: string): ServiceContent | undefined {
  if (outsourceChildren.some((c) => c.slug === slug)) return getService(OUTSOURCE_GUIDE);
  const group = serviceGroups.find((g) => g.children.includes(slug));
  return group ? getService(group.main) : undefined;
}

/** Closely related services only: the page above, pages beside or below, and the outsourced version. */
export function getRelatedServices(slug: string): ServiceContent[] {
  let slugs: string[];
  if (slug === OUTSOURCE_GUIDE) {
    slugs = outsourceChildren.map((c) => c.slug);
  } else if (slug.startsWith("outsource-")) {
    const main = Object.keys(outsourceVersion).find((k) => outsourceVersion[k] === slug)!;
    slugs = [main, OUTSOURCE_GUIDE];
  } else {
    const group = serviceGroups.find((g) => g.main === slug || g.children.includes(slug))!;
    slugs = [group.main, ...group.children, outsourceVersion[group.main]];
    if (group.children.length === 0) slugs.push("seo");
  }
  return slugs.filter((s) => s !== slug).map(getService);
}

/** Breadcrumb trail for a service page. */
export function serviceTrail(service: ServiceContent) {
  const main = getMainService(service.slug);
  return [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    ...(main ? [{ name: main.nav, path: `/services/${main.slug}` }] : []),
    { name: service.nav, path: `/services/${service.slug}` },
  ];
}
