import { StyleSheet } from "react-native";
import { ThemeColors } from "constants/Colors";
import { FontSize, Radius, Spacing } from "constants/Sizes";

export const createStyles = (colors: ThemeColors) =>
	StyleSheet.create({
		content: {
			paddingBottom: Spacing.xxl,
		},
		sheetHeader: {
			paddingHorizontal: Spacing.m,
			paddingTop: Spacing.m,
			paddingBottom: Spacing.l,
		},
		sheetTitle: {
			fontSize: FontSize.xl,
			fontWeight: "800",
			color: colors.textPrimary,
		},
		sheetSubtitle: {
			fontSize: FontSize.s,
			color: colors.textSecondary,
			marginTop: 2,
		},
		section: {
			paddingHorizontal: Spacing.m,
			paddingBottom: Spacing.l,
		},
		sectionLabelRow: {
			flexDirection: "row",
			alignItems: "baseline",
			justifyContent: "space-between",
			marginBottom: Spacing.m,
		},
		sectionLabel: {
			fontSize: FontSize.xs,
			fontWeight: "600",
			color: colors.textSecondary,
			letterSpacing: 0.6,
			textTransform: "uppercase",
		},
		sectionUnit: {
			fontSize: FontSize.xs,
			color: colors.textSecondary,
			opacity: 0.7,
		},
		chartCard: {
			backgroundColor: colors.surface,
			borderRadius: Radius.l,
			borderWidth: 1,
			borderColor: colors.border,
			paddingTop: Spacing.m,
			paddingBottom: Spacing.s,
			overflow: "hidden",
		},
		divider: {
			height: 1,
			backgroundColor: colors.border,
			marginHorizontal: Spacing.m,
			marginBottom: Spacing.l,
		},
		legend: {
			flexDirection: "row",
			gap: Spacing.m,
			paddingHorizontal: Spacing.m,
			paddingTop: Spacing.s,
		},
		legendItem: {
			flexDirection: "row",
			alignItems: "center",
			gap: Spacing.xs,
		},
		legendDot: {
			width: 8,
			height: 8,
			borderRadius: 4,
		},
		legendLabel: {
			fontSize: FontSize.xs,
			color: colors.textSecondary,
		},
	});
