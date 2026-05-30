import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "ghost" | "outline";
export type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: ButtonVariant;
	size?: ButtonSize;
};

const baseStyles =
	"inline-flex items-center justify-center gap-2 rounded-full font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 disabled:opacity-50 disabled:cursor-not-allowed";

const variantStyles: Record<ButtonVariant, string> = {
	primary:
		"bg-gradient-to-r from-cyan-400/90 via-sky-400/90 to-blue-500/90 text-slate-950 shadow-[0_0_20px_rgba(56,189,248,0.35)] hover:shadow-[0_0_28px_rgba(56,189,248,0.55)]",
	outline:
		"border border-white/20 bg-white/5 text-white hover:border-cyan-300/50 hover:text-cyan-200",
	ghost: "text-slate-200 hover:bg-white/10",
};

const sizeStyles: Record<ButtonSize, string> = {
	sm: "h-9 px-4 text-sm",
	md: "h-11 px-5 text-sm",
	lg: "h-12 px-6 text-base",
};

export function buttonClassNames({
	variant = "primary",
	size = "md",
	className,
}: {
	variant?: ButtonVariant;
	size?: ButtonSize;
	className?: string;
}) {
	return cn(baseStyles, variantStyles[variant], sizeStyles[size], className);
}

export default function Button({
	className,
	variant = "primary",
	size = "md",
	...props
}: ButtonProps) {
	return (
		<button
			className={buttonClassNames({ variant, size, className })}
			{...props}
		/>
	);
}
