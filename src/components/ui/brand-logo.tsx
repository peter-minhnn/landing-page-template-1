export function BrandLogo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <img
        src="/brand/genie-mark.svg"
        alt=""
        className="h-6 w-auto shrink-0 max-w-[80px] object-contain object-left"
        aria-hidden="true"
      />
      <span className="text-on-dark font-bold text-lg tracking-tight whitespace-nowrap">
        GENIE
      </span>
    </span>
  );
}
