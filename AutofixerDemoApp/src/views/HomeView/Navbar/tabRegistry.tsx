import React from "react";
import { Image } from "expo-image";
import { SymbolView } from "expo-symbols";

export type TabId = "home" | "stats" | "bot" | "language" | "theme";

export type TabConfig = {
	id: TabId;
	labelKey: string;
	renderIcon: (color: string) => React.ReactNode;
	isSpecial?: boolean;
};

const ICON_SIZE = 22;

export const tabRegistry: TabConfig[] = [
	{
		id: "home",
		labelKey: "home",
		renderIcon: (color) => (
			<SymbolView name="house.fill" size={ICON_SIZE} tintColor={color} />
		),
	},
	{
		id: "stats",
		labelKey: "stats",
		renderIcon: (color) => (
			<SymbolView
				name="chart.line.uptrend.xyaxis"
				size={ICON_SIZE}
				tintColor={color}
			/>
		),
	},
	{
		id: "bot",
		labelKey: "",
		isSpecial: true,
		renderIcon: (_color) => (
			<Image
				source={require("../../../assets/icons/icn-bot.png")}
				style={{ width: 64, height: 64 }}
				contentFit="contain"
			/>
		),
	},
	{
		id: "language",
		labelKey: "language",
		renderIcon: (color) => (
			<SymbolView name="globe" size={ICON_SIZE} tintColor={color} />
		),
	},
	{
		id: "theme",
		labelKey: "theme",
		renderIcon: (color) => (
			<SymbolView
				name="circle.lefthalf.filled"
				size={ICON_SIZE}
				tintColor={color}
			/>
		),
	},
];
