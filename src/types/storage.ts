import type { LiveList, LiveObject } from "@liveblocks/client";
import type { ActivityItem } from "@/types/activity";
import type { ReactionCounts } from "@/types/reaction";
import type { SectionKey } from "@/lib/constants";

export type SectionCounts = Record<SectionKey, number>;

export type Storage = {
  intelligence: LiveObject<{ score: number }>;
  reactions: LiveObject<ReactionCounts>;
  sectionClicks: LiveObject<SectionCounts>;
  activityFeed: LiveList<LiveObject<ActivityItem>>;
};
