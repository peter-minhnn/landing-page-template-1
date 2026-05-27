"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80";

export function AboutBand() {
  return (
    <section className="bg-canvas">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Full-bleed photo — left column */}
        <div className="relative min-h-[400px] lg:min-h-[600px]">
          <Image
            src={ABOUT_IMAGE}
            alt="Genie team at work"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            loading="eager"
            fetchPriority="high"
          />
        </div>

        {/* Text — right column */}
        <div className="flex items-center px-6 lg:px-20 py-xxl lg:py-section">
          <div>
            <h2 className="text-display-md lg:text-display-lg text-on-dark mb-6">
              MORE GENIE.
            </h2>
            <p className="text-body-md text-body-strong mb-6 max-w-[520px]">
              We are a team of 250+ engineers, architects, and delivery
              managers. Our work spans fintech, logistics, health tech, and
              enterprise SaaS — each project built with the same precision
              engineering that defines German software craftsmanship.
            </p>
            <p className="text-body-md text-body mb-8 max-w-[520px]">
              Founded in 2011, we have delivered over 400 projects across 18
              countries. Our retention rate is 97%. Our clients stay because we
              ship what we promise.
            </p>
            <Button variant="primary">About the Company</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
