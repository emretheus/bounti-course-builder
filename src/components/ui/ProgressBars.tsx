type ProgressBarsProps = {
  currentIndex: number;
  tone?: "dark" | "light";
  total: number;
};

export function ProgressBars({ currentIndex, tone = "dark", total }: ProgressBarsProps) {
  const trackClass = tone === "light" ? "bg-white/35" : "bg-slate-300";
  const fillClass = tone === "light" ? "bg-white" : "bg-slate-950";

  return (
    <div className="flex gap-1" aria-hidden="true">
      {Array.from({ length: total }).map((_, index) => (
        <div className={`h-1 flex-1 overflow-hidden ${trackClass}`} key={index}>
          <div
            className={`h-full transition-[width,background-color] duration-300 ease-out ${
              index <= currentIndex ? fillClass : "bg-transparent"
            }`}
            style={{ width: index <= currentIndex ? "100%" : "0%" }}
          />
        </div>
      ))}
    </div>
  );
}
