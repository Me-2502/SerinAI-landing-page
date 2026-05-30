"use client";

import { useMemo } from "react";
import { createInitialStorage, RoomProvider } from "@/lib/liveblocks";
import type { Presence } from "@/types/presence";

const COLORS = [
  "#38bdf8",
  "#22d3ee",
  "#818cf8",
  "#f472b6",
  "#fb7185",
  "#a7f3d0",
  "#facc15",
  "#34d399",
];

function createInitialPresence(): Presence {
  const index = Math.floor(Math.random() * COLORS.length);
  const suffix = Math.floor(100 + Math.random() * 900);

  return {
    cursor: null,
    color: COLORS[index],
    name: `User ${suffix}`,
    lastActive: Date.now(),
  };
}

export default function LiveblocksProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialPresence = useMemo(() => createInitialPresence(), []);
  const initialStorage = useMemo(() => createInitialStorage(), []);

  return (
    <RoomProvider
      id="serin-landing"
      initialPresence={initialPresence}
      initialStorage={initialStorage}
    >
      {children}
    </RoomProvider>
  );
}