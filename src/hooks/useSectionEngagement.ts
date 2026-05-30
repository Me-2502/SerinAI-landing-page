"use client";

import { useMemo } from "react";
import { SECTION_LABELS, type SectionKey } from "@/lib/constants";
import { useMutation, useStorage } from "@/lib/liveblocks";
import type { SectionCounts } from "@/types/storage";

export function useSectionEngagement() {
  const sectionClicks = useStorage((root) => root.sectionClicks);

  const counts = useMemo<SectionCounts>(() => {
    if (!sectionClicks) {
      return Object.keys(SECTION_LABELS).reduce((acc, key) => {
        acc[key as SectionKey] = 0;
        return acc;
      }, {} as SectionCounts);
    }

    if (typeof sectionClicks.toObject === "function") {
      return sectionClicks.toObject() as SectionCounts;
    }

    return sectionClicks as SectionCounts;
  }, [sectionClicks]);

  const increment = useMutation(({ storage }, key: SectionKey) => {
    const clicks = storage.get("sectionClicks");
    const current = clicks.get(key) ?? 0;
    clicks.set(key, current + 1);
  }, []);

  return {
    counts,
    increment,
  };
}
