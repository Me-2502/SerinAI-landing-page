"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CURSOR_IDLE_MS, MAX_VISIBLE_CURSORS } from "@/lib/constants";
import { usePresence } from "@/hooks/usePresence";
import { useCursor } from "@/hooks/useCursor";

export default function CursorLayer() {
	useCursor();
	const { others } = usePresence();
	const [tick, setTick] = useState(0);

	useEffect(() => {
		const id = window.setInterval(() => setTick((prev) => prev + 1), 1000);
		return () => window.clearInterval(id);
	}, []);

	const activeCursors = useMemo(() => {
		const now = Date.now();
		return others
			.map((user) => user.presence)
			.filter((presence): presence is NonNullable<typeof presence> => {
				return Boolean(
					presence?.cursor && now - (presence.lastActive ?? 0) < CURSOR_IDLE_MS
				);
			})
			.slice(0, MAX_VISIBLE_CURSORS);
	}, [others, tick]);

	const hiddenCount = Math.max(0, others.length - activeCursors.length);

	return (
		<div className="pointer-events-none fixed inset-0 z-30">
			{activeCursors.map((presence) => (
				<motion.div
					key={presence.name}
					className="absolute flex items-center gap-2"
					animate={{
						x: presence.cursor?.x ?? 0,
						y: presence.cursor?.y ?? 0,
						opacity: 1,
					}}
					transition={{ type: "spring", stiffness: 500, damping: 40, mass: 0.8 }}
					initial={{ opacity: 0 }}
					exit={{ opacity: 0 }}
				>
					<div className="relative flex items-center">
						<motion.span
							className="absolute -inset-3 rounded-full opacity-40 blur-md"
							style={{ backgroundColor: presence.color }}
							animate={{ opacity: [0.2, 0.6, 0.2], scale: [0.75, 1.4, 0.75] }}
							transition={{ duration: 1.8, repeat: Infinity }}
						/>
						<motion.span
							className="absolute -inset-1 rounded-full opacity-60"
							style={{ boxShadow: `0 0 20px ${presence.color}` }}
							animate={{ opacity: [0.3, 0.7, 0.3] }}
							transition={{ duration: 1.2, repeat: Infinity }}
						/>
						<svg
							width="18"
							height="18"
							viewBox="0 0 24 24"
							className="relative"
							style={{ filter: `drop-shadow(0 0 6px ${presence.color})` }}
						>
							<path
								d="M4 3l6.5 16 2-6 6-2L4 3z"
								fill={presence.color}
							/>
						</svg>
					</div>
					<span className="rounded-full border border-white/10 bg-gradient-to-r from-black/70 via-black/60 to-black/40 px-2 py-1 text-[10px] uppercase tracking-[0.3em] text-white shadow-[0_0_18px_rgba(15,23,42,0.55)]">
						{presence.name}
					</span>
				</motion.div>
			))}
			{hiddenCount > 0 && (
				<div className="absolute bottom-6 right-6 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs text-slate-200 backdrop-blur">
					+{hiddenCount} others online
				</div>
			)}
		</div>
	);
}
