type FactItem = {
  term: string;
  description: string;
};

type FactListProps = {
  items: readonly FactItem[];
};

export function FactList({ items }: FactListProps) {
  return (
    <dl className="grid gap-4 border border-tectonic-line bg-tectonic-sand md:grid-cols-2">
      {items.map((item) => (
        <div key={item.term} className="bg-tectonic-sand-deep p-7 shadow-card md:p-8">
          <dt className="font-body text-lg font-semibold tracking-[-0.01em] text-tectonic-ink">
            {item.term}
          </dt>
          <dd className="mt-2 text-base leading-relaxed text-tectonic-muted">
            {item.description}
          </dd>
        </div>
      ))}
    </dl>
  );
}
