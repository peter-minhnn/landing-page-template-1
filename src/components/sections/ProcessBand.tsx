"use client";

import { MStripeDivider } from "@/components/layout/MStripeDivider";

const steps = [
  {
    step: "01",
    title: "Discovery",
    body: "We audit your requirements, architecture, and constraints. Engineering-first scoping.",
  },
  {
    step: "02",
    title: "Design",
    body: "System architecture, data models, API contracts. Precision planning before a single line.",
  },
  {
    step: "03",
    title: "Build",
    body: "Two-week sprints. Code review on every commit. CI/CD from day one.",
  },
  {
    step: "04",
    title: "Ship",
    body: "Staged rollouts, canary deploys, zero-downtime migrations. We ship like we mean it.",
  },
  {
    step: "05",
    title: "Support",
    body: "24/7 on-call, SLAs, performance monitoring. We own what we build.",
  },
];

export function ProcessBand() {
  return (
    <section className="bg-canvas pt-section pb-section px-6 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <MStripeDivider className="mb-xxl" />

        <h2 className="text-display-md lg:text-display-lg text-on-dark mb-4">How We Work</h2>
        <p className="text-body-md text-body mb-16 max-w-[600px]">
          A battle-tested process refined across 400+ projects.
        </p>

        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="flex gap-6 overflow-x-auto pb-4 -mx-6 px-6 md:grid md:grid-cols-5 md:overflow-visible md:mx-0 md:px-0 snap-x">
          {steps.map((s) => (
            <div
              key={s.step}
              className="min-w-[260px] md:min-w-0 bg-surface-card p-8 snap-start"
            >
              <p className="text-display-md text-muted mb-4">{s.step}</p>
              <h3 className="text-title-lg text-on-dark mb-3">{s.title}</h3>
              <p className="text-body-sm text-body">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
