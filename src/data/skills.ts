export type SkillCategory = {
  id: string;
  title: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    skills: ["Java", "TypeScript", "SQL", "Python (working knowledge)"],
  },
  {
    id: "automation",
    title: "Test Automation Frameworks",
    skills: [
      "Playwright",
      "Selenium WebDriver",
      "Tricentis Tosca",
      "pytest (Python)",
      "Maven",
      "Test Architecture",
    ],
  },
  {
    id: "api-backend",
    title: "API & Backend Testing",
    skills: [
      "REST API Testing",
      "Postman",
      "Integration Test Strategy",
      "Regression Automation",
    ],
  },
  {
    id: "microservices",
    title: "Microservices & Distributed Systems",
    skills: [
      "Microservices Testing",
      "Integration Testing",
      "Enterprise SaaS (SAP SuccessFactors)",
    ],
  },
  {
    id: "database",
    title: "Database & Data Validation",
    skills: ["SQL"],
  },
  {
    id: "cicd",
    title: "CI/CD & DevOps",
    skills: [
      "Jenkins",
      "Git",
      "Continuous Integration",
      "Continuous Testing",
      "Quality Gates",
      "Build Pipelines",
    ],
  },
  {
    id: "observability",
    title: "Observability & Troubleshooting",
    skills: [
      "Quality Dashboards",
      "Power BI",
      "JIRA (JQL)",
      "Root Cause Analysis",
      "Defect Triage",
    ],
  },
  {
    id: "methodologies",
    title: "Methodologies & Tools",
    skills: [
      "Risk-Based Testing",
      "Shift-Left Testing",
      "Agile Scrum",
      "SAFe",
      "STLC / SDLC",
      "Xray",
      "AI-Assisted Testing",
    ],
  },
];
