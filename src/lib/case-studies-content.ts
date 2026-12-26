import naanKabobImg from "@/assets/cases/naan-kabob.webp";
import roofingImg from "@/assets/cases/roofing-featured.webp";
import roofingMississaugaImg from "@/assets/cases/roofing-mississauga.webp";
import roofingMiltonImg from "@/assets/cases/roofing-milton.webp";
import naanTrafficImg from "@/assets/cases/naan-traffic.webp";
import naanKeywordsImg from "@/assets/cases/naan-keywords.webp";
import londonDoorTrafficImg from "@/assets/cases/london-door-traffic.webp";
import airRiderzImg from "@/assets/cases/air-riderz-featured.webp";
import airRiderzGa4Img from "@/assets/cases/air-riderz-ga4.webp";
import airRiderzAcquisitionImg from "@/assets/cases/air-riderz-acquisition.webp";
import beatrouteImg from "@/assets/cases/beatroute-featured.webp";
import beatrouteTrafficImg from "@/assets/cases/beatroute-traffic.webp";
import beatrouteKeywordsImg from "@/assets/cases/beatroute-keywords.webp";
import packagingImg from "@/assets/cases/packaging-featured.webp";
import packagingBeforeAfterImg from "@/assets/cases/packaging-before-after.webp";
import iceBeanieImg from "@/assets/cases/icebeanie-featured.webp";
import iceBeanieBeforeAfterImg from "@/assets/cases/icebeanie-before-after.webp";
import iceBeanieOctImg from "@/assets/cases/icebeanie-oct.webp";
import iceBeanieDecImg from "@/assets/cases/icebeanie-dec.webp";
import warranty67Img from "@/assets/cases/warranty67-featured.webp";
import warranty67CreativesImg from "@/assets/cases/warranty67-creatives.webp";
import warranty67AdsManagerImg from "@/assets/cases/warranty67-ads-manager.webp";
import gmbImg from "@/assets/cases/local-seo-gmb-featured.webp";
import gmbOttawaImg from "@/assets/cases/local-seo-gmb-ottawa.webp";
import gmbMississaugaImg from "@/assets/cases/local-seo-gmb-mississauga.webp";
import londonDoorImg from "@/assets/cases/london-door-company.webp";
import toyotaImg from "@/assets/cases/toyota-dealership.webp";
import cupuleImg from "@/assets/cases/the-cupule-wedding-venue.webp";
import homeDecorImg from "@/assets/cases/d2c-home-decor.webp";
import manufacturingImg from "@/assets/cases/b2b-manufacturing.webp";
import agfBeforeImg from "@/assets/cases/agf-before.webp";
import agfAfterImg from "@/assets/cases/agf-after.webp";
import agfRecoveryImg from "@/assets/cases/agf-recovery.webp";
import albionshireOverviewImg from "@/assets/cases/albionshire-overview.webp";
import albionshireAdsCoverImg from "@/assets/cases/albionshire-ads-cover.webp";
import agfCoverImg from "@/assets/cases/agf-cover.webp";
import malwareCoverImg from "@/assets/cases/malware-cover.webp";
import visibilityAuditCoverImg from "@/assets/cases/visibility-audit-cover.webp";
import albionshireSeoCoverImg from "@/assets/cases/albionshire-seo-cover.webp";
import drywallSeoCoverImg from "@/assets/cases/drywall-seo-cover.webp";
import albionshireSeoTrendImg from "@/assets/cases/albionshire-seo-trend.webp";
import albionshireSeoComparisonImg from "@/assets/cases/albionshire-seo-comparison.webp";
import drywallSeoTrendImg from "@/assets/cases/drywall-seo-trend.webp";
import drywallSeoComparisonImg from "@/assets/cases/drywall-seo-comparison.webp";
import malwareScanImg from "@/assets/cases/malware-1.webp";
import malwareSecurityImg from "@/assets/cases/malware-2.webp";
import malwareManualImg from "@/assets/cases/malware-3.webp";
import classicCarHireCoverImg from "@/assets/cases/classic-car-hire-cover.webp";
import classicCarHireManagerImg from "@/assets/cases/classic-car-hire-ads-manager.webp";
import classicCarHireVisitsImg from "@/assets/cases/classic-car-hire-daily-visits.webp";
import classicCarHireAdsImg from "@/assets/cases/classic-car-hire-ads.webp";
import albionshireChatgptVisitsImg from "@/assets/cases/albionshire-chatgpt-visits.webp";
import albionshireChatgptSalesImg from "@/assets/cases/albionshire-chatgpt-sales.webp";
import healthcareImg from "@/assets/cases/healthcare-clinic-network.webp";

export type Comparison = { caption: string; head: string[]; rows: string[][]; note?: string };
export type MonthlySeries = {
  title: string;
  /** Prefix/suffix for value labels, e.g. { prefix: "US$" } or { suffix: "%" }. */
  prefix?: string;
  suffix?: string;
  points: { label: string; value: number; tone?: "muted" | "brand" | "flag" }[];
  legend?: { label: string; tone: "muted" | "brand" | "flag" }[];
  note?: string;
};

