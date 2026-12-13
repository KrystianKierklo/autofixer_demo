import { StyleSheet } from "react-native";
import { ThemeColors } from "constants/Colors";
import { Spacing, Radius, FontSize } from "constants/Sizes";

export type ButtonVariant = "primary" | "secondary" | "glass";

export const createStyles = (colors: ThemeColors, variant: ButtonVariant) => {
	const isPrimary = variant === "primary";
	const isSecondary = variant === "secondary";
	const isGlass = variant === "glass";

	return StyleSheet.create({
		container: {
			flexDirection: "row",
			alignItems: "center",
			justifyContent: "space-between",
			borderRadius: Radius.full,
			paddingVertical: Spacing.s,
			paddingHorizontal: Spacing.l,
			overflow: "hidden",
			...(!isGlass && {
				backgroundColor: isPrimary
					? colors.button.primaryBg
					: colors.button.secondaryBg,
				...(isSecondary && {
					borderWidth: 1,
					borderColor: colors.button.secondaryBorder,
				}),
			}),
		},
		label: {
			fontSize: FontSize.l,
			fontWeight: "600",
			color: isGlass
				? "#FFFFFF"
				: isPrimary
					? colors.button.primaryText
					: colors.button.secondaryText,
		},
		iconBadge: {
			width: 44,
			height: 44,
			borderRadius: Radius.full,
			backgroundColor: colors.button.primaryBg,
			alignItems: "center",
			justifyContent: "center",
		},
		pressed: {
			opacity: 0.75,
		},
		disabled: {
			opacity: 0.4,
		},
	});
};
