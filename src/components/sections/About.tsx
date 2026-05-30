"use client";

import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import { useActivityFeed } from "@/hooks/useActivityFeed";
import { useSectionEngagement } from "@/hooks/useSectionEngagement";

export default function About() {
  const { addActivity } = useActivityFeed();
  const { increment } = useSectionEngagement();

  const handleView = () => {
    increment("hero");
    addActivity({ message: "viewed About", kind: "view" });
  };

  return (
    <section
      id="about"
      className="relative px-6 pb-20 sm:px-10 lg:px-16"
      onMouseEnter={handleView}
    >
      <div className="mx-auto max-w-6xl">
        <div
          aria-hidden
          className="mb-6 h-px w-24 bg-gradient-to-r from-cyan-400/60 via-blue-500/40 to-transparent"
        />
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="text-xs uppercase tracking-[0.4em] text-cyan-200/70">
              About Serin
            </span>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              Recruitment intelligence with a human core
            </h2>
            <p className="mt-4 text-base text-slate-300">
              Serin AI is built for talent teams that move fast. We combine
              AI-assisted creation, live collaboration, and shared visibility so
              every recruiter stays aligned from first outreach to final offer.
            </p>
          </div>
          <Card className="flex flex-col justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                Live Signal
              </p>
              <p className="mt-2 text-xl font-semibold text-white">
                Every action is shared instantly
              </p>
            </div>
            <p className="text-sm text-slate-300">
              The Serin realtime layer keeps your hiring team in sync. See what
              matters, when it happens, across your entire funnel.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