export type CaseStudy = {
  slug: string;
  /** Illustrative stock image for the industry. */
  image: string;
  /** Show the whole image (e.g. a logo on a solid background) instead of cropping it. */
  imageContain?: boolean;
  /** CSS object-position for the featured image crop, e.g. "75% center". */
  imageFocus?: string;
  /** Show `results` on top of the cover photo, in place of the stat cards below it. */
  statsOnCover?: boolean;
  /** Real screenshots (analytics, ads dashboards, Google results) shown on the detail page. */
  gallery?: { src: string; caption: string; width?: number; height?: number }[];
  client: string;
  anonymized?: boolean;
  industry: string;
  location: string;
  /** Engagement length or date range. Hidden when empty. */
  duration?: string;
  headline: string;
  accent: string;
  summary: string;
  /** One-sentence version for the homepage table. */
  oneLine?: string;
  challenge: string[];
  approach: { title: string; note: string }[];
  /** `was` is the baseline shown as "was → now". Cards and detail page read the same fields. */
  results: { value: string; label: string; was?: string; range?: string }[];
  outcome: string[];
  published?: string;
  modified?: string;
  /** Snapshot box. Each empty field is hidden. */
  snapshot?: { start?: string; duration?: string; channels?: string; source?: string; team?: string };
  /** Before/after table (e.g. previous agency vs Race Digital). */
  comparison?: Comparison | Comparison[];
  /** Monthly series drawn as an SVG bar chart. `flag` marks a month in red (e.g. zero conversions). */
  monthly?: MonthlySeries | MonthlySeries[];
  /** "Source:" line: account, date range and metric definitions. */
  source?: string;
  quote?: { text: string; who: string };
  serviceSlugs: string[];
  metaTitle: string;
  metaDescription: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "google-ads-albionshire",
    image: albionshireAdsCoverImg,
    statsOnCover: true,
    client: "Albionshire Diagnostics",
    industry: "E-commerce",
    location: "United Kingdom",
    duration: "1 Sep – 15 Dec 2026",
    headline: "Same revenue, one-fifth of the ad spend: Google Ads ROAS up from 293% to",
    accent: "1,507%.",
    oneLine:
      "Matched the £29K its previous agency's ads brought in over about 17 months, in 3.5 months and on 81% less budget.",
    summary:
      "Albionshire Diagnostics, a Yorkshire retailer of car, motorcycle and truck diagnostic tools, relaunched Google Ads with Race Digital on 1 September 2026. By 15 December 2026, 3.5 months later, it had matched the £29K of conversion value the previous agency produced over about 17 months of spend, on 81% less budget.",
    challenge: [
      "Albionshire Diagnostics (albionshire.co.uk) sells iCarsoft, ANCEL and TOPDON scanners to garages and DIY owners across the UK. From 2023 to early 2025 its Google Ads account was run by another agency, with budget spread across 11 campaigns. A Display campaign and a competitor-conquesting Performance Max campaign together spent £1,467 without a single recorded conversion.",
      "From August 2024 to January 2025 the account spent £3,241 over six months with zero recorded conversions. Ads were then switched off for around a year and a half.",
      "The goal was to restart Google Ads profitably in a crowded marketplace where Amazon.co.uk competes on the same product searches, and to make every pound of spend traceable to sales.",
    ],
    approach: [
      {
        title: "Started from the account's own history",
        note: "We worked out which campaigns and products had actually produced revenue, and which had only produced clicks.",
      },
      {
        title: "From 11 campaigns to 2",
        note: "We rebuilt the account around two focused Performance Max campaigns, so budget concentrated where buying intent was highest instead of being spread thin.",
      },
      {
        title: "No more spend without returns",
        note: "Display, competitor conquesting and the small brand campaigns that had produced little or no revenue were left off. Every pound now goes to campaigns built to sell.",
      },
      {
        title: "Led with the right products",
        note: "One campaign is built around the iCarsoft range, the other around the ANCEL DS600 BT. Average order value more than doubled, from £92 to £200.",
      },
    ],
    results: [
      { value: "1,507%", was: "293%", label: "Return on ad spend (5.1x higher)" },
      { value: "£1,939", was: "£9,978", label: "Ad spend (81% less)" },
      { value: "£29,218", was: "£29,276", label: "Conversion value, in 3.5 months instead of about 17" },
      { value: "£13.28", was: "£31.34", label: "Cost per conversion (58% lower)" },
    ],
    outcome: [
      "In three and a half months, Race Digital matched the revenue the previous agency produced over almost two years, while spending under a fifth as much.",
      "A smaller, sharper account, two Performance Max campaigns built around proven products, turned Google Ads from a cost centre into Albionshire's most efficient sales channel, with £15 back for every £1 spent.",
    ],
    comparison: [
      {
        caption: "Before vs after",
        head: ["Metric", "Previous agency (Feb 2023 – Jan 2025)", "Race Digital (1 Sep – 15 Dec 2026)", "Change"],
        rows: [
          ["Ad spend", "£9,978.09", "£1,938.83", "−81%"],
          ["Conversion value", "£29,276.40", "£29,217.99", "Level"],
          ["ROAS (conversion value ÷ cost)", "293%", "1,507%", "5.1x"],
          ["Conversions", "318", "146", "−54%"],
          ["Cost per conversion", "£31.34", "£13.28", "−58%"],
          ["Average order value", "£91.94", "£200.12", "2.2x"],
          ["Conversion rate", "1.49%", "3.78%", "2.5x"],
          ["Click-through rate", "1.03%", "2.04%", "2.0x"],
          ["Clicks", "21,325", "3,858", "Fewer, better clicks"],
          ["Average CPC", "£0.47", "£0.50", "Similar"],
        ],
        note: "The previous agency's figures cover about 17 months with active spend. Race Digital's cover 3.5 months.",
      },
      {
        caption: "Campaign results, 1 Sep – 15 Dec 2026",
        head: ["Campaign", "Spend", "Clicks", "Conversions", "Conv. value", "ROAS"],
        rows: [
          ["PMax · iCarsoft Specific", "£1,638.94", "3,381", "128", "£27,234.68", "1,662%"],
          ["PMax · ANCEL DS600 BT", "£299.89", "477", "18", "£1,983.31", "661%"],
          ["Total", "£1,938.83", "3,858", "146", "£29,217.99", "1,507%"],
        ],
      },
    ],
    monthly: {
      title: "Monthly ROAS, every month with ad spend",
      suffix: "%",
      points: [
        { label: "Apr 23", value: 104, tone: "muted" },
        { label: "May 23", value: 320, tone: "muted" },
        { label: "Jun 23", value: 381, tone: "muted" },
        { label: "Jul 23", value: 749, tone: "muted" },
        { label: "Jan 24", value: 472, tone: "muted" },
        { label: "Feb 24", value: 569, tone: "muted" },
        { label: "Mar 24", value: 469, tone: "muted" },
        { label: "Apr 24", value: 415, tone: "muted" },
        { label: "May 24", value: 456, tone: "muted" },
        { label: "Jun 24", value: 669, tone: "muted" },
        { label: "Jul 24", value: 271, tone: "muted" },
        { label: "Aug 24", value: 0, tone: "flag" },
        { label: "Sep 24", value: 0, tone: "flag" },
        { label: "Oct 24", value: 0, tone: "flag" },
        { label: "Nov 24", value: 0, tone: "flag" },
        { label: "Dec 24", value: 0, tone: "flag" },
        { label: "Jan 25", value: 0, tone: "flag" },
        { label: "Sep 26", value: 1916, tone: "brand" },
        { label: "Oct 26", value: 1953, tone: "brand" },
        { label: "Nov 26", value: 1485, tone: "brand" },
      ],
      legend: [
        { label: "Previous agency", tone: "muted" },
        { label: "Spend with no recorded conversions", tone: "flag" },
        { label: "Race Digital", tone: "brand" },
      ],
      note: "Months with no ad spend are left out. Red markers are months where money was spent and no conversions were recorded. Chart runs to November 2026.",
    },
    gallery: [
      {
        src: albionshireOverviewImg,
        caption:
          "Google Ads overview, Feb 2023 – Dec 2026. The red line is ROAS; the spike on the right is Race Digital's relaunch.",
        width: 2200,
        height: 1121,
      },
    ],
    source:
      "Source: Albionshire Google Ads account. ROAS = conversion value ÷ cost. Previous agency: 1 Feb 2023 – 31 Jan 2025 (about 17 months with active spend). Race Digital: 1 Sep – 15 Dec 2026 (3.5 months).",
    snapshot: {
      start: "1 Sep 2026",
      duration: "3.5 months (to 15 Dec 2026)",
      channels: "Google Ads, Performance Max",
      source: "Albionshire Google Ads account",
    },
    published: "2026-12-15",
    modified: "2026-12-16",
    serviceSlugs: ["ppc", "google-ads-uk"],
    metaTitle: "Google Ads Case Study: ROAS 293% to 1,507% | Race Digital",
    metaDescription:
      "Albionshire Diagnostics matched £29K in conversion value on 81% less ad spend. See how Race Digital lifted Google Ads ROAS from 293% to 1,507%.",
  },
  {
    slug: "google-ad-grants-american-go-foundation",
    image: agfCoverImg,
    statsOnCover: true,
    client: "American Go Foundation",
    industry: "Nonprofit",
    location: "United States",
    duration: "1 Sep – 15 Dec 2026",
    headline: "How we revived a dormant Google Ad Grant and cut cost per action from US$8.62 to",
    accent: "US$1.75.",
    oneLine:
      "Revived a Google Ad Grant that had not served an ad since early 2018, at no media cost to the foundation.",
    summary:
      "The American Go Foundation's Google Ad Grant, worth up to US$10,000 a month, had not served an ad since early 2018 and had been deactivated by Google. After two suspensions were resolved, the account drove 1,149 tracked program actions in 3.5 months at no media cost to AGF.",
    challenge: [
      "The American Go Foundation (AGF) is a US 501(c)(3) nonprofit that brings the board game Go to schools, libraries and youth programs. When AGF came to us in August 2026, its Google Ad Grant was doing nothing: the account had not served a single ad since early 2018.",
      "In 2016 and 2017 the account spent US$136,050 and served 3.16 million impressions with zero conversions tracked. Ads then stopped in early 2018, and the grant went unused for 8.5 years.",
      "Google had deactivated the account for account management policy: too few active ad groups and ads, single-word keywords and no smart bidding strategy. Our first support case took six follow-ups and three weeks before Google replied with the fixes required.",
      "A second deactivation followed in November under the website policy, with no reason given in the notice. A recently restructured website also left some ads and sitelinks pointing at old or broken page addresses.",
    ],
    approach: [
      {
        title: "Persistent support escalation",
        note: "We kept the Google support case moving until it named specific fixes, then made them within four days.",
      },
      {
        title: "Compliant campaign rebuild",
        note: "We built a new Search campaign with two active ad groups, each with two Responsive Search Ads, and paused every legacy campaign.",
      },
      {
        title: "Keyword clean-up",
        note: "We removed all single-word keywords and replaced them with multi-word, mission-led search phrases.",
      },
      {
        title: "Smart Bidding",
        note: "We moved the account to Maximize Conversions, the bidding strategy Ad Grants requires. Google confirmed full compliance on 3 September 2026 and restored the US$10,000 monthly limit.",
      },
      {
        title: "Mission-based conversion tracking",
        note: "We connected Google Analytics 4 and imported two actions that show real program interest: Learn to Play page views and click-throughs to the Kids Go Server.",
      },
      {
        title: "Website policy fixes",
        note: "We added AGF's legal name, 501(c)(3) status, EIN and mailing address to every page, clarified the nonprofit Store, fixed broken links and sped up the homepage on mobile.",
      },
      {
        title: "Domain compliance",
        note: "We moved ads and a sitelink off kidsgoserver.com, a domain not approved on the grant, to a matching agfgo.org page, and audited every ad and asset. The account was reinstated on 26 November, about five and a half hours after we confirmed the fix.",
      },
      {
        title: "Ongoing optimisation",
        note: "We refined ad groups and search terms while Smart Bidding learned, bringing cost per action down month on month.",
      },
    ],
    results: [
      { value: "1,149", label: "Program actions tracked", range: "1 Sep – 15 Dec 2026" },
      { value: "US$1.75", was: "US$8.62", label: "Cost per action in December, 80% below September" },
      { value: "2", label: "Policy suspensions resolved" },
      { value: "US$0", label: "Media cost to AGF (US$4,831 covered by the grant)" },
    ],
    outcome: [
      "AGF's grant had been sitting unused for over eight years, and the spend before that had never been measured. By resolving two suspensions, rebuilding the account around Ad Grants policy and tracking actions tied to AGF's mission, we turned free advertising into a working channel for the foundation.",
      "Cost per program action fell from US$8.62 to US$1.75 in three and a half months, at no media cost to AGF. The account earned 2,204 clicks from 30,105 impressions at a 7.32% click-through rate, above the 5% minimum Google sets for Ad Grants, and 52% of clicks led to a tracked program action.",
    ],
    comparison: [
      {
        caption: "Monthly performance",
        head: ["Month (2026)", "Impressions", "Clicks", "CTR", "Grant spend", "Program actions", "Cost / action"],
        rows: [
          ["September", "3,699", "270", "7.30%", "US$1,004", "116.5", "US$8.62"],
          ["October", "8,919", "737", "8.26%", "US$1,335", "160.5", "US$8.32"],
          ["November", "11,893", "717", "6.03%", "US$1,568", "343", "US$4.57"],
          ["December (1–15)", "5,595", "480", "8.58%", "US$924", "529", "US$1.75"],
          ["Total", "30,105", "2,204", "7.32%", "US$4,831", "1,149", "US$4.20"],
        ],
        note: "Program actions = 665 Learn to Play page views + 484 Kids Go Server click-throughs, tracked via Google Analytics 4.",
      },
      {
        caption: "Before and after",
        head: ["", "2016 to 2017", "2018 to Aug 2026", "Sep to Dec 2026"],
        rows: [
          ["Account status", "Active", "Dormant, then suspended", "Compliant and serving"],
          ["Grant spend", "US$136,050", "None after early 2018", "US$4,831"],
          ["Conversion tracking", "None", "None", "GA4 program actions"],
          ["Tracked actions", "0", "0", "1,149"],
          ["Cost per action", "Unknown", "–", "US$4.20 overall, US$1.75 in December"],
        ],
      },
    ],
    monthly: [
      {
        title: "Program actions per month",
        points: [
          { label: "Sep", value: 116.5, tone: "muted" },
          { label: "Oct", value: 160.5, tone: "muted" },
          { label: "Nov", value: 343, tone: "muted" },
          { label: "Dec 1–15", value: 529, tone: "brand" },
        ],
        note: "The first half of December alone delivered more program actions than any full month before it. November includes an eight-day suspension (18 to 26 November).",
      },
      {
        title: "Cost per program action (US$)",
        prefix: "US$",
        points: [
          { label: "Sep", value: 8.62, tone: "muted" },
          { label: "Oct", value: 8.32, tone: "muted" },
          { label: "Nov", value: 4.57, tone: "muted" },
          { label: "Dec 1–15", value: 1.75, tone: "brand" },
        ],
      },
    ],
    gallery: [
      {
        src: agfBeforeImg,
        caption: "Before: 1 Jan 2016 – 31 Dec 2017. US$136,049.52 of grant spend and 0 conversions tracked. The account then went dormant for over eight years.",
        width: 1568,
        height: 701,
      },
      {
        src: agfAfterImg,
        caption: "After: 1 Sep – 15 Dec 2026. 1,149 conversions tracked on US$4,831.35 of grant spend, rising through the period.",
        width: 1568,
        height: 701,
      },
      {
        src: agfRecoveryImg,
        caption: "Recovery after suspension, last 30 days. The flat line is the November website-policy suspension; ads resumed once Google reinstated the account, and diagnostics now show no outstanding issues.",
        width: 1568,
        height: 781,
      },
    ],
    source:
      "Source: AGF Google Ads account, 15 December 2026. Program actions = 665 Learn to Play page views + 484 Kids Go Server click-throughs, tracked via Google Analytics 4.",
    snapshot: {
      start: "Aug 2026",
      duration: "Data to 15 Dec 2026",
      channels: "Google Ad Grants, GA4 tracking, website policy fixes",
      source: "AGF Google Ads account",
    },
    published: "2026-12-15",
    modified: "2026-12-16",
    serviceSlugs: ["google-ad-grants-nonprofits", "ppc"],
    metaTitle: "Google Ad Grants Revival: 1,149 Actions | Race Digital",
    metaDescription:
      "How Race Digital revived a dormant Google Ad Grant for the American Go Foundation: 1,149 program actions and cost per action cut from US$8.62 to US$1.75.",
  },
  {
    slug: "seo-albionshire",
    image: albionshireSeoCoverImg,
    statsOnCover: true,
    client: "Albionshire Diagnostics",
    industry: "E-commerce",
    location: "United Kingdom",
    duration: "21 Apr – 24 Jul 2026",
    headline: "How a UK car diagnostics store grew organic clicks by",
    accent: "41% in 3 months.",
    summary:
      "Albionshire's repair guides already appeared often on Google, but few people clicked. We fixed technical errors, rebuilt category pages and rewrote titles and descriptions. Monthly clicks rose from 3,260 to 4,590, from only 12% more impressions.",
    challenge: [
      "Albionshire Diagnostics (albionshire.co.uk) sells diagnostic tools for cars, motorcycles and trucks. Its pages were seen about 237,000 times on Google in 30 days, but only 1.4% of those views became a visit.",
      "There were 32 pairs of duplicate URLs, so the same guides were competing with each other. Key product categories had too little content to help buyers choose, and the site had duplicate titles and headings, broken links and schema errors.",
    ],
    approach: [
      {
        title: "Technical SEO",
        note: "We worked through 404 errors, broken links and missing image alt text, and corrected structured data errors across the site.",
      },
      {
        title: "Category and product pages",
        note: "We redesigned category pages and expanded their content, then added five new pages plus one for Ducati diagnostics.",
      },
      {
        title: "Titles, descriptions and headings",
        note: "We rewrote page titles and meta descriptions to give searchers a clearer reason to click, and removed duplicate headings.",
      },
      {
        title: "Link building",
        note: "We built links through guest posts and other outreach, and updated the disavow file to deal with poor-quality links.",
      },
    ],
    results: [
      { value: "+41%", label: "Monthly organic clicks (3,260 to 4,590)" },
      { value: "+12%", label: "Google impressions (237,000 to 266,000)" },
      { value: "+78%", label: "Clicks to the Volkswagen tools category (121 to 215)" },
      { value: "+247%", label: "Clicks to the DPF regeneration guide (62 to 215)" },
    ],
    outcome: [
      "Clicks grew more than three times as fast as impressions, because more of the people who saw Albionshire on Google chose to visit. The biggest gains came from a product category and practical repair guides, the pages that reach car owners and garages when they need a tool.",
      "Average position across all searches slipped from 6.0 to 7.5 over the same period. This phase ended on 24 July 2026 and clicks have eased since. SEO work restarted in autumn 2026.",
    ],
    comparison: [
      {
        caption: "Before vs after",
        head: ["Metric", "Before (22 Mar – 20 Apr 2026)", "After (25 Jun – 24 Jul 2026)", "Change"],
        rows: [
          ["Organic clicks", "3,260", "4,590", "+41%"],
          ["Impressions", "237,000", "266,000", "+12%"],
          ["Click-through rate", "1.4%", "1.7%", "+0.3 points"],
          ["Average position", "6.0", "7.5", "Down 1.5 places"],
        ],
      },
      {
        caption: "Pages that grew most",
        head: ["Page", "Clicks before", "Clicks after", "Change"],
        rows: [
          ["Volkswagen diagnostic tools category", "121", "215", "+78%"],
          ["DPF regeneration tools guide", "62", "215", "+247%"],
          ["Land Rover AdBlue reset guide", "0", "191", "New traffic"],
          ["VAG injector coding guide", "167", "242", "+45%"],
        ],
      },
    ],
    gallery: [
      {
        src: albionshireSeoTrendImg,
        caption: "Google Search Console, 22 March to 24 July 2026. SEO work began on 21 April.",
        width: 1068,
        height: 386,
      },
      {
        src: albionshireSeoComparisonImg,
        caption: "Last 30 days of the campaign (solid lines) against the 30 days before it (dotted lines)",
        width: 1058,
        height: 446,
      },
    ],
    source:
      "Source: Albionshire Google Search Console. 22 March to 20 April 2026 compared with 25 June to 24 July 2026.",
    snapshot: {
      start: "21 Apr 2026",
      duration: "3 months (to 24 Jul 2026)",
      channels: "SEO, content, link building",
      source: "Google Search Console",
    },
    published: "2026-12-25",
    modified: "2026-12-25",
    serviceSlugs: ["seo", "content-marketing", "link-building"],
    metaTitle: "Ecommerce SEO Case Study: +41% Clicks | Race Digital",
    metaDescription:
      "How Race Digital grew organic clicks by 41% in three months for Albionshire Diagnostics, a UK online store, with technical SEO and better category pages.",
  },
  {
    slug: "local-seo-calgary-drywall-contractor",
    image: drywallSeoCoverImg,
    statsOnCover: true,
    client: "Correct Constructors",
    industry: "Home services",
    location: "Calgary, Canada",
    duration: "Dec 2025 – Nov 2026",
    headline: "How a Calgary drywall contractor grew Google visibility by",
    accent: "9x in 12 months.",
    summary:
      "In December 2025 the Correct Constructors website appeared on Google just 408 times. A year of service pages, local content and technical fixes took it to more than 9,000 appearances a month, with four times the clicks.",
    challenge: [
      "Correct Constructors (calgarydrywall.ca) fits drywall and insulation in homes and commercial buildings in Calgary and nearby towns. In the first three months only 14 of its pages appeared on Google, and the homepage took 28 of the 33 clicks.",
      "Established Calgary contractors already held the main drywall searches. Internal links ran through redirects, older domains needed moving across, and a hosting outage in late October 2026 interrupted progress.",
    ],
    approach: [
      {
        title: "Service and location pages",
        note: "We built a page for each service and location so each could rank for its own searches, and strengthened the homepage and key pages such as basement development.",
      },
      {
        title: "Useful articles",
        note: "We answered what homeowners ask, including asbestos in popcorn ceilings, drywall thickness and basement costs in Calgary, and linked each article to the matching service.",
      },
      {
        title: "Local SEO",
        note: "We kept the Google Business Profile active with regular posts and photos, and added local structured data.",
      },
      {
        title: "Technical SEO",
        note: "We fixed 158 internal links that ran through redirects, cleared 404 errors, redirected two older domains and disavowed 173 toxic domains.",
      },
    ],
    results: [
      { value: "9x", label: "Google impressions (3,140 to 28,700 a quarter)" },
      { value: "4x", label: "Organic clicks (33 to 131 a quarter)" },
      { value: "4x", label: "Searches including \"Calgary\" (69 to 275)" },
      { value: "60", was: "14", label: "Pages appearing on Google" },
    ],
    outcome: [
      "The website went from almost no presence to steady daily visibility. It now appears for 275 searches that include \"Calgary\", up from 69.",
      "Many target searches have moved from deep in the results to pages two and three. The next step is page one, where this visibility can turn into more calls and quote requests.",
    ],
    comparison: [
      {
        caption: "First three months vs latest three months",
        head: ["Metric", "Dec 2025 – Feb 2026", "Sep – Nov 2026", "Change"],
        rows: [
          ["Impressions", "3,140", "28,700", "9.1x"],
          ["Organic clicks", "33", "131", "4x"],
          ["Searches including \"Calgary\"", "69", "275", "4x"],
          ["Pages appearing on Google", "14", "60", "4.3x"],
          ["Average position", "31.3", "19.6", "Up 11.7 places"],
        ],
      },
      {
        caption: "Average position for target searches",
        head: ["Search", "Before", "After"],
        rows: [
          ["ceiling repair calgary", "30.0", "11.5"],
          ["knockdown ceiling calgary", "80.6", "16.2"],
          ["drywall contractor calgary", "78.2", "21.2"],
        ],
      },
    ],
    gallery: [
      {
        src: drywallSeoTrendImg,
        caption: "Google Search Console, 1 December 2025 to 30 November 2026",
        width: 1068,
        height: 386,
      },
      {
        src: drywallSeoComparisonImg,
        caption: "Latest three months (solid lines) against the first three months (dotted lines)",
        width: 1058,
        height: 446,
      },
    ],
    source:
      "Source: Correct Constructors Google Search Console. December 2025 to February 2026 compared with September to November 2026. Positions are averages.",
    snapshot: {
      start: "End of Nov 2025",
      duration: "12 months",
      channels: "Local SEO, content, Google Business Profile",
      source: "Google Search Console",
    },
    published: "2026-12-25",
    modified: "2026-12-25",
    serviceSlugs: ["seo", "content-marketing"],
    metaTitle: "Local SEO Case Study: 9x Google Visibility | Race Digital",
    metaDescription:
      "How Race Digital took a Calgary drywall contractor from 14 to 60 pages on Google, with 9x the impressions and 4x the clicks in 12 months of local SEO.",
  },
  {
    slug: "meta-ads-vintage-classic-car-hire",
    image: classicCarHireCoverImg,
    statsOnCover: true,
    gallery: [
      { src: classicCarHireManagerImg, caption: "Meta Ads Manager: both car hire voucher campaigns, 1 November to 25 December 2026", width: 1568, height: 319 },
      { src: classicCarHireVisitsImg, caption: "Daily website visits from the joy ride gift campaign, 2 to 23 December 2026", width: 1568, height: 707 },
      { src: classicCarHireAdsImg, caption: "The actual ads: day hire vouchers (left pair) and Sydney joy ride gifts (right pair)", width: 1674, height: 738 },
    ],
    client: "Vintage & Classic Car Hire",
    industry: "Classic car hire",
    location: "Australia",
    duration: "Nov – Dec 2026",
    headline: "How A$407 of Christmas ads sold",
    accent: "10 classic car gift vouchers.",
    summary:
      "Vintage & Classic Car Hire lets people drive, or be driven in, classic Mustangs, MGs and Jaguars. A small run of Facebook and Instagram ads before Christmas sold 10 gift vouchers and returned at least 9.5 times what it cost.",
    challenge: [
      "Vintage & Classic Car Hire has a fleet of privately owned classics across Australia, for self-drive day hire and chauffeured joy rides in Sydney. A day in a classic car makes a memorable gift, but few people go looking for one. They need to see it first.",
      "Christmas is the natural time to sell gift vouchers, but the window is short. The goal was to turn a small budget into voucher sales before 25 December.",
    ],
    approach: [
      {
        title: "Gift-led message",
        note: "The ads opened with the present, not the car: \"Some gifts don't fit under the tree\" and \"Give a Memory This Christmas\".",
      },
      {
        title: "Two clear offers",
        note: "A whole day behind the wheel, with vouchers from $390 shown up front, or a chauffeured joy ride over Sydney's six bridges.",
      },
      {
        title: "Short video ads",
        note: "Videos of 20 and 27 seconds showed the real cars, with text on screen, in formats for the Facebook feed and full-screen vertical placements.",
      },
      {
        title: "Budget timed for Christmas",
        note: "We spent A$107 on day hire vouchers in November, then A$300 on joy ride gifts from 2 to 23 December.",
      },
    ],
    results: [
      { value: "10", label: "Gift vouchers sold" },
      { value: "A$3.9K+", label: "Voucher sales, at A$390 each or more" },
      { value: "9.5x+", label: "Return on ad spend" },
      { value: "A$41", label: "Ad spend per voucher sold" },
    ],
    outcome: [
      "The client reported 10 car hire gift vouchers sold from the ads, three of them booked in a single day and all three for full-day hire.",
      "Even if every voucher was the cheapest at A$390, that is A$3,900 in sales from A$407 of ads. Full-day vouchers for cars such as the Mustang Coupe cost A$590, so the real return may be higher.",
    ],
    comparison: {
      caption: "Christmas voucher campaigns, Nov – Dec 2026",
      head: ["Campaign", "Ad spend", "Website visits", "Cost per visit"],
      rows: [
        ["Car hire gift vouchers", "A$107.23", "671", "A$0.16"],
        ["Sydney joy ride gifts", "A$299.84", "1,817", "A$0.17"],
        ["Total", "A$407.07", "2,488", "A$0.16"],
      ],
      note: "Website visits are landing page views recorded by Meta.",
    },
    source:
      "Source: Meta Ads Manager for ad spend and website visits; voucher sales as reported by the client. Sales value is a minimum: 10 vouchers × A$390, the lowest price advertised. Return on ad spend = A$3,900 ÷ A$407.07.",
    snapshot: {
      start: "Nov 2026",
      duration: "Nov – Dec 2026",
      channels: "Facebook and Instagram ads",
      source: "Meta Ads Manager and client sales report",
    },
    published: "2026-12-25",
    modified: "2026-12-25",
    serviceSlugs: ["paid-social-ads", "social-media"],
    metaTitle: "Meta Ads Case Study: 9.5x Return on Vouchers | Race Digital",
    metaDescription:
      "How Race Digital used A$407 of Facebook and Instagram ads to sell 10 classic car gift vouchers before Christmas, a return of at least 9.5x.",
  },
  {
    slug: "wordpress-malware-recovery",
    image: malwareCoverImg,
    statsOnCover: true,
    client: "Culinary Wood Designs",
    industry: "Manufacturing",
    location: "United States",
    duration: "Nov 2026",
    headline: "How we recovered a hacked WordPress website and removed",
    accent: "117 casino spam pages.",
    summary:
      "Culinary Wood Designs, a US maker of handcrafted wooden products for restaurants, hotels and stadium venues, had a hacked WordPress site: casino and betting pages were being published on its domain and the homepage showed broken code. We removed 117 spam pages, found 0 malware across 48,607 files and 14,906 database objects, and cleared every Google security check.",
    challenge: [
      "Culinary Wood Designs (culinarywooddesigns.com) makes custom serving trays, beverage flights, caddies and hotel room supplies, and wins orders from chefs and hotel managers. Its WordPress site had turned from a sales tool into a liability, and the attack went much deeper than the visible spam.",
      "117 casino and betting spam pages were published under the site's archives, borrowing the brand's domain reputation in Google.",
      "Backdoor files and extra administrator accounts had been left behind, so the attacker could get back in after a normal cleanup.",
      "A casino link was hidden inside the homepage content in the database, invisible to visitors but visible to search engines. A hidden Turkish betting doorway page was stored in a separate folder, outside the normal WordPress content.",
      "The homepage was broken, built on 2017 page-builder and slider plugins, one of them with a known security weakness. The server was outdated too: an unsupported PHP version and a 40 MB memory limit stopped security scans from finishing.",
    ],
    approach: [
      {
        title: "Backup before any change",
        note: "A full backup of files and database, so every step could be reversed safely.",
      },
      {
        title: "Deep infection audit",
        note: "We inspected files, database, users and scheduled tasks, and verified WordPress core files against official checksums.",
      },
      {
        title: "Spam removal the right way",
        note: "All 117 spam pages were removed and set to return 410 Gone, which tells Google to drop them permanently.",
      },
      {
        title: "Backdoor and access cleanup",
        note: "We removed backdoor files and unknown administrator accounts, leaving only the owner's account.",
      },
      {
        title: "Homepage restoration",
        note: "We fixed the broken page-builder output and removed leftover template text, keeping the original design and content.",
      },
      {
        title: "Updates and hardening",
        note: "We updated WordPress, WooCommerce, Yoast SEO and all plugins, removed unused themes and plugins, configured the Wordfence firewall, enforced HTTPS and raised the memory limit to 256 MB so full scans complete.",
      },
      {
        title: "Google cleanup",
        note: "We connected Google Search Console, cleaned the sitemap and confirmed through site: searches that no spam remained in Google.",
      },
      {
        title: "Final verification round",
        note: "A deeper database and file search uncovered the hidden homepage casino link and the doorway folder. Both were removed and re-verified before sign-off.",
      },
    ],
    results: [
      { value: "117", label: "Spam pages removed, all returning 410 Gone" },
      { value: "0", label: "Malware found: 48,607 files and 14,906 database objects scanned" },
      { value: "0", label: "Google security issues and manual actions" },
      { value: "1", label: "Admin account left: the owner's" },
    ],
    outcome: [
      "Deleting the visible spam posts would have left this website one login away from being hacked again. By tracing the infection to its source, removing the backdoors, hidden links and doorway pages, and verifying the result with two independent malware scanners and Google Search Console, we returned the site to a clean, secure and working state.",
      "Every step was documented in a final report with screenshot evidence, so the client knows exactly what was found, what was fixed and what to do next.",
    ],
    comparison: {
      caption: "Handover checks",
      head: ["Check", "Result"],
      rows: [
        ["Spam pages", "117 removed, all returning 410 Gone"],
        ["Wordfence and Imunify360 scans", "No malware in 48,607 files and 14,906 database objects"],
        ["Google Search Console: security issues", "No issues detected"],
        ["Google Search Console: manual actions", "No issues detected"],
        ["Administrator accounts", "1: the owner's"],
      ],
    },
    gallery: [
      {
        src: malwareScanImg,
        caption: "Hosting malware scanner (Imunify360) after cleanup: files and database, no malware found. Real-time scanner on.",
        width: 1411,
        height: 372,
      },
      {
        src: malwareSecurityImg,
        caption: "Google Search Console, Security issues: no issues detected.",
        width: 1190,
        height: 180,
      },
      {
        src: malwareManualImg,
        caption: "Google Search Console, Manual actions: no issues detected.",
        width: 1233,
        height: 180,
      },
    ],
    source:
      "Source: Imunify360 and Wordfence scans after cleanup, and Google Search Console security issues and manual actions reports.",
    snapshot: {
      start: "Nov 2026",
      channels: "WordPress malware removal, security hardening, technical SEO, Search Console cleanup, maintenance",
      source: "Wordfence, Imunify360 and Google Search Console",
    },
    published: "2026-12-15",
    modified: "2026-12-16",
    serviceSlugs: ["web-design"],
    metaTitle: "WordPress Malware Removal: 117 Spam Pages | Race Digital",
    metaDescription:
      "How Race Digital recovered a hacked WordPress site: 117 casino spam pages removed with 410 Gone, 0 malware after two scans and 0 Search Console issues.",
  },
  {
    slug: "chatgpt-traffic-albionshire",
    image: albionshireAdsCoverImg,
    statsOnCover: true,
    client: "Albionshire Diagnostics",
    industry: "E-commerce",
    location: "United Kingdom",
    duration: "9 May – 24 Dec 2026",
    headline: "How a UK online store's visits from ChatGPT grew",
    accent: "3.5x in 2026.",
    summary:
      "Albionshire sells car diagnostic tools online. Its visits from ChatGPT rose from 240 to 842 between two equal 115-day periods. Those visitors stayed twice as long, and the later period brought £2,302 in sales.",
    challenge: [
      "Choosing a car diagnostic tool is confusing. Buyers need to know which one works with their make, model and fault, which is just the kind of question people now ask ChatGPT.",
      "Albionshire (albionshire.co.uk) already had useful repair guides, but duplicate pages, thin category content and technical errors were holding the site back.",
    ],
    approach: [
      {
        title: "Fixed what search tools read",
        note: "We worked through duplicate addresses, broken links, page errors and faulty structured data.",
      },
      {
        title: "Built fuller category pages",
        note: "We expanded product categories, so each page says clearly which vehicles and jobs the tools are for.",
      },
      {
        title: "Kept improving the guides",
        note: "We rewrote titles, descriptions and headings on the repair guides that answer specific faults.",
      },
      {
        title: "Tracked ChatGPT separately",
        note: "We measure ChatGPT as its own source in Google Analytics, from the visit through to the order.",
      },
    ],
    results: [
      { value: "3.5x", label: "Visits from ChatGPT (240 to 842)" },
      { value: "£2,302", label: "Sales from ChatGPT visits, 1 Sep – 24 Dec 2026" },
      { value: "2x", label: "Average time on site (32 to 64 seconds)" },
      { value: "59.5%", label: "Engaged visits, up from 43.8%" },
    ],
    outcome: [
      "ChatGPT is still a small channel for Albionshire, at 3% of visits. But it now sends steady buyers, and its visits led to a tracked key action more often than visits from Google search: 6.8% against 4.4%.",
      "More people are using ChatGPT to shop, so we don't claim all of this growth. What we can show is the work, the timing and the sales.",
    ],
    comparison: {
      caption: "Visits from ChatGPT, two equal 115-day periods",
      head: ["Measure", "9 May – 31 Aug 2026", "1 Sep – 24 Dec 2026"],
      rows: [
        ["Visits", "240", "842"],
        ["Engaged visits", "105", "501"],
        ["Engagement rate", "43.8%", "59.5%"],
        ["Average time on site", "32 seconds", "1 minute 4 seconds"],
      ],
      note: "Sales can't be compared, because sales were not being recorded in Analytics before September 2026.",
    },
    gallery: [
      { src: albionshireChatgptVisitsImg, caption: "Google Analytics: daily visits from ChatGPT, 9 May to 24 December 2026", width: 1399, height: 860 },
      { src: albionshireChatgptSalesImg, caption: "Google Analytics: key events and sales from ChatGPT visits, 1 September to 24 December 2026", width: 1568, height: 386 },
    ],
    source:
      "Source: Albionshire Google Analytics 4, session source chatgpt.com. Visits are sessions. The first part of the SEO work ran from 21 April to 24 July 2026 and restarted in autumn.",
    snapshot: {
      start: "9 May 2026",
      duration: "Two 115-day periods",
      channels: "SEO, content, AI search",
      source: "Google Analytics 4",
    },
    published: "2026-12-26",
    modified: "2026-12-26",
    serviceSlugs: ["ai-search-visibility-audit", "seo"],
    metaTitle: "ChatGPT Traffic Case Study: 3.5x Visits | Race Digital",
    metaDescription:
      "How visits from ChatGPT to UK store Albionshire grew from 240 to 842 in 2026 and brought £2,302 in sales, with Google Analytics screenshots.",
  },
  {
    slug: "search-ai-visibility-audit",
    image: visibilityAuditCoverImg,
    statsOnCover: true,
    client: "The Whispering Trails",
    industry: "Travel & tourism",
    location: "Guatemala",
    duration: "Nov – Dec 2026",
    headline: "How we found why a tour operator that AI tools recommend was almost invisible on",
    accent: "Google.",
    summary:
      "The Whispering Trails, a Guatemala operator of guided enduro motorcycle tours for US and Canadian riders, was named in 135 of 192 AI answers but reached Google's first page for only 6 of 104 non-brand searches. An independent, evidence-first audit logged 312 checks, confirmed 7 root causes and prioritised 30 fixes.",
    challenge: [
      "An earlier report had told The Whispering Trails (thewhisperingtrails.com) that AI tools could not find it. Before paying for fixes, the owner wanted an independent, read-only audit that separated proven problems from opinion, measured how the business really appeared in Google and in AI answers, and checked whether the website told riders the truth about its own booking terms.",
      "The real problem was not where the earlier report had looked. AI tools already recommended the operator; Google did not. It was named in 135 of 192 AI answers, but on Google's first page in only 6 of 104 non-brand searches.",
      "There was no page per tour: three trips shared two pages, so nothing could rank for searches like \"5 day motorcycle tour Guatemala\". Itineraries and FAQ answers were hidden from Google inside pop-ups and collapsed sections, with only 1 of 14 FAQ answers readable.",
      "Navigation was built from buttons instead of links, leaving the tours page and the only article with no internal links; the article had never been crawled. 11 statements contradicted the booking terms, including \"free cancellation\" and \"no hidden fees\", which AI tools then repeated to riders.",
      "Old URLs redirected to the homepage, including one that had brought 2,684 visits in a year. Enquiry tracking recorded 11 to 17 of roughly 400 enquiries a year, so no channel could be judged on results. The owner also changed the site mid-audit, so every affected finding needed two dated states.",
    ],
    approach: [
      {
        title: "Agreed scope before any work",
        note: "A signed service agreement, read-only access to Search Console and Analytics, and no changes to the live website.",
      },
      {
        title: "Repeatable visibility baseline",
        note: "15 Google searches run 8 times each (US and Canada, desktop and mobile, two rounds) and 8 buyer questions asked 24 times across four AI tools. All 312 results were logged with screenshots, so the same test can be repeated later.",
      },
      {
        title: "See what Google sees",
        note: "We compared Google's own crawled and live-tested copy of each page with what visitors see, and crawled the whole site with JavaScript on and off.",
      },
      {
        title: "Indexing root causes",
        note: "We worked through Search Console page indexing, URL inspection and crawl stats, then checked the status code and destination of 19 old and current URLs.",
      },
      {
        title: "Fact matrix",
        note: "We checked every price, policy, guide, bike, group-size and rider-requirement statement against the current Terms and Conditions and the tour brochures, and confirmed the open points with the owner in writing.",
      },
      {
        title: "Claim-by-claim verification",
        note: "We labelled each of the 30 claims in the earlier report as supported, partly supported, not reproduced or needing information, with the evidence for each.",
      },
      {
        title: "Competitor benchmark",
        note: "We compared search visibility and website content with four operators and two listing sites, including the market leader.",
      },
      {
        title: "Dated re-checks",
        note: "When the owner edited the site on 1 December, we re-tested the changed pages, recorded both states and agreed a change freeze until delivery.",
      },
    ],
    results: [
      { value: "312", label: "Checks recorded: 120 Google results and 192 AI answers, each with a screenshot" },
      { value: "7", label: "Root causes confirmed in Search Console, crawls or Google's own HTML" },
      { value: "30", label: "Fixes prioritised in three phases, each with effort and how to measure it" },
      { value: "11", label: "Website statements contradicting the booking terms" },
    ],
    outcome: [
      "The business did not have an AI problem. It had a Google problem and a facts problem. AI tools already put it level with the market leader, but Google could not see its tours, its itineraries or most of its answers, and the website contradicted its own booking terms in ways that AI tools passed on to riders.",
      "Because every finding was tied to evidence and dated, the owner received a clear order of work: correct the facts first, then fix the structure that hides the tours from Google, then add the answers no competitor gives. The same 312 checks can be repeated after the fixes to show exactly what changed.",
    ],
    comparison: [
      {
        caption: "Old pages were sending visitors to the homepage",
        head: ["Old page", "Lands on now", "Should land on"],
        rows: [
          ["Main tour page (2,684 visits a year)", "Homepage", "Tours page"],
          ["Trail dates, fleet, team, FAQ, contact, terms", "Homepage", "Matching page or section"],
          ["Partners page", "Homepage, via a section link", "Partners page"],
          ["Privacy policy", "Privacy page", "Correct"],
          ["Current Terms page", "\"Page not found\"", "Republished terms page"],
        ],
        note: "All old pages used permanent (301) redirects, which keeps their search value; 7 of 11 pointed it at the wrong page.",
      },
      {
        caption: "The earlier report's 30 claims, checked",
        head: ["Verdict", "Claims"],
        rows: [
          ["Supported", "18"],
          ["Partly supported", "9"],
          ["Not confirmed", "3"],
        ],
      },
    ],
    monthly: [
      {
        title: "Named in AI answers to six buying questions (of 144)",
        points: [
          { label: "Client", value: 106, tone: "brand" },
          { label: "Market leader", value: 106, tone: "muted" },
        ],
        note: "AI tools recommended the operator as often as the market leader.",
      },
      {
        title: "In Google's top three results (of 120 checks)",
        points: [
          { label: "Client", value: 7, tone: "brand" },
          { label: "Market leader", value: 57, tone: "muted" },
        ],
        note: "Google did not. All five of the client's first places were searches for its own name.",
      },
    ],
    source:
      "Source: visibility baseline of 15 Google searches and 8 AI questions (ChatGPT, Perplexity, Gemini and Copilot), US and Canada, 26 November to 4 December 2026. Search Console and GA4 analysis, site crawls and a redirect check of old URLs.",
    snapshot: {
      start: "Nov 2026",
      duration: "Baseline 26 Nov – 4 Dec 2026",
      channels: "Technical SEO audit, AEO/GEO audit, Search Console and GA4, structured data, competitor analysis",
      source: "Search Console, GA4, Google results and AI answers",
    },
    published: "2026-12-15",
    modified: "2026-12-16",
    serviceSlugs: ["seo", "ai-search-visibility-audit"],
    metaTitle: "Search & AI Visibility Audit: 312 Checks | Race Digital",
    metaDescription:
      "Why a tour operator named in 135 of 192 AI answers reached Google page one for only 6 of 104 searches. 312 checks, 7 root causes, 30 prioritised fixes.",
  },
  {
    slug: "naan-kabob",
    image: naanKabobImg,
    gallery: [
      { src: naanTrafficImg, caption: "Organic traffic: from zero to 30,533 visits a month", width: 1600, height: 611 },
      { src: naanKeywordsImg, caption: "Organic keywords: 4,627 ranking terms", width: 1600, height: 624 },
    ],
    statsOnCover: true,
    client: "NAAN KABOB",
    industry: "Restaurant",
    location: "Greater Toronto Area, Canada",
    duration: "First year",
    headline: "How NAAN KABOB grew organic traffic from zero to",
    accent: "30,000 a month.",
    oneLine:
      "Took a new one-branch restaurant from no online presence to Google as its busiest front door.",
    summary:
      "A new Middle Eastern restaurant with one branch and no digital footprint, in one of the most competitive dining markets in Canada. Local SEO, search-led content and link building turned Google into its busiest front door.",
    challenge: [
      "NAAN KABOB came to us as a new restaurant with a single location and no online presence to build on. There was no brand awareness, no search history and no SEO foundation, so every ranking had to be earned from scratch.",
      "The Toronto restaurant scene is crowded, and well-established Middle Eastern eateries already owned the searches and the customer loyalty. The goals were clear: be found on Google, win the Google Maps listing, and turn that visibility into people walking through the door.",
    ],
    approach: [
      {
        title: "Keyword research built around intent",
        note: "A mix of broad and long-tail searches for Middle Eastern food in Toronto, from \"best Middle Eastern food Toronto\" to the restaurant's own name.",
      },
      {
        title: "On-page SEO and content",
        note: "Optimised titles, descriptions and headings, plus blog posts, landing pages and menu pages that answer what diners actually search for.",
      },
      {
        title: "Google Maps and local SEO",
        note: "A complete, regularly updated Google Business Profile with photos, posts and offers, and a consistent name, address and phone number across every directory.",
      },
      {
        title: "Local backlinks",
        note: "Links from local food bloggers, directories and community websites to strengthen the restaurant's local authority.",
      },
      {
        title: "Fast mobile site and reviews",
        note: "A mobile-responsive, fast-loading website, and a steady flow of Google reviews with replies to every one of them.",
      },
    ],
    results: [
      { value: "0 → 30K", label: "Monthly organic visitors" },
      { value: "4,600+", label: "Keywords ranking in Google" },
    ],
    outcome: [
      "Organic traffic climbed from zero to roughly 30,000 visitors a month, and the growth in visibility showed up as more diners walking in after finding the restaurant through search.",
      "The Google Maps listing became a key driver of footfall, ranking prominently for relevant local searches, while content and local outreach established NAAN KABOB as a go-to name for Middle Eastern food in the Greater Toronto Area.",
    ],
    serviceSlugs: ["seo", "content-marketing", "link-building", "web-design"],
    metaTitle: "NAAN KABOB: 0 to 30,000 Organic Visitors | Race Digital",
    metaDescription:
      "How Race Digital took a new Toronto restaurant from zero to about 30,000 monthly organic visitors with local SEO, Maps, content and link building.",
  },
  {
    slug: "roofing-contractors",
    image: roofingImg,
    gallery: [
      { src: roofingMississaugaImg, caption: "Rain Safe Roofing at #1 for \"roofing contractor in Mississauga\"", width: 1600, height: 855 },
      { src: roofingMiltonImg, caption: "The Roof Medic at #1 for \"roofing contractor in Milton\"", width: 1600, height: 841 },
    ],
    client: "Rain Safe Roofing & The Roof Medic",
    industry: "Roofing contractors",
    location: "Mississauga & Milton, Ontario",
    duration: "Ongoing",
    headline: "How two roofing contractors reached",
    accent: "#1 in the Google Map Pack.",
    summary:
      "Roofing is one of the most competitive local markets in North America. A Google Business Profile rebuild, a review engine and steady local content put two Ontario contractors at the top of the Map Pack in their cities.",
    challenge: [
      "Rain Safe Roofing in Mississauga was one of 100+ roofing companies competing for the same searches, with no keyword optimisation for \"roofing contractor in Mississauga\", low-quality photos, infrequent updates and weak call and review signals.",
      "The Roof Medic in Milton faced results dominated by older, established roofers. The profile had poor visual quality and little keyword presence in its reviews, so it simply did not appear for \"roofing contractor in Milton\".",
    ],
    approach: [
      {
        title: "Google Business Profile rebuild",
        note: "Optimised primary and secondary categories, a full roofing service list (shingle repair, roof replacement, emergency repair, skylights and more), keyword-rich descriptions, service areas and booking buttons.",
      },
      {
        title: "Local SEO clean-up",
        note: "Consistent name, address and phone data across 40+ directories, geo-tagged job-site photos and location-based service pages.",
      },
      {
        title: "A keyword-aware review engine",
        note: "Automated review requests with prompts like \"roof replacement Mississauga\", plus a reply to every review that reinforces the service and the area.",
      },
      {
        title: "Local content and engagement",
        note: "Weekly Google Posts, job progress photos, optimised Q&A and Milton-specific posts and FAQs built around searches like \"Milton roof repair\".",
      },
      {
        title: "Ongoing tracking",
        note: "Call tracking, UTM tagging and weekly adjustments based on ranking changes and competitor moves.",
      },
    ],
    results: [
      { value: "#1", label: "Map Pack rank in Mississauga" },
      { value: "#1", label: "Map Pack rank in Milton" },
      { value: "5.0★", label: "Google rating, 250+ reviews combined" },
    ],
    outcome: [
      "Rain Safe Roofing reached the top of the Map Pack for \"roofing contractor in Mississauga\", ahead of long-established companies, with a 5.0 rating from 100+ reviews and more calls and direction requests from neighbourhoods such as Erin Mills, Churchill Meadows and Port Credit.",
      "The Roof Medic took the top spot for \"roofing contractor in Milton\" with a 5.0 rating from 150+ reviews, bringing steady enquiries for roof replacements, emergency patching, winter leak repairs and insurance work, without relying on paid ads.",
    ],
    serviceSlugs: ["seo", "content-marketing", "link-building"],
    metaTitle: "Roofing SEO Case Study: #1 in the Map Pack | Race Digital",
    metaDescription:
      "How Race Digital ranked two Ontario roofing contractors #1 in the Google Map Pack in Mississauga and Milton with profile work, reviews and local content.",
  },
  {
    slug: "london-door-company",
    image: londonDoorImg,
    gallery: [
      { src: londonDoorTrafficImg, caption: "Organic traffic turning around from August 2024", width: 1600, height: 732 },
    ],
    client: "The London Door Company",
    industry: "Home improvement",
    location: "London, UK",
    duration: "3 months",
    headline: "How we reversed a traffic decline and grew organic traffic by",
    accent: "70% in 3 months.",
    summary:
      "A luxury door maker whose organic visits had been sliding for months. Technical fixes, refreshed content and a tighter keyword strategy turned the trend around and brought more enquiries with it.",
    challenge: [
      "The London Door Company, a provider of bespoke and luxury doors for London homes, came to us in July 2024 with a website that had been losing traffic steadily and was down to around 10,000 monthly visitors.",
      "The market is competitive, the content was outdated and not optimised for keywords, and technical problems such as slow pages, broken links and missing meta tags were compounding the effect of recent Google algorithm changes.",
    ],
    approach: [
      {
        title: "SEO audit and technical fixes",
        note: "Found and fixed the issues holding the site back: slow page speed, broken links and missing meta tags.",
      },
      {
        title: "Content optimisation",
        note: "Updated key landing pages with search-optimised copy and started a blog aimed at high-volume, relevant searches.",
      },
      {
        title: "Keyword strategy",
        note: "Focused on long-tail, high-intent keywords and tightened on-page SEO around them.",
      },
      {
        title: "Backlinks and local SEO",
        note: "Earned high-quality links from relevant sources, and optimised the Google Business Profile with location-specific keywords.",
      },
      {
        title: "Ongoing monitoring",
        note: "Adjusted the plan against performance data as results came in.",
      },
    ],
    results: [
      { value: "+70%", label: "Organic traffic in 3 months" },
      { value: "+40%", label: "Online lead enquiries" },
    ],
    outcome: [
      "Within three months organic traffic was up 70% and online lead enquiries were up 40%, restoring the site's visibility in a highly competitive luxury home improvement market.",
      "The recovery shows how quickly technical fixes combined with content built around conversion can turn organic growth into qualified leads.",
    ],
    serviceSlugs: ["seo", "content-marketing", "link-building"],
    metaTitle: "SEO Case Study: +70% Organic Traffic | Race Digital",
    metaDescription:
      "How Race Digital grew organic traffic 70% and enquiries 40% in three months for a London luxury door company with technical SEO, content and link building.",
  },
  {
    slug: "air-riderz",
    image: airRiderzImg,
    gallery: [
      { src: airRiderzGa4Img, caption: "GA4: Jan–Jul 2024 vs Jan–Jul 2023 by channel", width: 1600, height: 927 },
      { src: airRiderzAcquisitionImg, caption: "GA4 traffic acquisition by channel", width: 1600, height: 737 },
    ],
    client: "Air Riderz",
    industry: "Entertainment",
    location: "Ontario, Canada",
    duration: "7 months",
    headline: "How a four-location trampoline park grew organic users by 392% and ticket purchases by",
    accent: "3,029%.",
    summary:
      "Four venues sharing one undifferentiated website. A location-by-location site structure, local content and targeted paid search drove traffic and ticket sales up across the board.",
    challenge: [
      "Air Riderz is a trampoline park brand with four locations: Mississauga, Vaughan, Aurora and New York. All four lived under a single domain with no separation between them, which made it hard to target location-specific keywords.",
      "Without location subdirectories the reach of the keyword set was limited, and localised content was diluted on one shared site, so it did little to bring visitors to a specific venue.",
    ],
    approach: [
      {
        title: "A subdirectory for every location",
        note: "Separate sections such as /mississauga/ and /vaughan/, each with its own pages optimised for local search terms and tailored to that venue's visitors.",
      },
      {
        title: "Local content and on-page SEO",
        note: "Location keywords in meta tags, headings and body copy, with unique content on attractions, events and promotions for each venue.",
      },
      {
        title: "Technical SEO",
        note: "A cleaner site architecture that is easier for visitors and search engines to navigate, plus performance work for faster loading.",
      },
      {
        title: "Localised paid search",
        note: "Campaigns for each venue with location-specific ads, and continuous A/B testing of ad copy and landing pages.",
      },
    ],
    results: [
      { value: "+392%", label: "Organic users" },
      { value: "+3,029%", label: "Ticket purchases (key events)" },
      { value: "+248%", label: "New users" },
    ],
    outcome: [
      "Over the first seven months of 2024, compared with the same period a year earlier, organic traffic grew 392%, paid traffic 59%, overall traffic 260% and total sessions 265%, with key events up more than 3,000%.",
      "The case shows how a tailored SEO and paid search strategy, built around each location, can drive footfall for a multi-location business.",
    ],
    serviceSlugs: ["seo", "content-marketing", "link-building", "ppc", "web-design"],
    metaTitle: "Multi-Location SEO: +392% Organic Users | Race Digital",
    metaDescription:
      "How Race Digital grew organic users 392% and ticket purchases 3,029% in seven months for a four-location trampoline park with local SEO and paid search.",
  },
  {
    slug: "beatroute",
    image: beatrouteImg,
    gallery: [
      { src: beatrouteTrafficImg, caption: "Organic traffic: from a two-year plateau to 22,738 visits a month", width: 1600, height: 721 },
      { src: beatrouteKeywordsImg, caption: "Organic keywords: 7,952 ranking terms", width: 1600, height: 618 },
    ],
    client: "BeatRoute",
    industry: "B2B software",
    location: "Global SaaS",
    duration: "12 months",
    headline: "How BeatRoute grew organic traffic by 266% and demo bookings by",
    accent: "367%.",
    oneLine:
      "Got a sales software company past two years of flat traffic and lifted demo bookings by 367%.",
    summary:
      "A sales enablement platform stuck at the same traffic for two years. High-intent keyword targeting, a content overhaul, technical fixes and conversion work turned search into a steady source of demos.",
    challenge: [
      "BeatRoute is a goal-driven sales enablement platform built for retail businesses. Despite a strong product, organic traffic had hovered around 6,000 users a month for two years with little movement, which limited leads and demo bookings.",
      "It barely ranked for high-intent terms like \"sales enablement platform\", its content did not speak to retail pain points, and slow pages, missing alt text and broken internal links were holding the site back in search.",
    ],
    approach: [
      {
        title: "Data-driven keyword targeting",
        note: "High-intent and long-tail terms such as \"goal-driven sales enablement\" and \"sales enablement platform for retail\", prioritising lower competition with high conversion potential.",
      },
      {
        title: "Content marketing overhaul",
        note: "25+ SEO-optimised blog posts on retail pain points, landing pages rewritten for conversion, and downloadable whitepapers and case studies to capture leads.",
      },
      {
        title: "Technical SEO",
        note: "PageSpeed score raised from 47 to 88, 120+ broken internal links fixed, alt text added to 300+ images and schema markup implemented.",
      },
      {
        title: "Backlink acquisition",
        note: "75 high-quality backlinks from SaaS directories, retail blogs and industry publications, plus referral traffic from retail tech partnerships.",
      },
      {
        title: "Conversion rate optimisation",
        note: "A/B tested demo page CTAs, forms and banners, lifting conversion rate by 42% and cutting form completion time by 35%.",
      },
    ],
    results: [
      { value: "+266%", label: "Organic traffic (6K → 22K/month)" },
      { value: "+367%", label: "Demo bookings" },
      { value: "50+", label: "Page-one keywords" },
    ],
    outcome: [
      "Within a year monthly organic traffic grew from about 6,000 to 22,000 users. Demo bookings rose 367% as the conversion rate climbed from 2.3% to 8.4%, and average session duration increased by 45%.",
      "BeatRoute now ranks on Google's first page for 50+ high-intent keywords, and its blog alone brings in more than 7,000 organic visits a month that feed the sales pipeline.",
    ],
    serviceSlugs: ["seo", "content-marketing", "link-building", "web-design"],
    metaTitle: "B2B SaaS SEO: +266% Traffic, +367% Demos | Race Digital",
    metaDescription:
      "How Race Digital grew BeatRoute's organic traffic from 6,000 to 22,000 users a month and demo bookings 367% with keyword strategy, content and technical SEO.",
  },
  {
    slug: "ecommerce-packaging-google-ads",
    image: packagingImg,
    gallery: [
      { src: packagingBeforeAfterImg, caption: "Google Ads account: Feb–May 2026 vs Jun–Sep 2026", width: 1600, height: 318 },
    ],
    client: "Retail e-commerce packaging supplier",
    anonymized: true,
    industry: "E-commerce",
    location: "India",
    duration: "4 months",
    headline: "How we doubled Google Ads revenue while every conversion got",
    accent: "40% cheaper.",
    summary:
      "A profitable but unpredictable account with days of near-zero spend. Stable delivery, step-by-step scaling and a focus on the most profitable campaigns doubled conversion value at a higher ROAS.",
    challenge: [
      "Between February and May 2026 the account was profitable but inconsistent. ROAS fell to 8.01 in April, and cost per conversion swung between ₹90 and ₹237.",
      "Some days ran almost no spend at all, which limited reach and made results hard to predict, let alone scale.",
    ],
    approach: [
      {
        title: "Stabilising daily delivery",
        note: "Fixed the gaps behind near-zero spend days, giving Google's bidding a steady flow of conversion data to optimise against.",
      },
      {
        title: "Controlled month-on-month scaling",
        note: "Raised monthly spend from ₹31.6k in June to ₹72.9k in September, only while ROAS held above the earlier 12.85 benchmark.",
      },
      {
        title: "Cost per conversion optimisation",
        note: "Concentrated budget on the campaigns and products driving the most profitable conversions, with ongoing bid and budget reviews.",
      },
    ],
    results: [
      { value: "+100%", label: "Conversion value (₹1.7m → ₹3.4m)" },
      { value: "+165%", label: "Conversions" },
      { value: "−40%", label: "Cost per conversion (₹127 → ₹76)" },
    ],
    outcome: [
      "Comparing June–September with February–May 2026, ad spend rose 59% while conversion value doubled, conversions grew 165% and ROAS improved from 12.85 to 16.01. Every month beat the earlier benchmark, and August was the best of the eight.",
      "Cost per conversion now holds between ₹71 and ₹85 every month. Every ₹1 of ad spend returns ₹16, and the next phase focuses on average order value and expanding the best campaigns.",
    ],
    serviceSlugs: ["ppc"],
    metaTitle: "E-commerce Google Ads: 2x Revenue, -40% CPA | Race Digital",
    metaDescription:
      "How Race Digital doubled conversion value for a packaging e-commerce store on Google Ads, lifting ROAS from 12.85 to 16.01 and cutting cost per conversion 40%.",
  },
  {
    slug: "icebeanie",
    image: iceBeanieImg,
    gallery: [
      { src: iceBeanieBeforeAfterImg, caption: "Store sessions and sales: October 2024 vs January 2025", width: 1600, height: 448 },
      { src: iceBeanieOctImg, caption: "Google Ads, October 2024: 91.32% ROAS", width: 1600, height: 730 },
      { src: iceBeanieDecImg, caption: "Google Ads, December 2024: 218.05% ROAS", width: 1600, height: 711 },
    ],
    client: "IceBeanie",
    industry: "E-commerce",
    location: "United States",
    duration: "3 months",
    headline: "How a Shark Tank-backed brand went from losing money on ads to",
    accent: "218% ROAS.",
    oneLine:
      "Turned loss-making Google Ads profitable in three months for a Shark Tank-backed brand.",
    summary:
      "An e-commerce brand that could not get a positive return from paid ads. A full audit, a rebuilt Google Ads structure and supporting SEO turned inconsistent results into profitable, growing sales.",
    challenge: [
      "IceBeanie, an e-commerce brand backed by a Shark Tank investor, was struggling to reach a positive return on ad spend from its paid channels.",
      "Results were inconsistent month to month, and the website and organic search were not pulling their weight alongside the ads.",
    ],
    approach: [
      {
        title: "Detailed account and site audit",
        note: "Reviewed campaign structure, tracking, product feeds and the website to find where spend was being wasted.",
      },
      {
        title: "Google Ads restructure",
        note: "Rebuilt campaigns around profitable products and intent, with continuous bid, budget and search term optimisation.",
      },
      {
        title: "Website and SEO improvements",
        note: "On-site and SEO fixes so paid and organic traffic landed on pages that convert.",
      },
    ],
    results: [
      { value: "91% → 218%", label: "Google Ads ROAS (Oct → Dec)" },
      { value: "−52%", label: "Cost per conversion ($58 → $28)" },
      { value: "46 → 117", label: "Monthly orders (Oct → Jan)" },
    ],
    outcome: [
      "Since starting on 23 October 2024, ROAS climbed every month: 91.32% in October, 152.81% in November and 218.05% in December, while cost per conversion fell from $58.18 to $27.75.",
      "Monthly store sales grew from $3,336 in October 2024 to $7,138 in January 2025, orders rose from 46 to 117 and the conversion rate nearly doubled from 1.08% to 2.08%, with growth coming from both Google Ads and organic search.",
    ],
    modified: "2026-12-26",
    serviceSlugs: ["ppc", "seo", "web-design"],
    metaTitle: "IceBeanie Google Ads: 91% to 218% ROAS | Race Digital",
    metaDescription:
      "How Race Digital took Shark Tank-backed IceBeanie from 91% to 218% Google Ads ROAS in three months and more than doubled monthly sales and orders.",
  },
  {
    slug: "warranty67",
    image: warranty67Img,
    gallery: [
      { src: warranty67CreativesImg, caption: "Ad creatives tested: problem–solution, trust and offer-led angles", width: 1600, height: 512 },
      { src: warranty67AdsManagerImg, caption: "Meta Ads Manager: 1,354 clicks at a 4.67% CTR and $0.99 CPC", width: 1600, height: 568 },
    ],
    client: "Warranty67",
    industry: "Automotive",
    location: "United States",
    duration: "6 months",
    headline: "How we scaled Meta ads 4x while keeping cost per lead",
    accent: "under $3.",
    oneLine:
      "Tested Facebook and Instagram ads at $13 a day, then scaled to $52.65 a day without losing efficiency.",
    summary:
      "An extended car warranty provider with no ad history. A test-first system on Facebook and Instagram found what converts, then scaled the budget from $13 to $52.65 a day without losing efficiency.",
    challenge: [
      "Warranty67 had no ad history, no prior learnings and no benchmark cost per lead, in a highly competitive U.S. warranty market that demands a strong offer and trust signals.",
      "The goal was to launch from a controlled budget, prove performance, and only then scale without sacrificing lead quality.",
    ],
    approach: [
      {
        title: "Phase 1: controlled testing",
        note: "Started at $13 a day to gather conversion data and validate targeting.",
      },
      {
        title: "Phase 2: optimisation",
        note: "Refined audiences, creatives and bidding based on lead quality and cost efficiency.",
      },
      {
        title: "Phase 3: scaling",
        note: "Increased budgets only once performance stabilised, up to $52.65 a day.",
      },
      {
        title: "Creative angles tested",
        note: "Repair costs vs predictable monthly protection, nationwide coverage and transparent pricing, offer-led instant quotes, and limited-time savings.",
      },
    ],
    results: [
      { value: "2,090", label: "Leads from Meta ads" },
      { value: "$2.65", label: "Average cost per lead" },
      { value: "6x", label: "Sales while ad spend grew 4x" },
    ],
    outcome: [
      "From launch through month two, cost per lead improved from $2.97 to $2.74 and cost per sale fell from $75.65 to $42.11, even as daily budget quadrupled.",
      "Meta ads generated 2,090 leads and 197 sales, with a 4.67% average CTR and $0.99 average CPC, creating a foundation that can scale further with new creative and audience segments.",
    ],
    serviceSlugs: ["paid-social-ads", "ppc"],
    metaTitle: "Meta Ads Lead Gen Case Study — CPL Under $3 | Race Digital",
    metaDescription:
      "How Race Digital scaled Warranty67's Meta ads from $13 to $52.65 a day, generating 2,090 leads at $2.65 each and 6x more sales.",
  },
  {
    slug: "local-seo-gmb",
    image: gmbImg,
    gallery: [
      { src: gmbOttawaImg, caption: "For God Shakes in the local 3-pack for \"milkshakes Ottawa\"", width: 1600, height: 832 },
      { src: gmbMississaugaImg, caption: "Centre of Healing Minds at the top of the pack for \"therapist in Mississauga\"", width: 1600, height: 846 },
    ],
    client: "For God Shakes & Centre of Healing Minds",
    industry: "Local services",
    location: "Ottawa & Mississauga, Canada",
    duration: "Ongoing",
    headline: "How a milkshake bar and a therapy clinic reached the",
    accent: "local top 3 on Google.",
    summary:
      "Two very different local businesses with the same problem: nobody found them on Google Maps. Profile overhauls, local signals and steady reviews put both in the top 3 for their most valuable searches.",
    challenge: [
      "For God Shakes, a milkshake and dessert bar in Ottawa, did not show up reliably for local dessert searches. Its profile had little keyword targeting, and competing shops had stronger local signals.",
      "Centre of Healing Minds, a mental health clinic in Mississauga, had strong services but low visibility. Other practices outranked it for major therapy keywords, and its profile had no services, posts or FAQs.",
    ],
    approach: [
      {
        title: "Google Business Profile overhaul",
        note: "Keyword-optimised names, descriptions and categories (\"Mental Health Service\", \"Psychotherapist\"), service lists, menus, photos, booking links and tracked website buttons.",
      },
      {
        title: "Local signals",
        note: "Citations and consistent NAP data across 40+ directories, with geo-tagged photos.",
      },
      {
        title: "Competitor benchmarking",
        note: "Studied Burger Factory, Moo Shu Ice Cream and others to find gaps, then targeted terms like \"best milkshakes Ottawa\".",
      },
      {
        title: "Content and reviews",
        note: "Weekly posts and FAQs, automated review collection and keyword-rich replies.",
      },
    ],
    results: [
      { value: "Top 3", label: "\"Milkshakes Ottawa\"" },
      { value: "Top 3", label: "\"Therapist in Mississauga\"" },
      { value: "40+", label: "Directories optimised" },
    ],
    outcome: [
      "For God Shakes now ranks in the local 3-pack for \"milkshakes Ottawa\" above multiple competitors, with a complete live listing showing its rating, reviews, gallery and map placement.",
      "Centre of Healing Minds appears at the top of the local pack for \"therapist in Mississauga\" with a 4.7-star rating from 80 reviews, bringing more calls, website clicks and direction requests from Maps.",
    ],
    serviceSlugs: ["seo"],
    metaTitle: "Local SEO & Google Business Profile Results | Race Digital",
    metaDescription:
      "How Race Digital ranked For God Shakes (Ottawa) and Centre of Healing Minds (Mississauga) in Google's local top 3 with profile and local SEO work.",
  },
  {
    slug: "toyota-dealership",
    image: toyotaImg,
    client: "Toyota Dealer Group",
    industry: "Automotive",
    location: "Gujarat",
    duration: "9 months",
    headline: "A dealership group grew monthly website users by",
    accent: "40%.",
    summary:
      "Showroom footfall was steady, but the website barely contributed. Nine months of technical SEO, service-led content and local search work changed where the enquiries came from.",
    challenge: [
      "The site ranked for the brand name and almost nothing else. Model pages were thin, service pages did not exist, and the three showroom locations shared one address block.",
      "Mobile load time sat above six seconds, so even the traffic that arrived rarely reached an enquiry form.",
    ],
    approach: [
      {
        title: "Cleared the technical debt",
        note: "Compressed a gallery of oversized images, fixed render-blocking scripts and got mobile load under two and a half seconds.",
      },
      {
        title: "Built the service side of the site",
        note: "Dedicated pages for periodic service, insurance renewal, exchange valuation and genuine parts — the searches with the highest commercial intent.",
      },
      {
        title: "Separated the three locations",
        note: "A distinct page, Google Business Profile and citation set per showroom, so each one ranked in its own map pack.",
      },
      {
        title: "Published buyer-stage content",
        note: "Model comparisons, on-road price explainers and finance guides, each linked to the enquiry form for that model.",
      },
    ],
    results: [
      { value: "40%", label: "More monthly website users" },
      { value: "3x", label: "Service page enquiries" },
      { value: "2.4s", label: "Mobile load time, from 6s+" },
    ],
    outcome: [
      "Non-brand organic traffic overtook brand traffic in month seven — the first time the site was bringing in demand rather than catching it.",
      "Service bookings became the strongest digital revenue line, and each showroom now reports its own enquiry numbers.",
    ],
    quote: {
      text: "The reporting finally made sense to the people who run the showrooms, not just the marketing team.",
      who: "General manager, dealer group",
    },
    serviceSlugs: ["seo", "content-marketing", "web-design"],
    metaTitle: "Toyota Dealer Group: 40% More Traffic | Race Digital",
    metaDescription:
      "Technical SEO, service-led content and local search work that grew a Toyota Dealer Group's monthly website users by 40% and tripled service enquiries.",
  },
  {
    slug: "the-cupule-wedding-venue",
    image: cupuleImg,
    client: "The Cupule Wedding Venue",
    industry: "Hospitality & events",
    location: "Ahmedabad",
    duration: "11 months",
    headline: "A venue lifted organic traffic",
    accent: "190%.",
    summary:
      "Wedding venues get chosen on photographs and shortlists. We made sure The Cupule appeared on both — and turned a quiet enquiry form into a booked calendar.",
    challenge: [
      "The venue was invisible for every search that mattered: banquet halls in Ahmedabad, outdoor wedding venue, capacity-based queries. Competitors with weaker properties outranked it purely on content.",
      "The site had one gallery, no pricing guidance and an enquiry form that asked for eleven fields before a date.",
    ],
    approach: [
      {
        title: "Mapped the whole planning journey",
        note: "From first search to site visit — capacity guides, seasonal pricing explainers, vendor checklists and real event galleries.",
      },
      {
        title: "Rebuilt the enquiry flow",
        note: "Three fields, a date picker and a WhatsApp option. Response time targets agreed with the venue team.",
      },
      {
        title: "Owned local and visual search",
        note: "Google Business Profile posts after every event, geo-tagged galleries and a steady stream of reviews.",
      },
      {
        title: "Layered paid social over peak season",
        note: "Instagram and Meta campaigns targeted to engaged couples and their families in the three months before wedding season.",
      },
    ],
    results: [
      { value: "190%", label: "Increase in organic traffic" },
      { value: "30%", label: "More conversions" },
      { value: "4.6x", label: "Enquiry-to-visit rate" },
    ],
    outcome: [
      "Peak season sold out earlier than any previous year, and the venue started turning down dates rather than chasing them.",
      "Organic now brings more qualified enquiries than any referral platform the venue had been paying for.",
    ],
    quote: {
      text: "We stopped paying listing sites for leads we could get ourselves.",
      who: "Owner, The Cupule",
    },
    serviceSlugs: ["seo", "content-marketing", "paid-social-ads"],
    metaTitle: "The Cupule Case Study — 190% Traffic Growth | Race Digital",
    metaDescription:
      "How Race Digital grew a wedding venue's organic traffic 190% and lifted conversions 30% with content, local SEO and seasonal paid social.",
  },
  {
    slug: "d2c-home-decor",
    image: homeDecorImg,
    client: "D2C home décor brand",
    anonymized: true,
    industry: "E-commerce",
    location: "Pan-India",
    duration: "6 months",
    headline: "Return on ad spend rebuilt from 1.4x to",
    accent: "4.1x.",
    summary:
      "A décor label was scaling spend and shrinking margin. The fix was not a bigger budget — it was a feed, a funnel and honest attribution.",
    challenge: [
      "Shopping campaigns ran on an unoptimised feed: missing attributes, one product type for 400 SKUs, and no exclusion for out-of-stock lines.",
      "Meta and Google both claimed the same conversions, so the team kept scaling channels that were reporting each other's sales.",
    ],
    approach: [
      {
        title: "Fixed the product feed first",
        note: "Structured titles, complete attributes, custom labels by margin band and automated out-of-stock exclusions.",
      },
      {
        title: "Built a real measurement layer",
        note: "Server-side tracking, GA4 as the referee, and a weekly blended-ROAS view instead of platform-reported numbers.",
      },
      {
        title: "Separated prospecting from retention",
        note: "Cold audiences got story-led creative, warm audiences got catalogue and offer, and email picked up the rest.",
      },
      {
        title: "Scaled by margin, not revenue",
        note: "Budget followed the custom labels — high-margin ranges got the spend, loss-leaders got capped.",
      },
    ],
    results: [
      { value: "4.1x", label: "Blended return on ad spend" },
      { value: "34%", label: "Lower cost per acquisition" },
      { value: "2.2x", label: "Repeat purchase rate" },
    ],
    outcome: [
      "Six months in, the brand was profitable on first purchase for the first time — with a repeat rate that made the second one nearly free.",
      "The feed and label system now runs on autopilot, so new collections launch with correct targeting from day one.",
    ],
    quote: {
      text: "The weekly number we look at now is margin, not revenue. That change alone was worth the retainer.",
      who: "Founder, D2C décor brand",
    },
    serviceSlugs: ["ppc", "paid-social-ads", "web-design"],
    metaTitle: "D2C Ecommerce Case Study — 4.1x ROAS | Race Digital",
    metaDescription:
      "Feed optimisation, server-side tracking and margin-led scaling that took a D2C home décor brand from 1.4x to 4.1x blended return on ad spend.",
  },
  {
    slug: "b2b-manufacturing",
    image: manufacturingImg,
    client: "Industrial components manufacturer",
    anonymized: true,
    industry: "B2B manufacturing",
    location: "Gujarat & export",
    duration: "12 months",
    headline: "Export enquiries multiplied by",
    accent: "5x.",
    summary:
      "A twenty-year-old manufacturer had a catalogue PDF and a contact form. Twelve months later, buyers in four countries were finding them on search.",
    challenge: [
      "Every product lived inside a downloadable PDF, invisible to search engines. The site had eleven indexable pages for a catalogue of 300 parts.",
      "Enquiries arrived by phone from existing distributors only. There was no digital route for a new buyer to discover the company.",
    ],
    approach: [
      {
        title: "Turned the catalogue into pages",
        note: "Indexable product and application pages with specifications, tolerances and use cases written for procurement engineers.",
      },
      {
        title: "Targeted specification searches",
        note: "Keyword research around part numbers, materials and application queries rather than generic category terms.",
      },
      {
        title: "Earned technical authority links",
        note: "Trade directories, industry publications and supplier listings that buyers already trust.",
      },
      {
        title: "Built a qualification-first enquiry flow",
        note: "Quantity, application and timeline captured up front, so the sales team spent their day on live opportunities.",
      },
    ],
    results: [
      { value: "5x", label: "Qualified export enquiries" },
      { value: "300+", label: "Indexable product pages" },
      { value: "4", label: "New export markets reached" },
    ],
    outcome: [
      "Organic search became the company's second-largest source of new business after distributor referrals.",
      "The catalogue is now a living part of the site — new SKUs go live in hours instead of the next print run.",
    ],
    quote: {
      text: "For twenty years our website was a brochure. Now it brings buyers we have never met.",
      who: "Director, components manufacturer",
    },
    serviceSlugs: ["seo", "link-building", "content-marketing"],
    metaTitle: "B2B Manufacturing Case Study — 5x Enquiries | Race Digital",
    metaDescription:
      "How Race Digital turned a PDF catalogue into 300 indexable pages and multiplied a manufacturer's qualified export enquiries fivefold in twelve months.",
  },
  {
    slug: "healthcare-clinic-network",
    image: healthcareImg,
    client: "Multi-speciality clinic network",
    anonymized: true,
    industry: "Healthcare",
    location: "Ahmedabad",
    duration: "8 months",
    headline: "Appointment bookings up",
    accent: "112%.",
    summary:
      "Six clinics, one phone number and no way to tell which location a patient wanted. Local SEO and a rebuilt booking flow sorted both.",
    challenge: [
      "All six clinics shared a single Google Business Profile and one landing page, so none of them ranked in their own neighbourhood.",
      "Bookings happened by phone during working hours only — anyone searching after 8pm simply went elsewhere.",
    ],
    approach: [
      {
        title: "Gave each clinic its own presence",
        note: "Location pages with doctors, timings, directions and speciality lists, each tied to a verified profile.",
      },
      {
        title: "Wrote for symptom searches",
        note: "Reviewed, plain-language guides answering the questions patients actually type before they book.",
      },
      {
        title: "Made booking work at midnight",
        note: "A three-step online booking flow with slot availability per clinic and WhatsApp confirmation.",
      },
      {
        title: "Built a review engine",
        note: "Post-visit review requests that lifted every location above four and a half stars within two quarters.",
      },
    ],
    results: [
      { value: "112%", label: "More appointment bookings" },
      { value: "6", label: "Clinics ranking in local packs" },
      { value: "41%", label: "Bookings made after hours" },
    ],
    outcome: [
      "Four in ten bookings now arrive outside working hours — revenue that previously went to whoever picked up first.",
      "Each clinic manager gets a monthly one-page report for their own location.",
    ],
    quote: {
      text: "Patients used to call the wrong branch. Now they book the right one, at the right time, on their own.",
      who: "Operations head, clinic network",
    },
    serviceSlugs: ["seo", "web-design", "ppc"],
    metaTitle: "Healthcare SEO Case Study — 112% Bookings | Race Digital",
    metaDescription:
      "Local SEO and a rebuilt booking flow that doubled appointments for a six-clinic network in Ahmedabad, with 41% of bookings made after hours.",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
