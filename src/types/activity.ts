export type ActivityKind =
	| "boost"
	| "reaction"
	| "view"
	| "click"
	| "presence";

export type ActivityItem = {
	id: string;
	message: string;
	timestamp: number;
	kind: ActivityKind;
	actor?: string;
};
