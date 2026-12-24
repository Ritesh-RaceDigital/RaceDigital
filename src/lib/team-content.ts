import ritesh from "@/assets/team-ritesh.webp";
import riteshSm from "@/assets/team-ritesh-sm.webp";
import kishan from "@/assets/team-kishan.webp";
import kishanSm from "@/assets/team-kishan-sm.webp";
import salina from "@/assets/team-salina.webp";
import salinaSm from "@/assets/team-salina-sm.webp";
import nafe from "@/assets/team-nafe.webp";
import nafeSm from "@/assets/team-nafe-sm.webp";
import momin from "@/assets/team-momin.webp";
import mominSm from "@/assets/team-momin-sm.webp";
import tanzil from "@/assets/team-tanzil.webp";
import tanzilSm from "@/assets/team-tanzil-sm.webp";
import khushi from "@/assets/team-khushi.webp";
import khushiSm from "@/assets/team-khushi-sm.webp";
import chetan from "@/assets/team-chetan.webp";
import chetanSm from "@/assets/team-chetan-sm.webp";
import zaki from "@/assets/team-zaki.webp";
import zakiSm from "@/assets/team-zaki-sm.webp";

export interface TeamMember {
  name: string;
  role: string;
  focus: string;
  note: string;
  initials: string;
  photo: string;
  photoSm: string;
}

export const leadership: TeamMember[] = [
  {
    name: "Ritesh Priyankar",
    role: "Founder & Growth Lead",
    focus: "Strategy, paid media",
    note: "Started Race Digital after a decade of running acquisition for retail brands. Still writes the first draft of every growth plan.",
    initials: "RP",
    photo: ritesh,
    photoSm: riteshSm,
  },
];

export const team: TeamMember[] = [
  {
    name: "Kishan Parmar",
    role: "SEO Specialist",
    focus: "SEO, technical audits",
    note: "Owns search across every account — technical audits, on-page fixes and the tracking that shows what actually moved.",
    initials: "KP",
    photo: kishan,
    photoSm: kishanSm,
  },
  {
    name: "Salina Siddiqui",
    role: "UI/UX Designer",
    focus: "UI/UX, web design",
    note: "Turns briefs into interfaces people can use without thinking — layouts, flows and the details that make a page easy to act on.",
    initials: "SS",
    photo: salina,
    photoSm: salinaSm,
  },
  {
    name: "Nafe Kapadiya",
    role: "SEO Executive",
    focus: "SEO, on-page",
    note: "Handles the day-to-day of search — on-page updates, keyword tracking and the fixes that come out of every audit.",
    initials: "NK",
    photo: nafe,
    photoSm: nafeSm,
  },
  {
    name: "Momin Gulamhussain",
    role: "Video Editor",
    focus: "Reels, ad creative",
    note: "Cuts footage into the kind of reels people actually watch to the end, then trims it further.",
    initials: "MG",
    photo: momin,
    photoSm: mominSm,
  },
  {
    name: "Tanzil Valani",
    role: "Content Creator",
    focus: "Content creation",
    note: "Plans the content calendar and writes every draft, from the first idea to what actually gets posted.",
    initials: "TV",
    photo: tanzil,
    photoSm: tanzilSm,
  },
  {
    name: "Khushi Mewada",
    role: "UI/UX Designer",
    focus: "UI/UX, web design",
    note: "Designs interfaces that are clear and easy to use — layouts, user flows and the details that help visitors take the next step.",
    initials: "KM",
    photo: khushi,
    photoSm: khushiSm,
  },
  {
    name: "Chetan Kumar",
    role: "Website Developer & WordPress Expert",
    focus: "Web development, WordPress",
    note: "Builds and maintains the sites — from a WordPress rebuild to the small fixes that keep a site running fast.",
    initials: "CK",
    photo: chetan,
    photoSm: chetanSm,
  },
  {
    name: "Zaki Pathan",
    role: "Business Development Executive",
    focus: "Business development, client relations",
    note: "Usually the first person you'll talk to — he works out what you need and brings in the right people from the team.",
    initials: "ZP",
    photo: zaki,
    photoSm: zakiSm,
  },
];

export const teamValues = [
  {
    title: "We say the unpopular thing",
    body: "If a channel won't work for your margins, you'll hear it in the first call — not in month four.",
  },
  {
    title: "Small pods, senior hands",
    body: "The people in your kickoff are the people doing the work. No handover to a junior after signing.",
  },
  {
    title: "Numbers before opinions",
    body: "Every recommendation ships with the data behind it, and we retire the ideas that stop earning.",
  },
];
