type ProcessStep = {
  title: string;
  description: string;
};

type ProcessListProps = {
  items: readonly ProcessStep[];
  variant?: "cards" | "inline";
};

export function ProcessList({
  items,
  variant = "cards",
}: ProcessListProps) {
  if (variant === "inline") {
    return (
      <ol className="grid gap-4 border-t border-tectonic-highest pt-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => (
          <li
            key={item.title}
            className="relative border border-tectonic-highest bg-tectonic-container p-6"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-tectonic-signal"
            />
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-sm font-semibold text-tectonic-signal">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-mono text-meta text-tectonic-secondary">
                Stage {index + 1}
              </span>
            </div>
            <h3 className="mt-4 text-item font-semibold text-tectonic-on">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-tectonic-secondary">
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ol className="grid gap-4 border border-tectonic-highest bg-tectonic-low sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, index) => (
        <li
          key={item.title}
          className="flex flex-col border border-tectonic-highest bg-tectonic-container p-6"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-sm font-semibold text-tectonic-signal">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="font-mono text-meta text-tectonic-secondary">
              Stage {index + 1}
            </span>
          </div>
          <h3 className="mt-4 text-item font-semibold text-tectonic-on">
            {item.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-tectonic-secondary">
            {item.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
