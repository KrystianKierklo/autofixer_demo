import { StyleSheet } from "react-native";
import { ThemeColors } from "constants/Colors";
import { FontSize, Radius, Spacing } from "constants/Sizes";

export const createStyles = (colors: ThemeColors) =>
	StyleSheet.create({
		wrapper: {
			paddingHorizontal: Spacing.m,
			paddingTop: Spacing.l,
			paddingBottom: Spacing.s,
		},
		sectionHeader: {
			flexDirection: "row",
			alignItems: "center",
			marginBottom: Spacing.m,
		},
		sectionTitle: {
			fontSize: FontSize.s,
			fontWeight: "600",
			color: colors.textSecondary,
			letterSpacing: 0.6,
			textTransform: "uppercase",
		},
		grid: {
			flexDirection: "row",
			flexWrap: "wrap",
			gap: Spacing.s,
		},
		card: {
			backgroundColor: colors.surface,
			borderRadius: Radius.m,
			borderWidth: 1,
			borderColor: colors.border,
			paddingHorizontal: Spacing.m,
			paddingVertical: Spacing.m,
		},
		cardUrgent: {
			borderColor: colors.primaryColor,
			borderWidth: 1.5,
		},
		iconRow: {
			marginBottom: Spacing.s,
		},
		valueRow: {
			flexDirection: "row",
			alignItems: "baseline",
			gap: 4,
			marginBottom: 4,
		},
		value: {
			fontSize: FontSize.xl,
			fontWeight: "800",
			color: colors.textPrimary,
		},
		valueUrgent: {
			color: colors.primaryColor,
		},
		unit: {
			fontSize: FontSize.s,
			fontWeight: "500",
			color: colors.textSecondary,
		},
		label: {
			fontSize: FontSize.s,
			color: colors.textSecondary,
			lineHeight: 18,
		},
	});
