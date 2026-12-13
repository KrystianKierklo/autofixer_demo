import { StyleSheet } from "react-native";
import { ThemeColors } from "constants/Colors";
import { FontSize, Radius, Spacing } from "constants/Sizes";

export const createStyles = (colors: ThemeColors) =>
	StyleSheet.create({
		wrapper: {
			alignItems: "center",
			paddingHorizontal: Spacing.m,
			paddingBottom: Spacing.xs,
		},
		bubble: {
			width: "85%",
			backgroundColor: colors.surface,
			borderRadius: Radius.xl,
			borderWidth: 1.5,
			borderColor: colors.primaryColor,
			paddingHorizontal: Spacing.m,
			paddingVertical: Spacing.m,
			shadowColor: "#000",
			shadowOffset: { width: 0, height: 4 },
			shadowOpacity: 0.12,
			shadowRadius: 12,
			elevation: 8,
		},
		header: {
			flexDirection: "row",
			alignItems: "center",
			marginBottom: Spacing.s,
		},
		title: {
			flex: 1,
			fontSize: FontSize.m,
			fontWeight: "700",
			color: colors.textPrimary,
		},
		closeButton: {
			width: 24,
			height: 24,
			borderRadius: Radius.full,
			backgroundColor: colors.border,
			alignItems: "center",
			justifyContent: "center",
		},
		closeText: {
			fontSize: FontSize.s,
			fontWeight: "700",
			color: colors.textSecondary,
			lineHeight: 16,
		},
		message: {
			fontSize: FontSize.s,
			color: colors.textSecondary,
			lineHeight: 19,
		},
		arrow: {
			width: 0,
			height: 0,
			borderLeftWidth: 10,
			borderRightWidth: 10,
			borderTopWidth: 10,
			borderLeftColor: "transparent",
			borderRightColor: "transparent",
			borderTopColor: colors.primaryColor,
		},
	});
