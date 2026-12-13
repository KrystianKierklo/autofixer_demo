import React from "react";
import { Pressable, Text, View, StyleProp, ViewStyle } from "react-native";
import { GlassView } from "expo-glass-effect";

import { useTheme } from "hooks/useTheme";

import { createStyles, ButtonVariant } from "./universal-button-styles";

type UniversalButtonProps = {
	label?: string;
	icon?: React.ReactNode;
	variant?: ButtonVariant;
	iconBadge?: boolean;
	disabled?: boolean;
	style?: StyleProp<ViewStyle>;
	onPress: () => void;
};

export default function UniversalButton({
	label,
	icon,
	variant = "primary",
	iconBadge = false,
	disabled = false,
	style,
	onPress,
}: UniversalButtonProps) {
	const { colors, scheme } = useTheme();
	const styles = createStyles(colors, variant);

	const iconElement = icon ? (
		iconBadge ? (
			<View style={styles.iconBadge}>{icon}</View>
		) : (
			icon
		)
	) : null;

	if (variant === "glass") {
		return (
			<Pressable
				style={({ pressed }) => [
					pressed && styles.pressed,
					disabled && styles.disabled,
					style,
				]}
				onPress={onPress}
				disabled={disabled}
			>
				<GlassView
					style={styles.container}
					colorScheme={scheme}
					glassEffectStyle="regular"
				>
					{label && <Text style={styles.label}>{label}</Text>}
					{iconElement}
				</GlassView>
			</Pressable>
		);
	}

	return (
		<Pressable
			style={({ pressed }) => [
				styles.container,
				pressed && styles.pressed,
				disabled && styles.disabled,
				style,
			]}
			onPress={onPress}
			disabled={disabled}
		>
			{label && <Text style={styles.label}>{label}</Text>}
			{iconElement}
		</Pressable>
	);
}
