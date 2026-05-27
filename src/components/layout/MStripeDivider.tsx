export function MStripeDivider({ className }: { className?: string }) {
  return (
    <div
      className={`flex h-1 w-full ${className ?? ""}`}
      role="separator"
      aria-hidden="true"
    >
      <div className="flex-1 bg-m-blue-light" />
      <div className="flex-1 bg-m-blue-dark" />
      <div className="flex-1 bg-m-red" />
    </div>
  );
}
