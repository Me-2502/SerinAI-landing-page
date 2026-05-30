"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import { useActivityFeed } from "@/hooks/useActivityFeed";

export default function ActivityFeed() {
	const { items } = useActivityFeed();
	const containerRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		if (!containerRef.current) return;
		containerRef.current.scrollTop = 0;
	}, [items]);

	return (
		<section className="relative px-6 pb-16 sm:px-10 lg:px-16">
			<div className="mx-auto max-w-6xl">
				<div
					aria-hidden
					className="mb-4 h-px w-24 bg-gradient-to-r from-cyan-400/60 via-blue-500/40 to-transparent"
				/>
				<Card glow className="bg-white/5">
					<div className="flex items-center justify-between">
						<h2 className="text-lg font-semibold text-white">Live Activity</h2>
						<span className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">
							Synced
						</span>
					</div>
					<div
						ref={containerRef}
						className="mt-6 max-h-72 space-y-3 overflow-y-auto pr-3"
					>
						{items.length === 0 ? (
							<p className="text-sm text-slate-400">
								Be the first to spark activity.
							</p>
						) : (
							items.map((item) => (
								<motion.div
									key={item.id}
									initial={{ opacity: 0, y: 10 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.3 }}
									className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-sm"
								>
									<div>
										<p className="text-slate-200">
											{item.actor ?? "Someone"} {item.message}
										</p>
										<p className="mt-1 text-[11px] uppercase tracking-[0.3em] text-slate-400">
											Live action
										</p>
									</div>
									<span className="text-xs text-slate-400">
										{new Date(item.timestamp).toLocaleTimeString([], {
											hour: "2-digit",
											minute: "2-digit",
										})}
									</span>
								</motion.div>
							))
						)}
					</div>
				</Card>
			</div>
		</section>
	);
}
