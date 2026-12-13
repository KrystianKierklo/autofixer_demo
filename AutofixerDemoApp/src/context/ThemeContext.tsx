import React, { createContext, useContext, useState } from "react";
import Colors, { ColorScheme, ThemeColors } from "constants/Colors";
import contentData from "api/contentData.json";

type ThemeContextValue = {
	scheme: ColorScheme;
	colors: ThemeColors;
	toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function resolveScheme(value: string): ColorScheme {
	return value === "dark" ? "dark" : "light";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
	const [scheme, setScheme] = useState<ColorScheme>(
		resolveScheme(contentData.user_theme),
	);

	const toggleTheme = () => {
		setScheme((prev) => (prev === "light" ? "dark" : "light"));
	};

	return (
		<ThemeContext.Provider
			value={{ scheme, colors: Colors[scheme], toggleTheme }}
		>
			{children}
		</ThemeContext.Provider>
	);
}

export function useTheme(): ThemeContextValue {
	const ctx = useContext(ThemeContext);
	if (!ctx) {
		throw new Error("useTheme must be used inside <ThemeProvider>");
	}
	return ctx;
}
