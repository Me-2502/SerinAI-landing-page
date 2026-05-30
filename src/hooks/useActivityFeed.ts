"use client";

import { useMemo } from "react";
import { LiveList, LiveObject } from "@liveblocks/client";
import { useMutation, useSelf, useStorage } from "@/lib/liveblocks";
import type { ActivityItem, ActivityKind } from "@/types/activity";

type ActivityInput = {
	message: string;
	kind: ActivityKind;
};

const ACTIVITY_TTL_MS = 2 * 60 * 1000;

function normalizeActivityMessage(message: string) {
	const trimmed = message.trim();
	if (!trimmed) return "visited the site";

	if (/^a demo launch/i.test(trimmed)) return "launched the demo";
	if (/^an action/i.test(trimmed)) return "visited the site";
	if (/^a click on /i.test(trimmed)) {
		return `clicked ${trimmed.replace(/^a click on /i, "")}`;
	}
	if (/^a reaction /i.test(trimmed)) {
		return `reacted with ${trimmed.replace(/^a reaction /i, "")}`;
	}
	if (/^a boost to /i.test(trimmed)) {
		return `boosted ${trimmed.replace(/^a boost to /i, "")}`;
	}
	if (/^a view of /i.test(trimmed)) {
		return `viewed ${trimmed.replace(/^a view of /i, "")}`;
	}
	if (/^(a|A) user /i.test(trimmed)) {
		return trimmed.replace(/^(a|A) user /i, "");
	}

	return trimmed;
}

export function useActivityFeed() {
	const activityList = useStorage((root) => root.activityFeed);
	const self = useSelf();
	const selfName = self?.presence?.name ?? "Someone";

	const items = useMemo<ActivityItem[]>(() => {
		if (!activityList) return [];

		const list = activityList instanceof LiveList
			? activityList.toArray()
			: Array.isArray(activityList)
				? activityList
				: [];

		const now = Date.now();

		return list
			.map((item, index) => {
			const data = item instanceof LiveObject ? item.toObject() : item;
			const rawTimestamp = (data as ActivityItem | undefined)?.timestamp;
			const actor = (data as ActivityItem | undefined)?.actor ?? selfName;
			const parsedTimestamp =
				typeof rawTimestamp === "string"
					? Date.parse(rawTimestamp)
					: rawTimestamp;

			const timestamp = Number.isFinite(parsedTimestamp)
				? Number(parsedTimestamp)
				: Date.now();

			const rawMessage =
				(data as ActivityItem | undefined)?.message ?? "visited the site";
			const message = normalizeActivityMessage(rawMessage);

			return {
				id:
					(data as ActivityItem | undefined)?.id ??
					`activity-${index}-${timestamp}`,
				message,
				kind: (data as ActivityItem | undefined)?.kind ?? "presence",
				timestamp,
				actor,
			};
		})
			.filter((item) => now - item.timestamp <= ACTIVITY_TTL_MS);
	}, [activityList, selfName]);

	const addActivity = useMutation(
		({ storage }, input: ActivityInput) => {
			const list = storage.get("activityFeed");
			const now = Date.now();
			const entry: ActivityItem = {
				id: crypto.randomUUID(),
				message: input.message,
				kind: input.kind,
				timestamp: now,
				actor: selfName,
			};

			list.insert(0, new LiveObject(entry));

			for (let i = list.length - 1; i >= 0; i -= 1) {
				const item = list.get(i);
				const data = item instanceof LiveObject ? item.toObject() : item;
				const timestamp = (data as ActivityItem | undefined)?.timestamp;
				const parsedTimestamp =
					typeof timestamp === "string" ? Date.parse(timestamp) : timestamp;
				if (!Number.isFinite(parsedTimestamp)) continue;
				if (now - Number(parsedTimestamp) > ACTIVITY_TTL_MS) {
					list.delete(i);
				}
			}

			if (list.length > 50) {
				list.delete(list.length - 1);
			}
		},
		[]
	);

	return {
		items,
		addActivity,
	};
}
