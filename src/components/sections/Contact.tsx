"use client";

import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import { useActivityFeed } from "@/hooks/useActivityFeed";
import {
  SERIN_CONTACT_EMAIL,
  SERIN_URL,
} from "@/lib/constants";

export default function Contact() {
  const { addActivity } = useActivityFeed();

  return (
    <section id="contact" className="relative px-6 pb-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div
          aria-hidden
          className="mb-6 h-px w-24 bg-gradient-to-r from-cyan-400/60 via-blue-500/40 to-transparent"
        />
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <span className="text-xs uppercase tracking-[0.4em] text-cyan-200/70">
              Contact
            </span>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              Talk to the Serin team
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Have questions about Serin? Share your goals and we will respond as
              soon as possible.
            </p>
            <div className="mt-6 space-y-3 text-sm text-slate-300">
              <a
                href={`mailto:${SERIN_CONTACT_EMAIL}`}
                onClick={() =>
                  addActivity({ message: "emailed Serin", kind: "click" })
                }
                className="flex items-center gap-2 transition hover:text-white"
              >
                {SERIN_CONTACT_EMAIL}
              </a>
              <a
                href={SERIN_URL}
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  addActivity({ message: "opened serin-ai.com", kind: "click" })
                }
                className="flex items-center gap-2 transition hover:text-white"
              >
                serin-ai.com
              </a>
            </div>
          </div>
          <Card>
            <div className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    First Name
                  </label>
                  <input
                    className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/50"
                    placeholder="John"
                    type="text"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    Last Name
                  </label>
                  <input
                    className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/50"
                    placeholder="Doe"
                    type="text"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  Email
                </label>
                <input
                  className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/50"
                  placeholder="john.doe@example.com"
                  type="email"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  Subject
                </label>
                <input
                  className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/50"
                  placeholder="What's this about?"
                  type="text"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  Message
                </label>
                <textarea
                  className="mt-2 min-h-[120px] w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/50"
                  placeholder="Tell us more about how we can help..."
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-300"
                onClick={() =>
                  addActivity({ message: "submitted Contact form", kind: "click" })
                }
              >
                Send Message
              </motion.button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
