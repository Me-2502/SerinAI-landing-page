"use client";

import { motion } from "framer-motion";
import { useActivityFeed } from "@/hooks/useActivityFeed";
import { useSectionEngagement } from "@/hooks/useSectionEngagement";
import AICore from "@/components/hero/AICore";
import PresenceBar from "@/components/hero/PresenceBar";
import { buttonClassNames } from "@/components/ui/Button";
import { SERIN_SIGNUP_URL } from "@/lib/constants";

export default function HeroSection() {
  const { addActivity } = useActivityFeed();
  const { increment } = useSectionEngagement();

  const handleCTA = (label: string) => {
    addActivity({ message: `clicked ${label}`, kind: "click" });
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden px-6 pb-24 pt-32 sm:px-10 lg:px-16"
      onClick={() => increment("hero")}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-[-10%] top-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-5%] top-20 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl"
      />
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.35em] text-cyan-200/80">
            We are now in private beta
          </div>
          <h1 className="text-balance text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Connecting talent with the opportunities they deserve
          </h1>
          <p className="max-w-xl text-lg text-slate-300">
            Serin AI blends intelligent automation with human-centered hiring. We
            turn recruiting into a collaborative, real-time experience that keeps
            teams aligned and candidates engaged.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={SERIN_SIGNUP_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => {
                handleCTA("Get Started");
                increment("hero");
              }}
              className={buttonClassNames({ size: "lg" })}
            >
              Get Started
            </a>
            <a
              href={SERIN_SIGNUP_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => {
                handleCTA("Begin");
                increment("hero");
              }}
              className={buttonClassNames({ size: "lg", variant: "outline" })}
            >
              Begin
            </a>
          </div>
          <PresenceBar />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <AICore />
        </motion.div>
      </div>
    </section>
  );
}