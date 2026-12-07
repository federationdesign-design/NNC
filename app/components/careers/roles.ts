// Careers content. Copy marked "brief" is from the client's Careers page brief;
// duties, essentials and how-to-apply are drafts awaiting client approval.

export const CAREERS_FLAGS = {
  // Brief: publish only once the Living Wage Foundation confirms sleep-in pay meets accreditation terms
  showLivingWageBadge: false,
  // Brief: activate the email link once the mailbox is live
  recruitmentEmailLive: false,
  // Swap to the real portrait once supplied (e.g. "/team/hannah-careers.jpg")
  hannahPhoto: null as string | null,
};

export const RECRUITMENT_EMAIL = "recruitment@nurturingnests.co.uk";

export const ROLE_TERMS = "Permanent · 40 hours a week · Sellindge, Kent";

export interface Role {
  slug: string;
  title: string;
  summary: string;
  pay: string[];
  duties: string[];
  essentials: string[];
}

export const ROLES: Role[] = [
  {
    slug: "senior-residential-support-worker",
    title: "Senior Residential Support Worker",
    summary: "Lead shifts, support colleagues and work directly with children.",
    pay: ["£16 an hour.", "The rota includes paid sleep-ins."],
    duties: [
      "Lead shifts, making sure each child's routines, plans and appointments are followed.",
      "Work directly with children, building dependable relationships and supporting them through difficult moments.",
      "Support, guide and check in with colleagues on shift.",
      "Keep accurate records and handovers, and report concerns in line with safeguarding procedures.",
      "Work with social workers, schools, families and other professionals as part of each child's care.",
    ],
    essentials: [
      "Experience of working in residential childcare.",
      "Level 3 Diploma in Residential Childcare, or equivalent.",
      "Confidence to lead a shift and make sound decisions.",
      "Able to work a rota that includes weekends and paid sleep-ins.",
      "An enhanced DBS check, which we arrange and pay for.",
    ],
  },
  {
    slug: "residential-support-worker",
    title: "Residential Support Worker",
    summary: "Support children with everyday routines, school and independence.",
    pay: [
      "£13.50 an hour, or £14.25 with a Level 3 qualification or above.",
      "The rota includes paid sleep-ins.",
    ],
    duties: [
      "Support children with everyday routines, from mornings and mealtimes to bedtime.",
      "Help children get to school and keep up with their learning.",
      "Support children to build independence skills.",
      "Act as a key worker, getting to know a child's needs, wishes and plans.",
      "Keep accurate records and report concerns in line with safeguarding procedures.",
    ],
    essentials: [
      "Care, patience and a willingness to learn.",
      "Experience with children or young people is helpful, but not essential.",
      "A Level 3 Diploma in Residential Childcare, or willingness to work towards one.",
      "Able to work a rota that includes weekends and paid sleep-ins.",
      "An enhanced DBS check, which we arrange and pay for.",
    ],
  },
  {
    slug: "waking-night-residential-support-worker",
    title: "Waking Night Residential Support Worker",
    summary: "Support children overnight and hand over to the day team.",
    pay: ["£13.50 to £16 an hour.", "8.45pm to 8.15am, usually 3 or 4 nights a week."],
    duties: [
      "Support children overnight, staying awake and alert throughout the shift.",
      "Respond calmly if a child wakes, is unsettled or needs help.",
      "Carry out overnight checks and keep the home safe and secure.",
      "Keep accurate records of the night and report any concerns.",
      "Hand over to the day team each morning.",
    ],
    essentials: [
      "Comfortable working nights, usually 3 or 4 nights a week.",
      "Care, patience and good judgement.",
      "A Level 3 Diploma in Residential Childcare, or willingness to work towards one.",
      "An enhanced DBS check, which we arrange and pay for.",
    ],
  },
];
