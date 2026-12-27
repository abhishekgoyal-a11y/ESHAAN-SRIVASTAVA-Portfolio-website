"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Bot,
  Code2,
  SearchX,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

const phases = [
  {
    icon: SearchX,
    phase: "Triage",
    activity: "AI-supported defect triage",
    description:
      "Use AI-supported triage inside JIRA / Xray workflows to accelerate defect classification and routing — 30% faster resolution turnaround across the SAP SuccessFactors programme.",
  },
  {
    icon: Activity,
    phase: "RCA",
    activity: "Root-cause analysis workflow",
    description:
      "Structured root-cause analysis workflows feeding back into shift-left strategy — closing the loop between production defects and framework coverage.",
  },
  {
    icon: Code2,
    phase: "Generation",
    activity: "AI-assisted test case generation",
    description:
      "Explored AI-assisted test case generation to enable continuous testing and faster feedback loops — layered on top of the Tricentis Tosca enterprise framework.",
  },
  {
    icon: Sparkles,
    phase: "Dashboards",
    activity: "Power BI quality observability",
    description:
      "Built real-time quality observability dashboards for release readiness and risk tracking — cutting manual reporting by 40% and raising stakeholder visibility.",
  },
  {
    icon: Zap,
    phase: "Productivity",
    activity: "25% engineering lift",
    description:
      "Automation + AI-assisted workflows lifted engineering productivity by 25% across the North America SAP SuccessFactors QA organisation.",
  },
  {
    icon: Bot,
    phase: "Scale",
    activity: "Multi-country rollout",
    description:
      "Rolling the same AI-enhanced quality engineering strategy to North West Europe from scratch — aligned with the engineering ownership model.",
  },
];

export function AIQASection() {
  const reduced = usePrefersReducedMotion();

  return (
    <section id="ai-qa" className="section-padding" aria-label="AI-Assisted QA">
      <div className="container-wide">
        <SectionHeading
          eyebrow="AI & QA"
          title="AI-Assisted Quality Engineering"
          description="AI-supported triage, test case generation, and quality observability — in enterprise production across multi-country SAP SuccessFactors releases."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {phases.map((phase, i) => {
            const Icon = phase.icon;
            return (
              <motion.div
                key={phase.phase}
                initial={reduced ? undefined : { opacity: 0, y: 14 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={reduced ? undefined : { y: -3 }}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md hover:border-primary/30"
              >
                <span
                  aria-hidden
                  className="absolute right-3 top-1 select-none text-7xl font-black leading-none text-foreground/[0.04]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div
                  aria-hidden
                  className="absolute left-0 top-4 bottom-4 w-0.5 rounded-full bg-gradient-to-b from-primary/80 to-primary/20"
                />

                <div className="relative pl-3">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-primary/70">
                        {phase.phase}
                      </div>
                      <div className="text-sm font-semibold text-foreground">
                        {phase.activity}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {phase.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 8 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-6 flex flex-wrap items-center gap-4 rounded-xl border border-primary/20 bg-primary/5 px-6 py-4"
        >
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-primary">
            <Workflow className="h-3.5 w-3.5" />
            Stack
          </div>
          <div className="flex flex-wrap gap-2">
            {["AI-Supported Triage", "AI-Assisted Testing", "JIRA / Xray", "Power BI", "Tricentis Tosca"].map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 rounded-md border border-primary/20 bg-card px-2.5 py-1 text-xs font-medium text-foreground/85"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
