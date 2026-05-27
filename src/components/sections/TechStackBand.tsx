"use client";

import Image from "next/image";
import { useState } from "react";

const cdnBase = "https://cdn.svglogos.dev/logos";

interface Tech {
  name: string;
  slug: string | null;
}

const technologies: Tech[] = [
  { name: "React", slug: "react" },
  { name: "Next.js", slug: "nextjs" },
  { name: "Node.js", slug: "nodejs" },
  { name: "TypeScript", slug: "typescript" },
  { name: "Python", slug: "python" },
  { name: "Go", slug: "go" },
  { name: "Rust", slug: "rust" },
  { name: "AWS", slug: "aws" },
  { name: "Google Cloud", slug: "google-cloud" },
  { name: "Azure", slug: "azure" },
  { name: "Kubernetes", slug: "kubernetes" },
  { name: "Terraform", slug: "terraform" },
  { name: "Docker", slug: "docker" },
  { name: "PostgreSQL", slug: "postgresql" },
  { name: "MongoDB", slug: "mongodb" },
  { name: "Redis", slug: "redis" },
  { name: "Kafka", slug: "kafka" },
  { name: "GraphQL", slug: "graphql" },
  { name: "gRPC", slug: "grpc" },
  { name: "TensorFlow", slug: "tensorflow" },
  { name: "PyTorch", slug: "pytorch" },
  { name: "LLMs", slug: null },
  { name: "CI/CD", slug: null },
  { name: "GitOps", slug: null },
];

function TechCell({ tech }: { tech: Tech }) {
  const [imgError, setImgError] = useState(false);

  if (!tech.slug || imgError) {
    return (
      <div className="flex items-center justify-center p-6 border border-hairline bg-carbon-gray text-body-sm text-body-strong hover:text-on-dark hover:bg-surface-elevated transition-colors duration-200">
        {tech.name}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center p-4 border border-hairline bg-carbon-gray hover:bg-surface-elevated transition-colors duration-200">
      <Image
        src={`${cdnBase}/${tech.slug}.svg`}
        alt={tech.name}
        width={80}
        height={32}
        unoptimized
        className="h-8 w-auto max-w-20 object-contain invert opacity-80 hover:opacity-100 transition-opacity"
        onError={() => setImgError(true)}
      />
    </div>
  );
}

export function TechStackBand() {
  return (
    <section className="bg-canvas pt-section pb-section px-6 lg:px-12">
      <div className="mx-auto max-w-360">
        <h2 className="text-display-md lg:text-display-lg text-on-dark mb-4">Tech Stack</h2>
        <p className="text-body-md text-body mb-16 max-w-150">
          Modern, battle-tested technologies. Every tool in our chain is selected for performance
          and maintainability.
        </p>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
          {technologies.map((tech) => (
            <TechCell key={tech.name} tech={tech} />
          ))}
        </div>
      </div>
    </section>
  );
}
