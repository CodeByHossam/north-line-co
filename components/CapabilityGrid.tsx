import { cx } from "@/lib/cx";
import {
  Shovel,
  Building2,
  LayoutGrid,
  ClipboardCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Capability = {
  title: string;
  description: string;
};

type CapabilityGridProps = {
  items: readonly Capability[];
};

export function CapabilityGrid({ items }: CapabilityGridProps) {
  return (
    <ol className="grid gap-4 border border-tectonic-line bg-tectonic-sand sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, index) => (
        <li
          key={item.title}
          className="flex min-h-[13.5rem] flex-col justify-between bg-tectonic-sand-deep p-8 shadow-card transition-shadow duration-base ease-crisp hover:shadow-card-hover"
        >
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-meta tabular-nums text-tectonic-muted">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span aria-hidden="true" className="h-px w-6 bg-tectonic-line" />
          </div>
          <div className="mt-8">
            <h3 className="text-item text-tectonic-ink">{item.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-tectonic-muted">
              {item.description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
