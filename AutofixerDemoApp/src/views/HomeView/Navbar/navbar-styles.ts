import { StyleSheet } from "react-native";
import { ThemeColors } from "constants/Colors";
import { FontSize, Radius, Spacing } from "constants/Sizes";

export const createStyles = (colors: ThemeColors) =>
	StyleSheet.create({
		wrapper: {
			backgroundColor: colors.primaryColor,
			borderTopLeftRadius: Radius.xl,
			borderTopRightRadius: Radius.xl,
			overflow: "visible",
		},
		container: {
			flexDirection: "row",
			alignItems: "flex-end",
			backgroundColor: colors.surface,
			borderTopLeftRadius: Radius.xl,
			borderTopRightRadius: Radius.xl,
			marginTop: 2,
			paddingHorizontal: Spacing.xs,
			paddingTop: Spacing.s,
			overflow: "visible",
		},
		tab: {
			flex: 1,
			alignItems: "center",
			justifyContent: "flex-end",
			gap: Spacing.xs,
			paddingBottom: Spacing.s,
		},
		label: {
			fontSize: FontSize.xs,
			fontWeight: "500",
		},
		specialTab: {
			flex: 1,
			alignItems: "center",
			justifyContent: "flex-end",
			paddingBottom: Spacing.s,
			marginTop: -Spacing.xl,
		},
		specialIconContainer: {
			width: 56,
			height: 56,
			borderRadius: Radius.full,
			backgroundColor: colors.primaryColor,
			alignItems: "center",
			justifyContent: "center",
			shadowColor: colors.primaryColor,
			shadowOffset: { width: 0, height: 4 },
			shadowOpacity: 0.4,
			shadowRadius: 10,
			elevation: 8,
		},
		specialLabel: {
			fontSize: FontSize.xs,
			fontWeight: "600",
			color: colors.primaryColor,
		},
	});
