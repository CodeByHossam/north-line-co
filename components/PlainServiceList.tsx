type ServiceItem = {
  title: string;
  description: string;
};

type PlainServiceListProps = {
  items: readonly ServiceItem[];
};

export function PlainServiceList({ items }: PlainServiceListProps) {
  return (
    <ul className="border-t border-tectonic-line">
      {items.map((item) => (
        <li
          key={item.title}
          className="grid gap-3 border-b border-tectonic-line py-6 md:grid-cols-[1fr_1.4fr] md:items-baseline md:gap-8"
        >
          <h3 className="text-item text-tectonic-ink">{item.title}</h3>
          <p className="leading-relaxed text-tectonic-muted">{item.description}</p>
        </li>
      ))}
    </ul>
  );
}
