import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";

type FieldShellProps = {
  children: ReactNode;
  hint?: string;
  id: string;
  label: string;
};

function FieldShell({ children, hint, id, label }: FieldShellProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-slate-950" htmlFor={id}>
        {label}
      </label>
      {children}
      {hint ? (
        <p className="text-xs leading-5 text-slate-500" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
    </div>
  );
}

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  hint?: string;
  label: string;
};

export function InputField({ hint, id, label, ...props }: InputFieldProps) {
  return (
    <FieldShell hint={hint} id={id ?? ""} label={label}>
      <input
        aria-describedby={hint ? `${id}-hint` : undefined}
        className="min-h-12 w-full border border-slate-300 bg-white px-4 text-base text-slate-950 shadow-sm transition placeholder:text-slate-400 focus:border-slate-900"
        id={id}
        {...props}
      />
    </FieldShell>
  );
}

type SelectFieldProps = SelectHTMLAttributes<HTMLSelectElement> & {
  hint?: string;
  label: string;
};

export function SelectField({ children, hint, id, label, ...props }: SelectFieldProps) {
  return (
    <FieldShell hint={hint} id={id ?? ""} label={label}>
      <select
        aria-describedby={hint ? `${id}-hint` : undefined}
        className="min-h-12 w-full appearance-none border border-slate-300 bg-white px-4 text-sm font-medium text-slate-950 shadow-sm transition focus:border-slate-900"
        id={id}
        {...props}
      >
        {children}
      </select>
    </FieldShell>
  );
}
