import Image from "next/image";

interface FeaturePhotoCardProps {
  category: string;
  title: string;
  excerpt: string;
  image: string;
}

export function FeaturePhotoCard({
  category,
  title,
  excerpt,
  image,
}: FeaturePhotoCardProps) {
  return (
    <article className="group bg-surface-card">
      {/* 16:9 photo */}
      <div className="relative aspect-16/9 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="p-6">
        <p className="text-label-uppercase text-m-blue-light mb-3">{category}</p>
        <h3 className="text-title-lg text-on-dark mb-3">{title}</h3>
        <p className="text-body-sm text-body line-clamp-2">{excerpt}</p>
      </div>
    </article>
  );
}
