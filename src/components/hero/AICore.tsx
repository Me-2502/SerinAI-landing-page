"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BOOST_COOLDOWN_MS } from "@/lib/constants";
import { useMutation, useStorage } from "@/lib/liveblocks";
import { useActivityFeed } from "@/hooks/useActivityFeed";
import Button from "@/components/ui/Button";

export default function AICore() {
	const { addActivity } = useActivityFeed();
	const intelligence = useStorage((root) => root.intelligence);
	const [localBoosts, setLocalBoosts] = useState<string[]>([]);
	const lastBoostRef = useRef(0);

	const score =
		intelligence && typeof intelligence.get === "function"
			? intelligence.get("score") ?? 0
			: (intelligence as { score?: number } | undefined)?.score ?? 0;

	const glowStrength = useMemo(() => {
		return Math.min(0.85, 0.25 + score / 200);
	}, [score]);

	const increment = useMutation(({ storage }) => {
		const value = storage.get("intelligence");
		const current = value.get("score") ?? 0;
		value.set("score", current + 1);
	}, []);

	const handleBoost = useCallback(() => {
		const now = Date.now();
		if (now - lastBoostRef.current < BOOST_COOLDOWN_MS) {
			return;
		}

		lastBoostRef.current = now;
		increment();
		addActivity({
			message: "boosted the AI core",
			kind: "boost",
		});

		const id = crypto.randomUUID();
		setLocalBoosts((prev) => [...prev, id]);
		window.setTimeout(() => {
			setLocalBoosts((prev) => prev.filter((item) => item !== id));
		}, 900);
	}, [addActivity, increment]);

	return (
		<div className="flex flex-col items-center gap-6">
			<div className="relative">
				<motion.div
					className="h-60 w-60 rounded-full border border-cyan-300/40 bg-gradient-to-br from-cyan-400/20 via-slate-900 to-blue-500/40"
					animate={{
						boxShadow: `0 0 60px rgba(56,189,248,${glowStrength}), 0 0 120px rgba(37,99,235,${glowStrength})`,
					}}
					transition={{ duration: 1.4, repeat: Infinity, repeatType: "mirror" }}
				/>
				<motion.div
					className="absolute inset-6 rounded-full bg-gradient-to-br from-cyan-300/30 via-blue-500/10 to-transparent"
					animate={{ scale: [1, 1.05, 1] }}
					transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
				/>
				<div className="absolute inset-0 flex items-center justify-center">
					<div className="text-center">
						<p className="text-xs uppercase tracking-[0.4em] text-cyan-200/70">
							Intelligence
						</p>
						<p className="mt-2 text-3xl font-semibold text-white">{score}</p>
					</div>
				</div>
				<AnimatePresence>
					{localBoosts.map((id) => (
						<motion.div
							key={id}
							className="absolute left-1/2 top-1/2 h-3 w-3 rounded-full bg-cyan-200"
							initial={{ opacity: 0, scale: 0.4, x: -6, y: -6 }}
							animate={{ opacity: [0, 1, 0], scale: 4 }}
							exit={{ opacity: 0 }}
							transition={{ duration: 0.8 }}
						/>
					))}
				</AnimatePresence>
			</div>
			<Button size="lg" onClick={handleBoost}>
				Boost Intelligence
			</Button>
			<p className="max-w-xs text-center text-sm text-slate-300">
				Every boost is shared instantly across the room. Watch the glow rise with
				collective momentum.
			</p>
		</div>
	);
}
