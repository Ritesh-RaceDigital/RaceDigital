import ritesh from "@/assets/team-ritesh.webp";
import riteshSm from "@/assets/team-ritesh-sm.webp";

/** Source for every date and figure in this file: Ritesh's LinkedIn profile, read 26 December 2026. */
export const founder = {
  name: "Ritesh Priyankar",
  role: "Co-Founder & CEO",
  path: "/about/ritesh-priyankar",
  linkedin: "https://www.linkedin.com/in/ritesh-racedigital/",
  calendly: "https://calendly.com/ritesh-p-racedigital/30min",
  photo: ritesh,
  photoSm: riteshSm,
};

export interface CareerStep {
  company: string;
  role: string;
  dates: string;
  figure?: string;
  figureLabel?: string;
  note: string;
}

export const career: CareerStep[] = [
  {
    company: "Race Digital",
    role: "Co-Founder and CEO",
    dates: "June 2025 to now",
    note: "I run the agency from our office in Ahmedabad. We handle SEO, Google Ads, social media and websites for business owners in the US, UK, Canada and Australia.",
  },
  {
    company: "DigitalRyze",
    role: "Co-Founder",
    dates: "January 2024 to June 2025",
    figure: "0 to 5",
    figureLabel: "people in six months",
    note: "I co-founded this digital marketing agency and looked after hiring, operations, finance and sales.",
  },
  {
    company: "Expand My Business",
    role: "Head of Supply",
    dates: "April 2022 to May 2023",
    figure: "2 to 12",
    figureLabel: "people in four months",
    note: "I built the process for finding and onboarding vendors. We brought on 350 of them in my final month.",
  },
  {
    company: "WhiteHat Jr",
    role: "Contact Center Operations Manager",
    dates: "June 2020 to March 2022",
    figure: "120 to 350",
    figureLabel: "agents",
    note: "I managed outsourced contact center partners across five locations. Trial class completion went from 35% to 40% in six months.",
  },
  {
    company: "Pristyn Care",
    role: "Category Manager",
    dates: "November 2019 to June 2020",
    figure: "0 to 80",
    figureLabel: "surgeries in four months",
    note: "I led two surgery categories from launch, with a team of eight.",
  },
  {
    company: "Lalamove",
    role: "Driver Operations Manager",
    dates: "November 2018 to October 2019",
    figure: "0 to 40",
    figureLabel: "people in two months",
    note: "I was part of the core team in Mumbai, in charge of driver sign-ups, training and retention. Daily sign-ups went from zero to 100 in four months.",
  },
  {
    company: "Awign",
    role: "Operations Manager, then Senior Operations Manager",
    dates: "September 2016 to September 2018",
    figure: "First",
    figureLabel: "employee",
    note: "I joined before anyone else and saw the company reach 32 people in about a year. I later ran the audit section, checking 350 to 400 OYO partner hotels a month.",
  },
];
