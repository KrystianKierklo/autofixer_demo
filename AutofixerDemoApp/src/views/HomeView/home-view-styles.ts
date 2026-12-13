import { StyleSheet } from "react-native";
import { ThemeColors } from "constants/Colors";
import { FontSize, Spacing } from "constants/Sizes";

export const createStyles = (colors: ThemeColors) =>
	StyleSheet.create({
		root: {
			flex: 1,
			backgroundColor: colors.mainBg,
		},
		scroll: {
			flex: 1,
		},
		headerContainer: {
			paddingHorizontal: Spacing.m,
			marginTop: Spacing.l,
			gap: Spacing.xs,
		},
		headerTitle: {
			fontSize: FontSize.xxl,
			fontWeight: "800",
			color: colors.textPrimary,
		},
		headerSubtitle: {
			fontSize: FontSize.m,
			fontWeight: "400",
			color: colors.textSecondary,
		},
	});
