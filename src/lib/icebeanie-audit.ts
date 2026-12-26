// Findings from IceBeanie's own technical site audit, 24-25 October 2024, shared with their permission.
// It was done in the first week of the project that started on 23 October 2024 (see the case study).
// Written in the past tense because the site has changed since.
export const iceBeanieAudit = [
  {
    when: "Fix first",
    items: [
      {
        found: "Health.com and Wikipedia were linking to pages that no longer existed",
        fix: "Redirect the 6 dead addresses to the right live pages",
      },
      {
        found:
          "2 old product pages that used to bring in traffic showed \u201cpage not found\u201d",
        fix: "Send visitors to the current product",
      },
    ],
  },
  {
    when: "Fix next",
    items: [
      {
        found: "15 pages in the sitemap had no links from the rest of the site",
        fix: "Link to the useful ones and remove the rest",
      },
      {
        found: "6 main pages had no description for Google to show",
        fix: "Write one for each page",
      },
    ],
  },
];
