"use client";

import { useEffect, useRef } from "react";
import { useUpdateMyPresence } from "@/lib/liveblocks";

export function useCursor() {
	const updateMyPresence = useUpdateMyPresence();
	const frameRef = useRef<number | null>(null);
	const latestRef = useRef<{ x: number; y: number } | null>(null);

	useEffect(() => {
		const handleMove = (event: PointerEvent) => {
			latestRef.current = {
				x: event.clientX,
				y: event.clientY,
			};

			if (frameRef.current !== null) return;

			frameRef.current = window.requestAnimationFrame(() => {
				frameRef.current = null;
				if (!latestRef.current) return;
				updateMyPresence({
					cursor: latestRef.current,
					lastActive: Date.now(),
				});
			});
		};

		const handleLeave = () => {
			updateMyPresence({ cursor: null, lastActive: Date.now() });
		};

		window.addEventListener("pointermove", handleMove);
		window.addEventListener("pointerleave", handleLeave);
		window.addEventListener("blur", handleLeave);
		const handleVisibility = () => {
			if (document.visibilityState === "hidden") {
				handleLeave();
			}
		};

		document.addEventListener("visibilitychange", handleVisibility);

		return () => {
			window.removeEventListener("pointermove", handleMove);
			window.removeEventListener("pointerleave", handleLeave);
			window.removeEventListener("blur", handleLeave);
			document.removeEventListener("visibilitychange", handleVisibility);
		};
	}, [updateMyPresence]);
}
