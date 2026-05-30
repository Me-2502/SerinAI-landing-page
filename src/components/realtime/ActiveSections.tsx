"use client";

import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import { SECTION_LABELS } from "@/lib/constants";
import { useSectionEngagement } from "@/hooks/useSectionEngagement";

export default function ActiveSections() {
	const { counts } = useSectionEngagement();

	const sorted = Object.entries(SECTION_LABELS)
		.map(([key, label]) => ({
			key,
			label,
			value: counts[key as keyof typeof counts] ?? 0,
		}))
		.sort((a, b) => b.value - a.value);

	return (
		<section className="relative px-6 pb-16 sm:px-10 lg:px-16">
			<div className="mx-auto max-w-6xl">
				<div
					aria-hidden
					className="mb-4 h-px w-24 bg-gradient-to-r from-cyan-400/60 via-blue-500/40 to-transparent"
				/>
				<Card>
					<div className="flex items-center justify-between">
						<h2 className="text-lg font-semibold text-white">
							Collective Attention
						</h2>
						<span className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">
							Live Ranking
						</span>
					</div>
					<div className="mt-6 space-y-4">
						{sorted.map((item, index) => (
							<motion.div
								key={item.key}
								initial={{ opacity: 0, x: -10 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.3, delay: index * 0.05 }}
								className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-4 py-3"
							>
								<div className="text-sm text-slate-200">{item.label}</div>
								<div className="text-sm font-semibold text-white">
									{item.value} clicks
								</div>
							</motion.div>
						))}
					</div>
				</Card>
			</div>
		</section>
	);
}
