"use client";

import { motion } from "framer-motion";
import Card from "@/components/ui/Card";

const TESTIMONIALS = [
  {
    quote:
      "Serin cut our time-to-hire in half. The AI drafts and live feedback keep our team moving together.",
    name: "Sarah Chen",
    title: "Head of Talent, TechCorp",
  },
  {
    quote:
      "The interview transcripts and recordings are a huge win. We can focus on the conversation.",
    name: "Michael Rodriguez",
    title: "Recruitment Lead, StartupHub",
  },
  {
    quote:
      "The Kanban-style pipeline gives us complete visibility. No more candidates slipping through.",
    name: "Priya Sharma",
    title: "HR Manager, GlobalTech",
  },
  {
    quote:
      "The analytics dashboards helped us find bottlenecks fast. It feels like a control center.",
    name: "Emily Johnson",
    title: "Talent Ops, ScaleUp Inc",
  },
];

export default function Testimonials() {
  return (
    <section className="relative px-6 pb-20 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div
          aria-hidden
          className="mb-6 h-px w-24 bg-gradient-to-r from-cyan-400/60 via-blue-500/40 to-transparent"
        />
        <div className="flex flex-col gap-4">
          <span className="text-xs uppercase tracking-[0.4em] text-cyan-200/70">
            Testimonials
          </span>
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Trusted by recruiting teams
          </h2>
          <p className="max-w-2xl text-base text-slate-300">
            Hear how teams around the world are transforming hiring with Serin.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Card className="h-full">
                <p className="text-sm text-slate-200">“{item.quote}”</p>
                <div className="mt-4">
                  <p className="text-sm font-semibold text-white">{item.name}</p>
                  <p className="text-xs text-slate-400">{item.title}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
