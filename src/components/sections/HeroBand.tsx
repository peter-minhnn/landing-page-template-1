import Image from "next/image";
import { Button } from "@/components/ui/button";
import HeroScene from "@/components/three/HeroScene";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1920&q=80";

export function HeroBand() {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center overflow-hidden bg-canvas">
      {/* Full-bleed photograph */}
      <div className="absolute inset-0">
        <div className="absolute inset-0">
          <Image
            src={HERO_IMAGE}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            priority
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Light global scrim for text readability without hiding the photo */}
      <div className="absolute inset-0 bg-canvas/25" />

      {/* 3D scene — constrained to the right so content stays readable */}
      <div className="pointer-events-none absolute inset-y-0 right-0 z-1 hidden w-[48%] opacity-75 md:block">
        <HeroScene />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 lg:px-12 py-xxl">
        <div className="max-w-[700px] [text-shadow:0_2px_18px_rgba(0,0,0,0.85)]">
          <h1 className="text-display-md md:text-display-lg lg:text-display-xl text-on-dark mb-4">
            ENGINEERED SOFTWARE.
            <br />
            DELIVERED.
          </h1>
          <p className="text-body-md text-body-strong mb-10 font-light max-w-[520px]">
            Custom software engineering, cloud infrastructure, and AI/ML
            solutions built with precision engineering. From architecture to
            deployment, we deliver at speed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="primary" size="lg">
              Start Your Build
            </Button>
            <Button variant="outline" size="lg">
              Explore Services
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
