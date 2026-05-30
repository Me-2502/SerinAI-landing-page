"use client";

import { useMemo } from "react";
import { useOthers, useSelf } from "@/lib/liveblocks";

export function usePresence() {
	const others = useOthers();
	const self = useSelf();

	const onlineCount = useMemo(() => {
		return others.length + (self ? 1 : 0);
	}, [others.length, self]);

	return {
		others,
		self,
		onlineCount,
	};
}
