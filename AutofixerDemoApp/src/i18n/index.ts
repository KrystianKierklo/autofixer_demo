import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import plCommon from "assets/locales/pl/common.json";
import enCommon from "assets/locales/en/common.json";
import plNavbar from "assets/locales/pl/navbar.json";
import enNavbar from "assets/locales/en/navbar.json";

import contentData from "api/contentData.json";

i18n.use(initReactI18next).init({
	resources: {
		pl: { common: plCommon, navbar: plNavbar },
		en: { common: enCommon, navbar: enNavbar },
	},
	lng: contentData.user_language,
	fallbackLng: "pl",
	defaultNS: "common",
	interpolation: {
		escapeValue: false,
	},
});

export default i18n;
