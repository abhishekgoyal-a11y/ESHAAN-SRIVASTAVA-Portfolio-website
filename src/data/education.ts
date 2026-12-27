export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  detail?: string;
};

export type Certification = {
  title: string;
  issuer: string;
  date?: string;
};

export type Achievement = {
  title: string;
  detail?: string;
};

export const education: EducationItem[] = [
  {
    degree: "Bachelor of Engineering",
    institution: "Chandigarh University",
    period: "2018 – 2022",
  },
];

export const certifications: Certification[] = [
  {
    title: "ISTQB Certified Tester — Foundation Level (CTFL)",
    issuer: "ISTQB",
  },
  {
    title: "Tricentis Tosca — AS1 · AS2 · TDS1 · TDS2 · AE1",
    issuer: "Tricentis",
  },
  {
    title: "Tricentis Tosca — Automating SAP Testing",
    issuer: "Tricentis",
  },
  {
    title: "Selenium WebDriver Certification",
    issuer: "Certification",
  },
  {
    title: "Core Java Programming",
    issuer: "Certification",
  },
  {
    title: "SQL Programming",
    issuer: "Certification",
  },
];

export const achievements: Achievement[] = [
  {
    title: "32% Production Defect Escape Reduction",
    detail:
      "Via CI/CD quality gates across FAT / UT / SIT / UAT / smoke / production validation.",
  },
  {
    title: "35% Regression Efficiency Improvement",
    detail:
      "Through Tricentis Tosca automation and parallel execution strategies.",
  },
  {
    title: "28% Release Predictability Improvement",
    detail:
      "Through shift-left testing embedded with product, engineering, and DevOps.",
  },
  {
    title: "40% Manual Reporting Effort Cut",
    detail:
      "Via Power BI + JIRA JQL observability dashboards for release readiness and risk tracking.",
  },
  {
    title: "30% Faster Defect Resolution",
    detail:
      "Through AI-supported triage and structured RCA workflows in JIRA / Xray.",
  },
  {
    title: "Volkswagen HQ Wolfsburg PI Planning Representation",
    detail:
      "Represented the hub, showcased Tosca capabilities, and influenced enterprise automation strategy.",
  },
];
