export const REACTION_EMOJIS = {
	fire: "🔥",
	rocket: "🚀",
	bolt: "⚡",
	eyes: "👀",
} as const;

export type ReactionKey = keyof typeof REACTION_EMOJIS;

export const SECTION_LABELS = {
	hero: "Hero",
	features: "Features",
	pricing: "Pricing",
	contact: "Contact",
} as const;

export type SectionKey = keyof typeof SECTION_LABELS;

export const REACTION_COOLDOWN_MS = 800;
export const BOOST_COOLDOWN_MS = 1200;
export const CURSOR_IDLE_MS = 4500;
export const MAX_VISIBLE_CURSORS = 15;
export const SERIN_URL = "https://www.serin-ai.com";
export const SERIN_SIGNUP_URL = "https://www.serin-ai.com/signup";
export const SERIN_DOCS_URL = "https://docs.serin-ai.com";
export const SERIN_INSTAGRAM_URL = "https://www.instagram.com/serin_ai_/";
export const SERIN_X_URL = "https://x.com/Serin_ai_";
export const SERIN_CONTACT_EMAIL = "connect@serin-ai.com";
