"use client";

import { FeaturePhotoCard } from "@/components/ui/feature-photo-card";
import { Button } from "@/components/ui/button";

const cases = [
  {
    category: "Fintech",
    title: "Real-Time Payment Platform",
    excerpt:
      "Designed and built a PCI-compliant payment processing system handling 2M+ transactions daily across 12 markets.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  },
  {
    category: "Logistics",
    title: "Fleet Orchestration Engine",
    excerpt:
      "Route optimization at scale — 50K+ vehicles, real-time telemetry, predictive ETA modeling with ML.",
    image:
      "https://images.unsplash.com/photo-1550684376-efcbd6e3f031?w=800&q=80",
  },
  {
    category: "Health Tech",
    title: "Clinical Data Platform",
    excerpt:
      "HIPAA-compliant data lake unifying EHR, imaging, and genomics data for a leading European hospital network.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
  },
];

export function CasesBand() {
  return (
    <section className="bg-canvas pt-section pb-section px-6 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <h2 className="text-display-md lg:text-display-lg text-on-dark mb-4">Case Studies</h2>
        <p className="text-body-md text-body mb-16 max-w-[600px]">
          Selected work. Deep engineering stories from architecture to
          deployment.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {cases.map((c) => (
            <FeaturePhotoCard key={c.title} {...c} />
          ))}
        </div>

        <div className="flex justify-center">
          <Button variant="outline">View All Cases</Button>
        </div>
      </div>
    </section>
  );
}
