"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { buttonClassNames } from "@/components/ui/Button";
import { useActivityFeed } from "@/hooks/useActivityFeed";
import { useSectionEngagement } from "@/hooks/useSectionEngagement";
import {
	SERIN_DOCS_URL,
	SERIN_SIGNUP_URL,
	SERIN_URL,
} from "@/lib/constants";

export default function Navbar() {
	const { addActivity } = useActivityFeed();
	const { increment } = useSectionEngagement();

	return (
		<motion.nav
			initial={{ opacity: 0, y: -10 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.4 }}
			className="fixed left-0 right-0 top-4 z-40 mx-auto flex w-[min(1120px,92%)] items-center justify-between rounded-full border border-white/10 bg-black/50 px-5 py-3 shadow-[0_18px_40px_rgba(8,10,30,0.55)] backdrop-blur"
		>
			<a
				href={SERIN_URL}
				target="_blank"
				rel="noreferrer"
				onClick={() =>
					addActivity({ message: "opened Serin AI", kind: "click" })
				}
				className="flex items-center gap-3 text-sm font-semibold text-white"
			>
				<Image
					src="/Logo.png"
					alt="Serin AI"
					width={28}
					height={24}
					className="h-6 w-10"
				/>
				Serin AI
			</a>
			<div className="hidden items-center gap-6 text-xs uppercase tracking-[0.3em] text-slate-300 md:flex">
				<a
					className="transition hover:text-white"
					href={`${SERIN_URL}#about`}
					target="_blank"
					rel="noreferrer"
					onClick={() => {
						addActivity({ message: "viewed About", kind: "view" });
					}}
				>
					About
				</a>
				<a
					className="transition hover:text-white"
					href={`${SERIN_URL}#features`}
					target="_blank"
					rel="noreferrer"
					onClick={() => {
						increment("features");
						addActivity({ message: "clicked Features", kind: "click" });
					}}
				>
					Features
				</a>
				<a
					className="transition hover:text-white"
					href={`${SERIN_URL}#pricing`}
					target="_blank"
					rel="noreferrer"
					onClick={() => {
						increment("pricing");
						addActivity({ message: "clicked Pricing", kind: "click" });
					}}
				>
					Pricing
				</a>
				<a
					className="transition hover:text-white"
					href={`${SERIN_URL}#contact`}
					target="_blank"
					rel="noreferrer"
					onClick={() => {
						increment("contact");
						addActivity({ message: "clicked Contact", kind: "click" });
					}}
				>
					Contact
				</a>
				<a
					className="transition hover:text-white"
					href={SERIN_DOCS_URL}
					target="_blank"
					rel="noreferrer"
					onClick={() =>
						addActivity({ message: "opened Docs", kind: "click" })
					}
				>
					Docs
				</a>
			</div>
			<a
				href={SERIN_SIGNUP_URL}
				target="_blank"
				rel="noreferrer"
				onClick={() =>
					addActivity({ message: "opened Sign-Up", kind: "click" })
				}
				className={buttonClassNames({ variant: "outline", size: "sm" })}
			>
				Sign-Up
			</a>
		</motion.nav>
	);
}
