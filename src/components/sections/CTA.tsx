"use client";

import { motion } from "framer-motion";
import { buttonClassNames } from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { useActivityFeed } from "@/hooks/useActivityFeed";
import { useSectionEngagement } from "@/hooks/useSectionEngagement";
import { SERIN_SIGNUP_URL } from "@/lib/constants";

export default function CTA() {
	const { addActivity } = useActivityFeed();
	const { increment } = useSectionEngagement();

	return (
		<section id="contact" className="relative px-6 pb-24 sm:px-10 lg:px-16">
			<div className="mx-auto max-w-6xl">
				<div
					aria-hidden
					className="mb-6 h-px w-24 bg-gradient-to-r from-cyan-400/60 via-blue-500/40 to-transparent"
				/>
				<Card className="relative overflow-hidden">
					<motion.div
						className="pointer-events-none absolute inset-0"
						initial={{ opacity: 0 }}
						whileInView={{ opacity: 1 }}
						viewport={{ once: true }}
					>
						<div className="absolute left-0 top-0 h-40 w-40 rounded-full bg-cyan-500/20 blur-3xl" />
						<div className="absolute bottom-0 right-0 h-40 w-40 rounded-full bg-blue-500/20 blur-3xl" />
					</motion.div>
					<div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
						<div>
							<h2 className="text-2xl font-semibold text-white sm:text-3xl">
								Ready to see Serin in action?
							</h2>
							<p className="mt-2 max-w-xl text-sm text-slate-300">
								Join the private beta and experience realtime collaboration across
								the entire hiring workflow.
							</p>
						</div>
						<div className="flex flex-wrap gap-3">
							<a
								href={SERIN_SIGNUP_URL}
								target="_blank"
								rel="noreferrer"
								onClick={() => {
									increment("pricing");
									addActivity({
										message: "clicked Sign-Up",
										kind: "click",
									});
								}}
								className={buttonClassNames({ variant: "primary" })}
							>
								Get Started
							</a>
							<a
								href={SERIN_SIGNUP_URL}
								target="_blank"
								rel="noreferrer"
								onClick={() => {
									increment("contact");
									addActivity({
										message: "clicked Begin",
										kind: "click",
									});
								}}
								className={buttonClassNames({ variant: "outline" })}
							>
								Begin
							</a>
						</div>
					</div>
				</Card>
			</div>
		</section>
	);
}
