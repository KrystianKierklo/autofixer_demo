import { StyleSheet } from "react-native";
import { ThemeColors } from "constants/Colors";
import { Spacing } from "constants/Sizes";

export const createStyles = (colors: ThemeColors) => {
	return StyleSheet.create({
		topBar: {
			flexDirection: "row",
			alignItems: "center",
			justifyContent: "space-between",
			paddingVertical: Spacing.s,
			paddingTop: 0,
			paddingHorizontal: Spacing.m,
			backgroundColor: colors.mainBg,
			borderBottomWidth: 1,
			borderBottomColor: colors.primaryColor,
		},
	});
};
// 