"use client";

import { SpecCell } from "@/components/ui/spec-cell";
import { AnimatedSection, AnimatedItem } from "@/components/ui/animated-section";

const specs = [
  { value: "14+", label: "Years in Business" },
  { value: "250+", label: "Engineers" },
  { value: "400+", label: "Projects Delivered" },
  { value: "18", label: "Countries" },
];

export function SpecBand() {
  return (
    <AnimatedSection className="bg-canvas pt-section pb-section px-6 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <AnimatedItem>
          <h2 className="text-display-md lg:text-display-lg text-on-dark mb-4">By the Numbers</h2>
        </AnimatedItem>
        <AnimatedItem>
          <p className="text-body-md text-body mb-16 max-w-[600px]">
            Engineering at scale. A track record built across industries and
            continents.
          </p>
        </AnimatedItem>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0.5 bg-hairline">
          {specs.map((spec) => (
            <AnimatedItem key={spec.label}>
              <SpecCell {...spec} />
            </AnimatedItem>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
