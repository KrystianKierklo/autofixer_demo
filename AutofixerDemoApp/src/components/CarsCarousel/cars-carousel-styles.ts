import { StyleSheet } from "react-native";
import { ThemeColors } from "constants/Colors";
import { Radius, Spacing } from "constants/Sizes";

export const createStyles = (
	colors: ThemeColors,
	screenWidth: number,
	itemHeight: number,
) => {
	const imageWidth = screenWidth - Spacing.s * 2;

	return StyleSheet.create({
		container: {
			alignItems: "center",
		},
		pageItem: {
			width: screenWidth,
			height: itemHeight,
			alignItems: "center",
			justifyContent: "center",
		},
		itemContainer: {
			width: imageWidth,
			height: itemHeight,
			borderRadius: Radius.l,
			overflow: "hidden",
		},
		singleContainer: {
			width: imageWidth,
			height: Math.round(imageWidth * 0.72),
			borderRadius: Radius.l,
			overflow: "hidden",
			alignSelf: "center",
		},
		dots: {
			flexDirection: "row",
			alignItems: "center",
			justifyContent: "center",
			marginTop: Spacing.m,
		},
	});
};
