"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { REACTION_EMOJIS, type ReactionKey } from "@/lib/constants";
import { useActivityFeed } from "@/hooks/useActivityFeed";
import { useReactions } from "@/hooks/useReactions";

type FloatingReaction = {
	id: string;
	emoji: string;
	actor: string;
	xPercent: number;
};

function extractEmoji(message: string) {
	const match = Object.values(REACTION_EMOJIS).find((emoji) =>
		message.includes(emoji)
	);

	return match ?? "✨";
}


export default function ReactionsPanel() {
	const { counts, sendReaction } = useReactions();
	const { addActivity, items } = useActivityFeed();
	const [floaters, setFloaters] = useState<FloatingReaction[]>([]);
	const seenRef = useRef(new Set<string>());
	const reactionOrder = useMemo(
		() => Object.keys(REACTION_EMOJIS) as ReactionKey[],
		[]
	);

	const reactionEvents = useMemo(
		() => items.filter((item) => item.kind === "reaction"),
		[items]
	);

	useEffect(() => {
		const nextFloaters: FloatingReaction[] = [];
		reactionEvents.forEach((item) => {
			if (seenRef.current.has(item.id)) return;
			seenRef.current.add(item.id);
			const reactionKey = (Object.entries(REACTION_EMOJIS).find(([, emoji]) =>
				item.message.includes(emoji)
			)?.[0] ?? "fire") as ReactionKey;
			const index = reactionOrder.indexOf(reactionKey);
			const slot = index === -1 ? 0 : index;
			const xPercent = 20 + slot * 20;

			nextFloaters.push({
				id: item.id,
				emoji: extractEmoji(item.message),
				actor: item.actor ?? "Someone",
				xPercent,
			});
		});

		if (nextFloaters.length === 0) return;
		setFloaters((prev) => [...nextFloaters, ...prev].slice(0, 16));

		nextFloaters.forEach((floater) => {
			window.setTimeout(() => {
				setFloaters((prev) => prev.filter((item) => item.id !== floater.id));
			}, 2600);
		});
	}, [reactionEvents]);

	const handleReaction = (key: ReactionKey) => {
		const ok = sendReaction(key);
		if (!ok) return;

		addActivity({
			message: `reacted with ${REACTION_EMOJIS[key]}`,
			kind: "reaction",
		});
	};

	return (
		<div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 px-4 sm:px-8">
			<div className="pointer-events-none fixed inset-0 z-[60]">
				<AnimatePresence>
					{floaters.map((floater) => (
						<motion.div
							key={floater.id}
							className="absolute bottom-24 flex flex-col items-center"
							style={{ left: `${floater.xPercent}%` }}
							initial={{ opacity: 0, y: 10, scale: 0.9 }}
							animate={{ opacity: 1, y: -220, scale: 1.15 }}
							exit={{ opacity: 0, y: -260, scale: 1 }}
							transition={{ duration: 2.4, ease: "easeOut" }}
						>
							<span className="text-4xl drop-shadow-[0_0_14px_rgba(255,255,255,0.5)]">
								{floater.emoji}
							</span>
							<span className="mt-2 rounded-full border border-white/10 bg-black/60 px-2 py-1 text-[10px] uppercase tracking-[0.3em] text-slate-200 shadow-[0_0_12px_rgba(15,23,42,0.6)]">
								{floater.actor}
							</span>
						</motion.div>
					))}
				</AnimatePresence>
			</div>
			<motion.div
				className="pointer-events-auto mx-auto max-w-md rounded-2xl border border-white/10 bg-black/60 px-4 py-3 shadow-[0_18px_40px_rgba(8,10,30,0.6)] backdrop-blur"
				animate={{ y: [0, -4, 0] }}
				transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
			>
				<div className="flex items-center justify-between text-[10px] uppercase tracking-[0.4em] text-cyan-200/70">
					<span>Realtime Reactions</span>
					<span>Live</span>
				</div>
				<div className="relative mt-3 flex items-center justify-center gap-3">
					{Object.entries(REACTION_EMOJIS).map(([key, emoji]) => (
						<motion.button
							key={key}
							className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-lg text-white"
							whileHover={{ scale: 1.08 }}
							whileTap={{ scale: 0.92 }}
							onClick={() => handleReaction(key as ReactionKey)}
						>
							<span className="text-xl">{emoji}</span>
							<span className="absolute -top-2 -right-1 rounded-full border border-white/10 bg-black/70 px-1.5 py-0.5 text-[9px] uppercase tracking-[0.2em] text-slate-200">
								{counts[key as ReactionKey] ?? 0}
							</span>
						</motion.button>
					))}
				</div>
			</motion.div>
		</div>
	);
}
