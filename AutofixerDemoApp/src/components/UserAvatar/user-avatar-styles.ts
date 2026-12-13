import { StyleSheet } from "react-native";
import { ThemeColors } from "constants/Colors";
import { FontSize, Radius } from "constants/Sizes";

export const createStyles = (colors: ThemeColors, size: number) => {
	const fontSize = size * 0.38;

	return StyleSheet.create({
		container: {
			width: size,
			height: size,
			borderRadius: Radius.full,
			backgroundColor: colors.avatar.bg,
			alignItems: "center",
			justifyContent: "center",
			overflow: "hidden",
		},
		initials: {
			fontSize,
			fontWeight: "600",
			color: colors.avatar.text,
			letterSpacing: 0.5,
		},
		image: {
			width: size,
			height: size,
			borderRadius: Radius.full,
		},
	});
};
