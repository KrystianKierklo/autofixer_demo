import React, { createContext, useContext, useState } from "react";
import i18n from "i18n";

export type SupportedLanguage = "pl" | "en";

type LanguageContextValue = {
	language: SupportedLanguage;
	setLanguage: (lang: SupportedLanguage) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function resolveLanguage(value: string): SupportedLanguage {
	return value === "en" ? "en" : "pl";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
	const [language, setLanguageState] = useState<SupportedLanguage>(
		resolveLanguage(i18n.language),
	);

	const setLanguage = (lang: SupportedLanguage) => {
		i18n.changeLanguage(lang);
		setLanguageState(lang);
	};

	return (
		<LanguageContext.Provider value={{ language, setLanguage }}>
			{children}
		</LanguageContext.Provider>
	);
}

export function useLanguage(): LanguageContextValue {
	const ctx = useContext(LanguageContext);
	if (!ctx) {
		throw new Error("useLanguage must be used inside <LanguageProvider>");
	}
	return ctx;
}
