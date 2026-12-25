/**
 * Websites Race Digital has built, shown on the Website Development page.
 *
 * RULE: only entries with `approved: true` are ever rendered. Set it to true once the client is
 * happy to be shown publicly. The section stays hidden until at least one site is approved.
 */
export interface PortfolioSite {
  name: string;
  url: string;
  note: string;
  approved: boolean;
}

export const portfolio: PortfolioSite[] = [
  {
    name: "Albionshire",
    url: "https://albionshire.co.uk",
    note: "Car diagnostic tools store, UK",
    approved: true,
  },
  {
    name: "Zaynah",
    url: "https://zaynah.co.uk",
    note: "Modest fashion store, UK",
    approved: true,
  },
  {
    name: "Warranty67",
    url: "https://warranty67.com",
    note: "Vehicle protection plans, US",
    approved: true,
  },
  {
    name: "EverHealth Institute",
    url: "https://everhealthinstitute.com",
    note: "Longevity medicine practice, US",
    approved: true,
  },
  {
    name: "Solace Wellness IV",
    url: "https://solacewellnessiv.com",
    note: "IV therapy in Las Vegas, US",
    approved: true,
  },
  {
    name: "Titan Apex Group",
    url: "https://titanapexgroup.com",
    note: "Renovation and landscaping, Canada",
    approved: true,
  },
  {
    name: "7 Senses",
    url: "https://7sensesprc.com",
    note: "Paediatric therapy centre, India",
    approved: true,
  },
];

export const approvedPortfolio = portfolio.filter((s) => s.approved);
