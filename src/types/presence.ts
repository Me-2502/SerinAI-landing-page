export type CursorPosition = {
	x: number;
	y: number;
};

export type Presence = {
	cursor: CursorPosition | null;
	color: string;
	name: string;
	lastActive: number;
};
