import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "accent" | "mobile" | "ghost";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border border-slate-950 bg-slate-950 text-white shadow-sm hover:bg-slate-800",
  secondary:
    "border border-slate-300 bg-white text-slate-900 shadow-sm hover:border-slate-500 hover:bg-slate-50",
  accent:
    "border border-slate-950 bg-slate-950 text-white shadow-sm hover:bg-slate-800",
  mobile:
    "border border-[#2c95c8] bg-[#3aaee6] text-white shadow-[0_5px_0_#237ca8] hover:bg-[#32a4dc]",
  ghost: "text-slate-700 hover:bg-slate-100",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  icon?: ReactNode;
};

export function Button({
  children,
  className = "",
  disabled,
  icon,
  type = "button",
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center gap-2 px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${variantClasses[variant]} ${className}`}
      disabled={disabled}
      type={type}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}
