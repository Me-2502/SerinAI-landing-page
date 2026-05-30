"use client";

import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import { useActivityFeed } from "@/hooks/useActivityFeed";
import { useSectionEngagement } from "@/hooks/useSectionEngagement";

const FEATURES = [
	{
		title: "AI-Powered Job Creation",
		description:
			"Draft role descriptions in seconds with AI assistance tuned to the skills you actually need.",
	},
	{
		title: "Live AI Interviews",
		description:
			"Run video interviews with voice detection, recordings, and instant transcripts for faster decisions.",
	},
	{
		title: "Smart Application Tracking",
		description:
			"Move candidates through a visual pipeline, collaborate in real time, and keep hiring aligned.",
	},
	{
		title: "Data-Driven Insights",
		description:
			"Turn recruiting data into actionable intelligence with dashboards that reveal what matters most.",
	},
];

export default function Features() {
	const { addActivity } = useActivityFeed();
	const { increment } = useSectionEngagement();

	const handleInteraction = () => {
		increment("features");
		addActivity({ message: "viewed Features", kind: "view" });
	};

	return (
		<section
			id="features"
			className="relative px-6 pb-24 pt-12 sm:px-10 lg:px-16"
			onMouseEnter={handleInteraction}
		>
			<div className="mx-auto max-w-6xl">
				<div
					aria-hidden
					className="mb-6 h-px w-24 bg-gradient-to-r from-cyan-400/60 via-blue-500/40 to-transparent"
				/>
				<div className="flex flex-col gap-4">
					<span className="text-xs uppercase tracking-[0.4em] text-cyan-200/70">
						Features
					</span>
					<h2 className="text-3xl font-semibold text-white sm:text-4xl">
						Why teams choose Serin
					</h2>
					<p className="max-w-2xl text-base text-slate-300">
						Serin brings intelligent automation to every hiring step, without
						sacrificing the human touch.
					</p>
				</div>
				<div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
					{FEATURES.map((feature, index) => (
						<motion.div
							key={feature.title}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.4, delay: index * 0.05 }}
						>
							<Card className="group h-full transition duration-300 hover:border-cyan-400/40 hover:bg-white/10">
								<h3 className="text-lg font-semibold text-white">
									{feature.title}
								</h3>
								<p className="mt-3 text-sm text-slate-300">
									{feature.description}
								</p>
								<motion.div
									className="mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-cyan-400/60 to-blue-500/20"
									initial={{ width: 40 }}
									whileHover={{ width: 72 }}
								/>
							</Card>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
