"use client";

import { useCallback, useMemo, useRef } from "react";
import {
	REACTION_COOLDOWN_MS,
	REACTION_EMOJIS,
	type ReactionKey,
} from "@/lib/constants";
import { useMutation, useStorage } from "@/lib/liveblocks";
import type { ReactionCounts } from "@/types/reaction";

export function useReactions() {
	const lastReactionRef = useRef(0);
	const reactions = useStorage((root) => root.reactions);

	const counts = useMemo<ReactionCounts>(() => {
		if (!reactions) {
			return Object.keys(REACTION_EMOJIS).reduce((acc, key) => {
				acc[key as ReactionKey] = 0;
				return acc;
			}, {} as ReactionCounts);
		}

		if (typeof reactions.toObject === "function") {
			return reactions.toObject() as ReactionCounts;
		}

		return reactions as ReactionCounts;
	}, [reactions]);

	const increment = useMutation(({ storage }, key: ReactionKey) => {
		const reactionMap = storage.get("reactions");
		const current = reactionMap.get(key) ?? 0;
		reactionMap.set(key, current + 1);
	}, []);

	const sendReaction = useCallback(
		(key: ReactionKey) => {
			const now = Date.now();
			if (now - lastReactionRef.current < REACTION_COOLDOWN_MS) {
				return false;
			}

			lastReactionRef.current = now;
			increment(key);
			return true;
		},
		[increment]
	);

	return {
		counts,
		sendReaction,
	};
}
