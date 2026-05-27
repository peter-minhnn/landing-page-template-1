"use client";

import { TeamCard } from "@/components/ui/team-card";
import { MStripeDivider } from "@/components/layout/MStripeDivider";

const team = [
  {
    name: "Dr. Anna Voss",
    role: "CTO, Engineering",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
  },
  {
    name: "Markus Richter",
    role: "VP Cloud & DevOps",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
  },
  {
    name: "Chen Wei",
    role: "Head of AI/ML",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80",
  },
  {
    name: "Sofia Larsson",
    role: "Director of Delivery",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80",
  },
];

export function TeamBand() {
  return (
    <section className="bg-canvas pt-section pb-section px-6 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <MStripeDivider className="mb-xxl" />

        <h2 className="text-display-md lg:text-display-lg text-on-dark mb-4">Leadership</h2>
        <p className="text-body-md text-body mb-16 max-w-[600px]">
          Senior engineers who have shipped at scale. Every project has a
          principal architect embedded in the team.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {team.map((person) => (
            <TeamCard key={person.name} {...person} />
          ))}
        </div>
      </div>
    </section>
  );
}
