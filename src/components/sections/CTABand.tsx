"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const CTA_IMAGE =
  "https://images.unsplash.com/photo-1550684376-efcbd6e3f031?w=1920&q=80";

export function CTABand() {
  return (
    <section className="relative w-full overflow-hidden bg-canvas">
      {/* Full-bleed photo */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.05 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <Image
            src={CTA_IMAGE}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            aria-hidden="true"
          />
        </motion.div>
        <div className="absolute inset-0 bg-canvas/60" />
      </div>

      {/* Centered content */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center py-24 px-6 lg:py-[120px]"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <h2 className="text-display-md lg:text-display-lg text-on-dark mb-8 max-w-[800px]">
          DRIVE YOUR NEXT BUILD
          <br />
          WITH GENIE.
        </h2>
        <Button variant="outline" size="lg">
          Start a Conversation
        </Button>
      </motion.div>
    </section>
  );
}
