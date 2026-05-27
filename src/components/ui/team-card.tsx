import Image from "next/image";

interface TeamCardProps {
  name: string;
  role: string;
  image: string;
}

export function TeamCard({ name, role, image }: TeamCardProps) {
  return (
    <article className="group relative overflow-hidden">
      {/* 4:5 portrait */}
      <div className="relative aspect-4/5 overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      {/* Name overlay bottom-left */}
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
        <p className="text-title-sm text-on-dark font-bold">{name}</p>
        <p className="text-body-sm text-body">{role}</p>
      </div>
    </article>
  );
}
