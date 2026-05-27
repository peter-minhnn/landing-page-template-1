"use client";

import Image from "next/image";
import { TextLink } from "./text-link";
import ServiceCardModel from "@/components/three/ServiceCardModel";

interface ServiceCardProps {
  name: string;
  spec: string;
  image: string;
  href?: string;
}

export function ServiceCard({
  name,
  spec,
  image,
  href = "#",
}: ServiceCardProps) {
  return (
    <article className="group bg-canvas">
      {/* 16:10 photo with 3D overlay */}
      <div className="relative aspect-16/10 overflow-hidden mb-6">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* 3D wireframe overlay — desktop only, steady rotation */}
        <div className="hidden lg:block absolute inset-0">
          <ServiceCardModel />
        </div>
      </div>

      {/* Model name */}
      <h3 className="text-display-md text-on-dark mb-2">{name}</h3>

      {/* Spec line */}
      <p className="text-body-sm text-body mb-4">{spec}</p>

      <TextLink href={href}>Explore</TextLink>
    </article>
  );
}
