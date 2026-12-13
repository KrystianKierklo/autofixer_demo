import { useState } from "react";
import { View, Text, Pressable } from "react-native";
import Animated, { FadeInDown, FadeOutDown } from "react-native-reanimated";

import { useTheme } from "hooks/useTheme";
import { useTranslation } from "hooks/useTranslation";

import { createStyles } from "./fixi-bubble-styles";

export default function FixiBubble() {
	const [visible, setVisible] = useState(true);
	const { colors } = useTheme();
	const { t } = useTranslation("common");
	const styles = createStyles(colors);

	if (!visible) return null;

	return (
		<Animated.View
			entering={FadeInDown.duration(400).springify()}
			exiting={FadeOutDown.duration(250)}
			style={styles.wrapper}
		>
			<View style={styles.bubble}>
				<View style={styles.header}>
					<Text style={styles.title}>{t("fixi_title")}</Text>
					<Pressable
						style={styles.closeButton}
						onPress={() => setVisible(false)}
						hitSlop={8}
					>
						<Text style={styles.closeText}>✕</Text>
					</Pressable>
				</View>

				<Text style={styles.message}>{t("fixi_message")}</Text>
			</View>

			<View style={styles.arrow} />
		</Animated.View>
	);
}
