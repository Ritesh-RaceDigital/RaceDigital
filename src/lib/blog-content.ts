import agfCoverImg from "@/assets/cases/agf-cover.webp";
import albionshireChatgptVisitsImg from "@/assets/cases/albionshire-chatgpt-visits.webp";
import chatgptGuideImg from "@/assets/blog/chatgpt-guide.webp";
import googleAdsCostUkImg from "@/assets/blog/google-ads-cost-uk.webp";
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
  /** Interactive block shown before `after`. */
  widget?: "answer-test";
  figure?: { src: string; alt: string; caption: string; width: number; height: number };
  /** The result a reader can check once the step is finished. */
  outcome?: string;
  /** Paragraphs shown after the list or table. */
  after?: string[];
}

export const posts: BlogPost[] = [
  {
    slug: "how-to-get-my-business-on-chatgpt",
    image: chatgptGuideImg,
    title: "How to get your business on ChatGPT: 9 steps you can measure",
    excerpt:
      "Most guides give you a list of tips and no way to tell if they worked. Here each step ends with a result you can check, using OpenAI's own rules, published studies and real client numbers.",
    category: "SEO",
    date: "2026-12-26",
    author: "Race Digital Team",
    metaTitle: "How to Get Your Business on ChatGPT (2026) | Race Digital",
    metaDescription:
      "Nine steps to get your business on ChatGPT, each with a result you can check. Includes a 20-answer test, a 90-day scorecard and real client numbers.",
    related: [
      { label: "How a UK store's ChatGPT visits grew 3.5x", href: "/case-studies/chatgpt-traffic-albionshire" },
      { label: "Get an AI search visibility audit", href: "/services/ai-search-visibility-audit" },
      { label: "Outsource AEO to India: prices and 90-day plan", href: "/services/outsource-aeo-services-to-india" },
      { label: "Ask us for a free ChatGPT check", href: "/contact" },
    ],
    sources: [
      { label: "OpenAI: setting up your business on ChatGPT", href: "https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt" },
      { label: "OpenAI: overview of its crawlers", href: "https://developers.openai.com/api/docs/bots" },
      { label: "OpenAI: ChatGPT search", href: "https://help.openai.com/en/articles/9237897-chatgpt-search" },
      { label: "Rankry: 6,107 AI answers about local businesses, December 2026", href: "https://rankry.ai/blog/what-ai-cites-for-local-businesses/" },
      { label: "Verlua: 240 AI answers, November 2026", href: "https://www.verlua.com/blog/ai-recommendations-local-business-study" },
      { label: "Link Tech Solutions: 20 ChatGPT searches, September 2026", href: "https://linktechsolutions.io/insights/how-chatgpt-picks-local-businesses" },
      { label: "Aloi Digital: 352 ChatGPT questions in Sicily, 2026", href: "https://aloidigital.com/en/blog/guides/how-to-rank-in-chatgpt" },
      { label: "Search Engine Land: 12 prompts run 100 times each", href: "https://searchengineland.com/repeated-chatgpt-runs-brand-visibility-468552" },
      { label: "Search Engine Journal: Ahrefs research on AI search myths", href: "https://www.searchenginejournal.com/ai-search-myths-debunked-ahrefs-spa/" },
      { label: "Search Engine Journal: llms.txt study of 300,000 domains", href: "https://www.searchenginejournal.com/llms-txt-shows-no-clear-effect-on-ai-citations-based-on-300k-domains/561542/" },
      { label: "Ahrefs: does schema increase AI citations?", href: "https://ahrefs.com/blog/schema-ai-citations/" },
      { label: "Search Engine Land: ChatGPT sales across 94 online stores", href: "https://searchengineland.com/chatgpt-vs-non-branded-organic-search-conversions-470321" },
      { label: "Search Engine Land: ChatGPT sales across 973 online stores", href: "https://searchengineland.com/llms-google-referral-conversion-study-463747" },
    ],
    body: [
      {
        heading: "The short answer",
        paragraphs: [
          "To get your business on ChatGPT, let its search crawler read your website, claim your business profile where it's available, give each service its own clear page, and get listed on the sites ChatGPT already uses for your trade. Then measure it, because one good answer proves nothing.",
          "You can't buy your way into its recommendations. OpenAI says there is no way to guarantee a top spot, and that advertising doesn't change ChatGPT's independent answers. Anyone selling you a guaranteed place is selling something that doesn't exist.",
        ],
      },
      {
        heading: "Why most advice on this disagrees",
        paragraphs: [
          "Ask where ChatGPT gets its local recommendations and you'll be told \"directories\" or \"your own website\", with a study to prove it. We read four from 2026, and they don't agree.",
        ],
        table: {
          head: ["Study", "ChatGPT answers", "Business websites", "Directories"],
          rows: [
            ["Link Tech, Southern California", "20", "4% of sources", "85% of sources"],
            ["Verlua, Sacramento area", "80", "67% of sources", "21% of sources"],
            ["Rankry, Pennsylvania", "2,287", "Own site linked in 61% of answers that named the business", "In 43% of answers"],
            ["Aloi Digital, Sicily", "352", "In 39% of answers", "In 56% of answers"],
          ],
        },
        after: [
          "They asked different questions, in different places, and counted differently. All four companies also sell this kind of work, and so do we.",
          "So don't pick a side. You need a website ChatGPT can read and a presence on the sites it checks. Your own test, in step 1, will show which matters more for your business.",
        ],
      },
      {
        heading: "Step 1: Run the 20-answer test",
        paragraphs: [
          "Do this before you change anything. ChatGPT gives different answers to the same question. In one test, 12 questions were asked 100 times each. A single answer named about 10 companies, but around 44 came up in total, and only about 5 of them appeared in most answers.",
          "So don't check once. Pick five questions a buyer would ask and ask each one four times, in a new temporary chat each time. That gives you 20 answers.",
        ],
        table: {
          head: ["Question type", "Copy this and fill in the gaps"],
          rows: [
            ["Best in area", "Who are the best [service] companies in [town]?"],
            ["Problem", "I have [problem]. Who can fix it near [town]?"],
            ["Budget", "Can you recommend an affordable [service] for a [type of customer]?"],
            ["Comparison", "What are good alternatives to [your biggest competitor]?"],
            ["Specific need", "Which [service] companies offer [your speciality]?"],
          ],
        },
        after: [
          "Leave your own name out of the questions. For each answer, write down whether you were named, who else was, and which websites it linked to.",
        ],
        outcome: "You have a sheet with 20 answers, a score out of 20, your top three rivals, and the five websites ChatGPT linked to most.",
      },
      {
        heading: "Step 2: Let ChatGPT read your website",
        paragraphs: [
          "OpenAI uses separate crawlers for separate jobs, and people often block the wrong one. The one that matters here is OAI-SearchBot. If your site blocks it, you won't be shown in ChatGPT's search answers, apart from a plain link at most.",
        ],
        table: {
          head: ["Crawler", "What it's for", "What to do"],
          rows: [
            ["OAI-SearchBot", "Showing sites in ChatGPT search", "Allow it"],
            ["GPTBot", "Training future AI models", "Your choice. It's separate from search"],
            ["ChatGPT-User", "Opening a page when a user's question needs it", "Don't block it in your firewall"],
          ],
        },
        after: [
          "Open yourwebsite.com/robots.txt and look for \"Disallow\" under OAI-SearchBot or under the star (*). Then ask whoever runs your hosting or security if AI bots are being blocked there too, because that won't show in robots.txt.",
          "Last, right-click your main service page, choose \"View page source\" and search for a sentence from the page. If it isn't there, the text only loads later through code, and some crawlers may miss it.",
        ],
        outcome: "OAI-SearchBot is allowed, and the main text of your top five pages shows in the page source. OpenAI says robots.txt changes take about 24 hours to be picked up.",
      },
      {
        heading: "Step 3: Claim your business in ChatGPT",
        paragraphs: [
          "ChatGPT now has a Business Hub where you can claim your listing. You don't need to run ads.",
        ],
        list: [
          "Open Business Hub from the ChatGPT sidebar and search for your business.",
          "Choose your listing, or add your business if that's offered.",
          "Prove it's yours by phone, business email, a DNS record on your domain, or your Shopify store.",
          "Complete the identity check. You need it before you can publish changes or see your numbers.",
          "Fill in your website, description, category and logo. Online stores can also add a product feed.",
        ],
        ordered: true,
        after: [
          "It isn't open to everyone. It depends on your country and type of business, and at the time of writing local shops and restaurants can only claim US listings. If you're in the UK, Canada or Australia, check whether yours appears, and move on if it doesn't.",
          "Claiming doesn't make ChatGPT recommend you more. OpenAI says so. It does let you correct your details, and see your mentions and website clicks for the last 28 days.",
        ],
        outcome: "Your profile is approved and you've noted your first 28-day mentions and clicks, or you've confirmed it isn't available to you yet.",
      },
      {
        heading: "Step 4: Get your Google profile and reviews in order",
        paragraphs: [
          "This helps ChatGPT too. In the Sicily study, businesses rated 4.8 or higher had about three times the odds of being named. Having a website linked from the Google profile went with 2.6 times the odds.",
          "Reviews aren't everything. In the Southern California test, the most-reviewed business came first in only 2 of 19 lists. Being in the town the customer asked about mattered more. These studies show what goes together, not what causes it.",
          "Ask every happy customer for a review and make it easy with a direct link. Never buy reviews or offer something in return.",
        ],
        outcome: "Your Google profile links to your website, shows the right services and areas, and every finished job triggers a review request. Track your rating and new reviews each month.",
      },
      {
        heading: "Step 5: Give every service its own page",
        paragraphs: [
          "When ChatGPT linked to a local business's website in the Pennsylvania study, 54% of links went to the homepage and 33% to service pages. None went to blog posts. If you run a local business, fix those pages before you write another article.",
          "Name your main services on the homepage as well. In Sicily, businesses that mentioned a service on their homepage had almost four times the odds of being suggested for it.",
          "Each service page should answer these in plain text near the top:",
        ],
        list: [
          "What you do, in one sentence a customer would use",
          "Who it's for, and who it isn't for",
          "The towns or countries you cover",
          "What it costs, or a starting price",
          "How long it takes and what happens next",
          "Proof: a real result, a review or a photo of the work",
        ],
        after: [
          "If you sell online, do the same on category and product pages: which models it fits, what's in the box, and what to choose instead if it's not right.",
        ],
        outcome: "Every service you want to be found for has its own page, linked from your homepage, that answers all six points.",
      },
      {
        heading: "Step 6: Make your facts agree everywhere",
        paragraphs: [
          "AI tools repeat what they find, including your mistakes. We audited The Whispering Trails, a motorcycle tour company in Guatemala, and found 11 statements on its website that contradicted its own booking terms, including \"free cancellation\". AI tools were passing them on to riders.",
          "The same audit showed why ChatGPT needs its own check. The company was named in 135 of 192 answers across four AI tools, yet reached Google's first page in only 6 of 104 searches that didn't include its name. Doing well in one tells you little about the other.",
          "Write down ten facts: name, address, phone, hours, services, areas, prices, payment terms, cancellation policy and year started. Then check them on your website, Google, social profiles and main directories. Finish by asking ChatGPT about your business by name.",
        ],
        outcome: "All ten facts match in every place you checked, and ChatGPT gets them right when you ask about you.",
      },
      {
        heading: "Step 7: Get listed where ChatGPT looks",
        paragraphs: [
          "Don't pay for 200 directory listings. Go back to the websites ChatGPT linked to in your 20 answers and start there. They change a lot by trade, as these US figures from the Pennsylvania study show:",
        ],
        table: {
          head: ["Trade", "Sites ChatGPT linked to most (share of answers)"],
          rows: [
            ["Injury lawyers", "Avvo 42%, Super Lawyers 32%"],
            ["Chiropractors", "Healthgrades 36%, WebMD 14%"],
            ["Remodelling", "Angi 33%, HomeAdvisor 31%"],
            ["Plumbers", "Angi 32%"],
            ["Heating and cooling", "Best Pros in Town 30%, Angi 24%"],
            ["Vets, orthodontists, physical therapy", "No directory reached 10%"],
          ],
        },
        after: [
          "Selling software, products or agency services? Look for \"best of\" articles instead. Ahrefs found that lists like these made up about 44% of the pages ChatGPT cited for those searches. Ask the authors to consider you, and give them a reason: a demo, real data or a customer they can speak to.",
        ],
        outcome: "You have a full, accurate listing on each of the five sites from your test that accepts businesses like yours, and you've contacted the authors of the articles.",
      },
      {
        heading: "Step 8: Track visits, enquiries and sales",
        paragraphs: [
          "Being named is nice. Being paid is better. In Google Analytics, open Reports, then Acquisition, then Traffic acquisition. Change the first column to \"Session source\" and search for \"chatgpt\".",
          "Here's what that looks like for Albionshire, a UK online store we work with. Visits from ChatGPT went from 240 to 842 between two equal 115-day periods, and the later visits brought £2,302 in sales.",
        ],
        figure: {
          src: albionshireChatgptVisitsImg,
          alt: "Google Analytics chart of daily visits from chatgpt.com to Albionshire, rising from October 2026",
          caption: "Albionshire's real Google Analytics: daily visits from chatgpt.com, 9 May to 24 December 2026.",
          width: 1399,
          height: 860,
        },
        after: [
          "We don't claim all of that growth, because more people are using ChatGPT to shop. The work was mostly careful SEO: technical fixes, fuller category pages and better repair guides.",
          "Analytics misses people who see your name in ChatGPT and then search for you on Google. So add one question to your enquiry form: \"How did you hear about us?\"",
        ],
        outcome: "ChatGPT shows as its own source in your Analytics, form enquiries, calls and orders are counted, and your form asks how people found you.",
      },
      {
        heading: "Step 9: Test again, and don't fool yourself",
        paragraphs: [
          "Run the same 20-answer test every month, with the same questions. Then check the change is big enough to mean something. If you were named in 4 answers and now it's 7, that feels like progress, but it could easily be luck.",
        ],
        widget: "answer-test",
        after: [
          "This uses a standard statistical check (Fisher's exact test, at the usual 5% level). Treat it as a guide, since repeated questions aren't fully independent. If someone shows you one screenshot as proof, ask them for the other 19.",
        ],
        outcome: "You have two or more tests with the same questions, and you know whether the change is likely to be real.",
      },
      {
        heading: "What to skip",
        paragraphs: ["These get sold a lot. The evidence for them is weak."],
        table: {
          head: ["What's sold", "What the evidence says"],
          rows: [
            ["An llms.txt file", "A study of 300,000 domains found no clear link with being cited by AI. Harmless, but not worth paying for."],
            ["Schema markup as an AI trick", "Ahrefs tracked 1,885 pages that added it. ChatGPT citations barely moved. It's still useful for Google's rich results."],
            ["More social media followers", "Of the 70 businesses named most often in the Sicily study, 30 had under 1,000 followers."],
            ["Guaranteed ChatGPT rankings", "OpenAI says top placement can't be guaranteed."],
          ],
        },
      },
      {
        heading: "Your 90-day scorecard",
        paragraphs: ["Copy this into a spreadsheet. The targets are ours, set to be realistic for a small business. They aren't promises."],
        table: {
          head: ["Measure", "Day 1", "Day 30", "Day 90"],
          rows: [
            ["Answers that name you", "Your score out of 20", "Test again", "Enough of a rise to pass the check in step 9"],
            ["ChatGPT can read your main pages", "Check five", "5 of 5", "5 of 5"],
            ["Facts that match everywhere", "Count out of 10", "10 of 10", "10 of 10"],
            ["Services with their own full page", "Count them", "Your top three", "All of them"],
            ["Listings on sites ChatGPT uses", "Count out of 5", "3 of 5", "Every one that accepts you"],
            ["Visits from ChatGPT", "Last 90 days", "Watch only", "More than the 90 days before"],
            ["Enquiries or sales from ChatGPT", "Set up tracking", "Being counted", "First ones recorded"],
          ],
        },
        after: [
          "If the first five rows are done and your score hasn't moved by day 90, look at who ChatGPT names instead of you. Compare their reviews, their pages and where they're listed. That's your next list of jobs.",
        ],
      },
      {
        heading: "Is it worth your time?",
        paragraphs: [
          "Yes, if you keep it in proportion. Across 973 online stores, ChatGPT sent about 0.2% of visits in the year to July 2025. For Albionshire it's now 3%. Google still sends far more.",
          "Whether those visitors buy more is unsettled. One study of 94 stores found ChatGPT visitors bought more often than people from non-brand Google searches, 1.81% against 1.39%. The study of 973 stores found they bought less often than Google visitors.",
          "The good news is that most of these steps also help you on Google, so the work isn't wasted either way. Fix your pages, facts and reviews first, and treat ChatGPT as a bonus you measure.",
        ],
      },
      {
        heading: "Want us to run the first test?",
        paragraphs: [
          "Send us your website and the main thing you sell. We'll check whether ChatGPT names you, who it names instead, and what we'd fix first. It's free, and you can do the work yourself afterwards. If you'd like us to do it, monthly plans start at US$250, £200, C$350 or A$375.",
        ],
      },
    ],
  },
  {
    slug: "google-ads-management-cost-uk",
    image: googleAdsCostUkImg,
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
    related: [
      { label: "Website design and development", href: "/services/web-design" },
      { label: "Outsource web development to India: prices and process", href: "/services/outsource-web-development-to-india" },
      { label: "Google Ads audit checklist: 10 checks", href: "/blog/cut-wasted-google-ads-spend" },
    ],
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
    related: [
      { label: "Our link building service", href: "/services/link-building" },
      { label: "Content marketing services", href: "/services/content-marketing" },
      { label: "Outsource SEO to India: prices and process", href: "/services/outsource-seo-to-india" },
    ],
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
    related: [
      { label: "Google Ads management, with one clear monthly report", href: "/services/ppc" },
      { label: "Outsource Google Ads to India: prices and process", href: "/services/outsource-google-ads-to-india" },
      { label: "How Albionshire cut ad spend by 81%", href: "/case-studies/google-ads-albionshire" },
    ],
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
    related: [
      { label: "Facebook and Instagram ads management", href: "/services/paid-social-ads" },
      { label: "Outsource social media to India: prices and process", href: "/services/outsource-social-media-to-india" },
      { label: "How A$407 of Christmas ads sold 10 gift vouchers", href: "/case-studies/meta-ads-vintage-classic-car-hire" },
    ],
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
      ...(section.outcome ? [section.outcome] : []),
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
