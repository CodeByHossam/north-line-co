type ServiceItem = {
  title: string;
  description: string;
};

type NumberedServiceListProps = {
  items: readonly ServiceItem[];
  onTint?: boolean;
};

export function NumberedServiceList({
  items,
  onTint = false,
}: NumberedServiceListProps) {
  return (
    <ol className="border-t border-tectonic-line">
      {items.map((item, index) => (
        <li
          key={item.title}
          className="grid gap-4 border-b border-tectonic-line py-7 md:grid-cols-[72px_1fr_1.4fr] md:items-baseline md:gap-8 md:py-8"
        >
          <span className="inline-flex h-8 w-10 items-center justify-center border border-tectonic-line bg-tectonic-sand-deep font-mono text-meta tabular-nums text-tectonic-ink">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="text-item text-tectonic-ink">{item.title}</h3>
          <p className="leading-relaxed text-tectonic-muted">{item.description}</p>
        </li>
      ))}
    </ol>
  );
}
