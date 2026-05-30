import { LiveList, LiveObject, createClient } from "@liveblocks/client";
import { createRoomContext } from "@liveblocks/react";
import {
  REACTION_EMOJIS,
  SECTION_LABELS,
  type ReactionKey,
  type SectionKey,
} from "@/lib/constants";
import type { Presence } from "@/types/presence";
import type { Storage } from "@/types/storage";

export const client = createClient({
  publicApiKey: process.env.NEXT_PUBLIC_LIVEBLOCKS_PUBLIC_KEY!,
});

export const {
  RoomProvider,
  useStorage,
  useOthers,
  useSelf,
  useUpdateMyPresence,
  useMutation,
} = createRoomContext<Presence, Storage>(client);

export function createInitialStorage(): Storage {
  const reactionDefaults = Object.keys(REACTION_EMOJIS).reduce(
    (acc, key) => {
      acc[key as ReactionKey] = 0;
      return acc;
    },
    {} as Record<ReactionKey, number>
  );

  const sectionDefaults = Object.keys(SECTION_LABELS).reduce(
    (acc, key) => {
      acc[key as SectionKey] = 0;
      return acc;
    },
    {} as Record<SectionKey, number>
  );

  return {
    intelligence: new LiveObject({ score: 12 }),
    reactions: new LiveObject(reactionDefaults),
    sectionClicks: new LiveObject(sectionDefaults),
    activityFeed: new LiveList([]),
  };
}