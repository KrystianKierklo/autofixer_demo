import { useState } from "react";

import { TabConfig, TabId, tabRegistry } from "./tabRegistry";
import { useTheme } from "hooks/useTheme";
import { useLanguage } from "context/LanguageContext";

export type ResolvedTab = TabConfig & {
	isActive: boolean;
	onPress: () => void;
};

interface TabRegistryOptions {
	onStatsPress?: () => void;
}

export function useTabRegistry(
	options: TabRegistryOptions = {},
): ResolvedTab[] {
	const [activeTabId, setActiveTabId] = useState<TabId>("home");

	const { toggleTheme } = useTheme();
	const { language, setLanguage } = useLanguage();

	const handleLanguageChange = () => {
		const newLanguage = language === "en" ? "pl" : "en";
		setLanguage(newLanguage);
	};

	const tabs: ResolvedTab[] = tabRegistry.map((tab) => ({
		...tab,
		isActive: tab.id === activeTabId,
		onPress: () => {
			switch (tab.id) {
				case "home":
					setActiveTabId("home");
					break;
				case "stats":
					options.onStatsPress?.();
					break;
				case "bot":
					setActiveTabId("bot");
					break;
				case "language":
					handleLanguageChange();
					break;
				case "theme":
					toggleTheme();
					break;
			}
		},
	}));

	return tabs;
}
