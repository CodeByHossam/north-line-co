import { frequentlyAskedQuestions } from "@/lib/content";

export function FaqList() {
  return (
    <div className="divide-y divide-tectonic-highest border border-tectonic-highest bg-tectonic-low text-tectonic-on shadow-card-dark">
      {frequentlyAskedQuestions.map((item, index) => (
        <details
          key={item.question}
          className="group transition-colors duration-base ease-crisp open:bg-tectonic-container"
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 p-6 text-left font-body text-lg font-semibold tracking-[-0.01em] text-tectonic-on marker:content-none [&::-webkit-details-marker]:hidden">
            <span className="flex items-baseline gap-4">
              <span className="shrink-0 font-mono text-meta font-normal tabular-nums text-tectonic-secondary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{item.question}</span>
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="mt-1.5 h-4 w-4 shrink-0 text-tectonic-secondary transition-transform duration-base ease-crisp group-open:rotate-180"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 6l4 4 4-4" />
            </svg>
          </summary>
          <p className="max-w-[68ch] px-6 pb-6 pl-14 leading-relaxed text-tectonic-secondary">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
