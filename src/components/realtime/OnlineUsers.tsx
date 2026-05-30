"use client";

import { useMemo } from "react";
import { usePresence } from "@/hooks/usePresence";

export default function OnlineUsers() {
	const { others, self, onlineCount } = usePresence();

	const colors = useMemo(() => {
		const list: string[] = [];
		if (self?.presence?.color) {
			list.push(self.presence.color);
		}
		others.forEach((user) => {
			if (user.presence?.color) {
				list.push(user.presence.color);
			}
		});
		return list;
	}, [others, self]);

	const visible = colors.slice(0, 4);

	return (
		<div className="flex items-center gap-3">
			<div className="flex -space-x-2">
				{visible.map((color, index) => (
					<span
						key={`${color}-${index}`}
						className="h-6 w-6 rounded-full border border-black/50"
						style={{ backgroundColor: color }}
					/>
				))}
			</div>
			<span className="text-xs text-slate-400">{onlineCount} online</span>
		</div>
	);
}
