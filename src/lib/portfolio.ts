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
  { name: "Outshine Energy", url: "https://outshineenergy.com.au", note: "Australia", approved: false },
  { name: "Albionshire", url: "https://albionshire.co.uk", note: "United Kingdom", approved: false },
  { name: "Zaynah", url: "https://zaynah.co.uk", note: "United Kingdom", approved: false },
  { name: "Warranty67", url: "https://warranty67.com", note: "United States", approved: false },
  { name: "Zumanely", url: "https://zumanely.ai", note: "", approved: false },
  { name: "My Medicine Mart", url: "https://mymedicinemart.com", note: "", approved: false },
  { name: "JS Project Services", url: "https://jsprojectservices.com", note: "", approved: false },
  { name: "7 Senses PRC", url: "https://7sensesprc.com", note: "", approved: false },
  { name: "Titan Apex Group", url: "https://titanapexgroup.com", note: "", approved: false },
  { name: "Ever Health Institute", url: "https://everhealthinstitute.com", note: "", approved: false },
  { name: "Solace Wellness IV", url: "https://solacewellnessiv.com", note: "", approved: false },
];

export const approvedPortfolio = portfolio.filter((s) => s.approved);
