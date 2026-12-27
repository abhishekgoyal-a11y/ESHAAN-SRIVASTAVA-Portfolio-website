export type Project = {
  id: string;
  name: string;
  description: string;
  approach: string[];
  impact?: string;
  tech: string[];
};

export const projects: Project[] = [
  {
    id: "vw-sap-successfactors-quality-gates",
    name: "SAP SuccessFactors — CI/CD Quality Gates (NA + NWE)",
    description:
      "Quality engineering ownership for multi-country Volkswagen SAP SuccessFactors releases — CI/CD quality gates across FAT, UT, SIT, UAT, smoke, and production validation for North America, with the same strategy being implemented for North West Europe.",
    approach: [
      "CI/CD quality gates across FAT, UT, SIT, UAT, smoke, and production validation",
      "Quality engineering strategy for North America, built from scratch for North West Europe",
      "Test architecture aligned with engineering ownership models",
      "Shift-left testing embedded with product, engineering, and DevOps teams",
    ],
    impact:
      "32% reduction in production defect escapes · 28% improvement in release predictability.",
    tech: ["Tricentis Tosca", "Jenkins", "Shift-Left", "SAP SuccessFactors"],
  },
  {
    id: "quality-observability-dashboards",
    name: "Quality Observability Dashboards",
    description:
      "Real-time quality observability dashboards for release readiness and risk tracking — Power BI + JIRA JQL — cutting manual reporting effort and enabling data-driven release decisions.",
    approach: [
      "Real-time dashboards for release readiness and risk tracking",
      "Power BI visualizations wired to JIRA / Xray data",
      "Signal-to-noise optimization for stakeholders",
    ],
    impact:
      "40% cut in manual reporting effort across the QA organization.",
    tech: ["Power BI", "JIRA JQL", "Xray", "Observability"],
  },
  {
    id: "ai-supported-defect-triage",
    name: "AI-Supported Defect Triage & RCA",
    description:
      "Defect triage and root-cause analysis workflows in JIRA / Xray using AI-supported triage — speeding up resolution turnaround across the SAP SuccessFactors programme.",
    approach: [
      "AI-supported triage reducing manual classification effort",
      "Structured root-cause analysis workflow in JIRA / Xray",
      "Feedback loop into shift-left test strategy",
    ],
    impact:
      "30% faster defect resolution turnaround.",
    tech: ["JIRA", "Xray", "AI-Assisted Testing", "Root Cause Analysis"],
  },
  {
    id: "tosca-automation-framework",
    name: "Tricentis Tosca — Enterprise Automation Framework",
    description:
      "Scalable test automation framework in Tricentis Tosca covering UI, API, and integration layers across Volkswagen enterprise applications — validated microservices and distributed system interactions.",
    approach: [
      "Modular test architecture across UI, API, integration",
      "Parallel execution strategies for regression",
      "Microservices and distributed system validation",
      "Risk-based prioritization and defect prevention",
    ],
    impact:
      "35% regression cycle efficiency improvement · 25% engineering productivity lift.",
    tech: ["Tricentis Tosca", "Playwright", "Selenium", "Postman", "Microservices"],
  },
  {
    id: "wolfsburg-pi-planning",
    name: "Volkswagen HQ Wolfsburg — PI Planning Representation",
    description:
      "Represented the hub at Volkswagen HQ (Wolfsburg) PI Planning — showcased Tosca capabilities and influenced enterprise automation strategy across the group.",
    approach: [
      "Hub representation at Volkswagen HQ Wolfsburg PI Planning",
      "Tosca capability showcases for enterprise stakeholders",
      "Enterprise automation strategy influence",
    ],
    impact:
      "Influenced the group-wide automation roadmap and Tosca adoption pattern.",
    tech: ["Tricentis Tosca", "SAFe PI Planning", "Enterprise Strategy"],
  },
];
