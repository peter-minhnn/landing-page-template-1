"use client";

import { ServiceCard } from "@/components/ui/service-card";
import { MStripeDivider } from "@/components/layout/MStripeDivider";
import { AnimatedSection, AnimatedItem } from "@/components/ui/animated-section";

const services = [
  {
    name: "Custom Software",
    spec: "Full-stack engineering, architecture & consulting.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
  },
  {
    name: "Cloud & DevOps",
    spec: "AWS, GCP, Azure. Infrastructure as code, CI/CD pipelines.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
  },
  {
    name: "AI & Machine Learning",
    spec: "LLMs, computer vision, predictive models, MLOps.",
    image:
      "https://images.unsplash.com/photo-1550684376-efcbd6e3f031?w=800&q=80",
  },
  {
    name: "Data Engineering",
    spec: "Pipelines, lakes, warehouses. Real-time and batch.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  },
  {
    name: "Mobile",
    spec: "React Native, Flutter, Swift. Cross-platform expertise.",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
  },
  {
    name: "QA & Testing",
    spec: "Automated testing, performance, security auditing.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80",
  },
  {
    name: "Dedicated Teams",
    spec: "Embedded engineers working as your extended team.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80",
  },
];

export function ServicesGrid() {
  return (
    <AnimatedSection className="bg-canvas pt-section pb-section px-6 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <MStripeDivider className="mb-xxl" />

        <AnimatedItem>
          <h2 className="text-display-md lg:text-display-lg text-on-dark mb-4">Our Services</h2>
        </AnimatedItem>
        <AnimatedItem>
          <p className="text-body-md text-body mb-16 max-w-[600px]">
            End-to-end engineering capabilities. Each practice led by senior
            architects with 10+ years in the field.
          </p>
        </AnimatedItem>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
          {services.map((svc) => (
            <AnimatedItem key={svc.name}>
              <ServiceCard {...svc} />
            </AnimatedItem>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
