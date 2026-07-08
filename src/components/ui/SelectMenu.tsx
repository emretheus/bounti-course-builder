import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

export type SelectMenuOption<T extends string> = {
  label: string;
  value: T;
};

type SelectMenuProps<T extends string> = {
  className?: string;
  label: string;
  onChange: (value: T) => void;
  options: SelectMenuOption<T>[];
  value: T;
};

export function SelectMenu<T extends string>({
  className = "",
  label,
  onChange,
  options,
  value,
}: SelectMenuProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const labelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const selectedOption = options.find((option) => option.value === value) ?? options[0];

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className={`relative ${className}`} ref={rootRef}>
      <span
        className="mb-2 block text-xs font-black uppercase tracking-[0.12em] text-[#7b8493]"
        id={labelId}
      >
        {label}
      </span>
      <button
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-labelledby={labelId}
        className={`flex h-11 w-full items-center justify-between gap-3 border bg-white px-3 text-left text-sm font-black text-[#202634] shadow-sm outline-none transition sm:h-12 ${
          isOpen
            ? "border-[#2f8de8] ring-4 ring-[#2f8de8]/15"
            : "border-[#cfd8e5] hover:border-[#9fb0c5]"
        }`}
        onClick={() => setIsOpen((current) => !current)}
        type="button"
      >
        <span className="truncate">{selectedOption?.label}</span>
        <ChevronDown
          aria-hidden="true"
          className={`size-4 shrink-0 text-[#657083] transition ${
            isOpen ? "rotate-180 text-[#2f8de8]" : ""
          }`}
        />
      </button>

      {isOpen ? (
        <div
          aria-labelledby={labelId}
          className="absolute left-0 right-0 top-full z-50 mt-2 max-h-64 overflow-y-auto border border-[#cfd8e5] bg-white p-1 shadow-[0_18px_50px_rgba(15,23,42,0.18)]"
          role="listbox"
        >
          {options.map((option) => {
            const isSelected = option.value === value;

            return (
              <button
                aria-selected={isSelected}
                className={`flex min-h-11 w-full items-center justify-between gap-3 px-3 text-left text-sm font-black transition ${
                  isSelected
                    ? "bg-[#eaf4ff] text-[#171b25]"
                    : "text-[#4b5565] hover:bg-[#f5f7fa]"
                }`}
                key={option.value}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                role="option"
                type="button"
              >
                <span className="truncate">{option.label}</span>
                {isSelected ? (
                  <Check aria-hidden="true" className="size-4 shrink-0 text-[#2f8de8]" />
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
