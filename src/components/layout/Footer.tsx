import {
	SERIN_DOCS_URL,
	SERIN_INSTAGRAM_URL,
	SERIN_SIGNUP_URL,
	SERIN_URL,
	SERIN_X_URL,
} from "@/lib/constants";

export default function Footer() {
	return (
		<footer className="px-6 pb-14 pt-8 sm:px-10 lg:px-16">
			<div className="mx-auto max-w-6xl border-t border-white/10 pt-8 text-sm text-slate-400">
				<div className="grid gap-8 md:grid-cols-[1.3fr_2fr]">
					<div>
						<p className="text-white">Serin</p>
						<p className="mt-2 max-w-sm text-xs text-slate-400">
							Connecting talent with the opportunities they deserve.
						</p>
						<p className="mt-6 text-xs text-slate-500">
							©2025 Serin. All rights reserved.
						</p>
					</div>
					<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
						<div className="space-y-3">
							<p className="text-xs uppercase tracking-[0.3em] text-slate-300">
								Product
							</p>
							<a
								href={`${SERIN_URL}#features`}
								target="_blank"
								rel="noreferrer"
								className="block text-xs hover:text-white"
							>
								Features
							</a>
							<a
								href={`${SERIN_URL}#pricing`}
								target="_blank"
								rel="noreferrer"
								className="block text-xs hover:text-white"
							>
								Pricing
							</a>
						</div>
						<div className="space-y-3">
							<p className="text-xs uppercase tracking-[0.3em] text-slate-300">
								Company
							</p>
							<a
								href={`${SERIN_URL}#about`}
								target="_blank"
								rel="noreferrer"
								className="block text-xs hover:text-white"
							>
								About
							</a>
							<a
								href={`${SERIN_URL}#contact`}
								target="_blank"
								rel="noreferrer"
								className="block text-xs hover:text-white"
							>
								Contact
							</a>
						</div>
						<div className="space-y-3">
							<p className="text-xs uppercase tracking-[0.3em] text-slate-300">
								Resources
							</p>
							<a
								href={SERIN_DOCS_URL}
								target="_blank"
								rel="noreferrer"
								className="block text-xs hover:text-white"
							>
								Documentation
							</a>
							<a
								href={SERIN_SIGNUP_URL}
								target="_blank"
								rel="noreferrer"
								className="block text-xs hover:text-white"
							>
								Sign-Up
							</a>
						</div>
						<div className="space-y-3">
							<p className="text-xs uppercase tracking-[0.3em] text-slate-300">
								Connect
							</p>
							<a
								href={SERIN_INSTAGRAM_URL}
								target="_blank"
								rel="noreferrer"
								className="block text-xs hover:text-white"
							>
								Instagram
							</a>
							<a
								href={SERIN_X_URL}
								target="_blank"
								rel="noreferrer"
								className="block text-xs hover:text-white"
							>
								X
							</a>
							<span className="block text-xs text-slate-500">YouTube</span>
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
}
