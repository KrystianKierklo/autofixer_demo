export const Routes = {
	WELCOME: "/",
	HOME: "/home",
} as const;

export type Route = (typeof Routes)[keyof typeof Routes];
