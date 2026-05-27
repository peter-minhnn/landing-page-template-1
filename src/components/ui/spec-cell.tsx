interface SpecCellProps {
  value: string;
  label: string;
}

export function SpecCell({ value, label }: SpecCellProps) {
  return (
    <div className="bg-surface-soft px-6 py-8 lg:px-8 lg:py-10">
      <p className="text-display-sm text-on-dark mb-2">{value}</p>
      <p className="text-label-uppercase text-muted">{label}</p>
    </div>
  );
}
