import React, { useState, useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import { FontSize, Spacing, Radius } from "constants/Sizes";

type AnimatedTaglineProps = {
	phrases: string[];
	interval?: number;
};

export default function AnimatedTagline({
	phrases,
	interval = 3000,
}: AnimatedTaglineProps) {
	const [index, setIndex] = useState(0);

	useEffect(() => {
		const timer = setInterval(() => {
			setIndex((prev) => (prev + 1) % phrases.length);
		}, interval);
		return () => clearInterval(timer);
	}, [phrases.length, interval]);

	return (
		<View style={styles.wrapper}>
			<Animated.Text
				key={index}
				entering={FadeIn.duration(600)}
				exiting={FadeOut.duration(400)}
				style={styles.text}
			>
				{phrases[index]}
			</Animated.Text>
		</View>
	);
}

const styles = StyleSheet.create({
	wrapper: {
		width: "100%",
		alignSelf: "flex-start",
		backgroundColor: "rgba(0, 0, 0, 0.35)",
		paddingVertical: Spacing.s,
		paddingHorizontal: Spacing.m,
		borderRadius: Radius.m,
		overflow: "hidden",
	},
	text: {
		fontSize: FontSize.xl,
		fontWeight: "300",
		color: "#FFFFFF",
		letterSpacing: 0.5,
	},
});
