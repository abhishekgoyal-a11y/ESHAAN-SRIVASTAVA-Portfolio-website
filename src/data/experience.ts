export type StackGroup = { label: string; items: string[] };

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location?: string;
  summary: string;
  achievements: string[];
  stackGroups: StackGroup[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Senior SDET · Test Automation Lead",
    company: "Volkswagen Group Digital Solutions",
    period: "Jan 2024 – Present",
    location: "India",
    summary:
      "Quality engineering ownership for multi-country SAP SuccessFactors releases across North America and North West Europe — CI/CD quality gates, shift-left testing, observability dashboards, and AI-supported defect triage.",
    achievements: [
      "Defined and enforced CI/CD quality gates across FAT, UT, SIT, UAT, smoke, and production validation — reducing production defect escapes by 32%.",
      "Own the quality engineering strategy for North America and am implementing it from scratch for North West Europe — aligning test architecture with engineering ownership models.",
      "Embedded shift-left testing (early validation, integration testing) with product, engineering, and DevOps teams — improving testability and release predictability by 28%.",
      "Built real-time quality observability dashboards for release readiness and risk tracking — cutting manual reporting effort by 40%.",
      "Designed defect triage and root-cause analysis workflows in JIRA / Xray, using AI-supported triage to improve defect resolution turnaround by 30%.",
      "Accelerated automation and optimized test processes — lifting engineering productivity by 25%.",
      "Represented the hub at Volkswagen HQ (Wolfsburg) PI Planning — showcasing Tosca capabilities and influencing enterprise automation strategy.",
    ],
    stackGroups: [
      { label: "Automation", items: ["Tosca", "Playwright", "Selenium"] },
      { label: "API", items: ["Postman", "REST API Testing"] },
      { label: "CI/CD", items: ["Jenkins", "Quality Gates", "Shift-Left"] },
      { label: "Observability", items: ["Power BI Dashboards", "JIRA JQL", "Xray"] },
      { label: "AI in QA", items: ["AI-Supported Triage", "AI-Assisted Testing"] },
      { label: "Platform", items: ["SAP SuccessFactors"] },
    ],
  },
  {
    role: "SDET · Test Automation Lead",
    company: "Volkswagen Group Digital Solutions",
    period: "Jun 2022 – Dec 2023",
    location: "India",
    summary:
      "Scalable Tricentis Tosca automation frameworks across UI, API, and integration layers — validated microservices and distributed system interactions and reduced regression cycle time by 35%.",
    achievements: [
      "Designed and implemented scalable test automation frameworks in Tricentis Tosca across enterprise applications — covering UI, API, and integration testing.",
      "Improved regression cycle efficiency by 35% through automation and parallel execution strategies.",
      "Led test strategy across API, UI, and integration layers — validated microservices and distributed system interactions with functional and development teams.",
      "Reduced production defect leakage through stronger coverage, test design, risk-based prioritization, and defect prevention.",
      "Explored AI-assisted test case generation to enable continuous testing and faster feedback loops; mentored QA engineers on SDET practices and automation design.",
    ],
    stackGroups: [
      { label: "Framework", items: ["Tricentis Tosca", "Test Architecture"] },
      { label: "Coverage", items: ["UI", "API", "Integration", "Microservices"] },
      { label: "Strategy", items: ["Risk-Based", "Parallel Execution"] },
      { label: "AI", items: ["AI-Assisted Test Case Generation"] },
      { label: "Leadership", items: ["Mentorship", "Test Strategy"] },
    ],
  },
  {
    role: "Associate QA Engineer",
    company: "Volkswagen Group Digital Solutions",
    period: "Dec 2021 – May 2022",
    location: "India",
    summary:
      "Applied STLC / SDLC and black / white / grey-box techniques — designed JIRA / Xray defect lifecycle workflows that improved triage efficiency and visibility.",
    achievements: [
      "Applied STLC / SDLC and black / white / grey-box techniques; designed JIRA / Xray defect lifecycle workflows that improved triage efficiency and visibility.",
    ],
    stackGroups: [
      { label: "Methodology", items: ["STLC / SDLC", "Black / White / Grey-Box"] },
      { label: "Tools", items: ["JIRA", "Xray"] },
    ],
  },
];
