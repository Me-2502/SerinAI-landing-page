import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type CardProps = HTMLAttributes<HTMLDivElement> & {
	glow?: boolean;
};

export default function Card({ className, glow = false, ...props }: CardProps) {
	return (
		<div
			className={cn(
				"relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-6 backdrop-blur-xl shadow-[0_20px_50px_rgba(8,10,30,0.45)]",
				glow &&
					"shadow-[0_0_50px_rgba(56,189,248,0.22)] before:absolute before:inset-0 before:rounded-2xl before:border before:border-cyan-400/20 before:content-['']",
				className
			)}
			{...props}
		/>
	);
}
