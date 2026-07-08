export type SegmentedOption<T extends string> = {
  label: string;
  value: T;
};

type SegmentedControlProps<T extends string> = {
  label: string;
  onChange: (value: T) => void;
  options: SegmentedOption<T>[];
  value: T;
};

export function SegmentedControl<T extends string>({
  label,
  onChange,
  options,
  value,
}: SegmentedControlProps<T>) {
  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-semibold text-slate-950">{label}</legend>
      <div className="grid grid-cols-3 overflow-hidden border border-slate-300 bg-slate-50 p-1">
        {options.map((option) => {
          const isActive = option.value === value;

          return (
            <button
              aria-pressed={isActive}
              className={`min-h-10 px-3 text-sm font-bold transition ${
                isActive
                  ? "bg-slate-950 text-white shadow-sm"
                  : "bg-transparent text-slate-600 hover:bg-white"
              }`}
              key={option.value}
              onClick={() => onChange(option.value)}
              type="button"
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
