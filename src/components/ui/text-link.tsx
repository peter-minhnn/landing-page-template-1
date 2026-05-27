import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function TextLink({
  href,
  children,
}: {
  href: string;
  children: string;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 text-label-uppercase text-on-dark group/link"
    >
      {children}
      <ChevronRight className="size-4 transition-transform duration-200 group-hover/link:translate-x-0.5" />
    </Link>
  );
}
