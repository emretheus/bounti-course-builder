import { CheckCircle2, Loader2, RadioTower } from "lucide-react";

type StatusLogProps = {
  error?: string;
  isLoading: boolean;
  topic: string;
};

export function StatusLog({ error, isLoading, topic }: StatusLogProps) {
  const safeTopic = topic.trim() || "Teach me how to make a salad";
  const lines = isLoading
    ? [
        `Generating "${safeTopic}"`,
        "Structuring a practical course outline...",
        "Creating short learner-friendly steps...",
        "Adding knowledge checks...",
      ]
    : [
        `Ready for "${safeTopic}"`,
        error ? "Fallback course loaded for review." : "Ready to generate.",
      ];

  return (
    <section
      aria-live="polite"
      className="border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-700 shadow-sm"
    >
      <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-3 text-slate-600">
        <span className="flex items-center gap-2">
          <span className="grid size-8 place-items-center bg-slate-100 text-slate-800">
            <RadioTower aria-hidden="true" className="size-4" />
          </span>
          <span className="font-bold text-slate-950">Generation status</span>
        </span>
        {isLoading ? (
          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
        ) : (
          <CheckCircle2 aria-hidden="true" className="size-4 text-emerald-500" />
        )}
      </div>
      <div className="space-y-1">
        {lines.map((line, index) => (
          <p
            className={
              index === 0
                ? "font-semibold text-slate-900"
                : line.includes("Ready") || line.includes("Fallback")
                  ? "text-emerald-700"
                  : "text-slate-500"
            }
            key={`${line}-${index}`}
          >
            {line}
          </p>
        ))}
        {error ? <p className="pt-2 text-amber-700">{error}</p> : null}
      </div>
    </section>
  );
}
