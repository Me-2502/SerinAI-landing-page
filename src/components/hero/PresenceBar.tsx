"use client";

import { motion } from "framer-motion";
import OnlineUsers from "@/components/realtime/OnlineUsers";

export default function PresenceBar() {
	return (
		<div className="flex items-center gap-4 rounded-full border border-white/10 bg-black/40 px-5 py-2 text-sm text-slate-200 shadow-[0_12px_30px_rgba(8,10,30,0.45)] backdrop-blur">
			<div className="flex items-center gap-2">
				<motion.span
					className="h-2 w-2 rounded-full bg-emerald-400"
					animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.3, 1] }}
					transition={{ duration: 1.6, repeat: Infinity }}
				/>
				<span className="uppercase tracking-[0.3em] text-xs text-emerald-200">
					Live Session
				</span>
			</div>
			<div className="h-4 w-px bg-white/10" />
			<OnlineUsers />
			<span className="text-xs text-slate-400">presence syncing</span>
		</div>
	);
}
