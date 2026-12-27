"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExperienceTimeline } from "@/components/ui/ExperienceTimeline";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      className="section-padding"
      aria-label="Experience"
    >
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Experience"
          title="Where I&rsquo;ve been building quality."
          description="5 years at Volkswagen Group Digital Solutions — from Associate QA Engineer through Senior SDET and Test Automation Lead for multi-country SAP SuccessFactors releases."
        />
        <ExperienceTimeline items={experience} />
      </div>
    </section>
  );
}
