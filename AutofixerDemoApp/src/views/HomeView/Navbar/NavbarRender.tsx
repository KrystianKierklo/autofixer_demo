import { View, Text, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTheme } from "hooks/useTheme";
import { useTranslation } from "hooks/useTranslation";

import { ResolvedTab } from "./useTabRegistry";
import { createStyles } from "./navbar-styles";

type NavbarRenderProps = {
	tabs: ResolvedTab[];
};

export default function NavbarRender({ tabs }: NavbarRenderProps) {
	const { colors } = useTheme();
	const { t } = useTranslation("navbar");
	const insets = useSafeAreaInsets();
	const styles = createStyles(colors);

	return (
		<View style={styles.wrapper}>
			<View style={[styles.container, { paddingBottom: insets.bottom }]}>
				{tabs.map((tab) => {
					const isActive = tab.isActive;
					const color = isActive ? colors.primaryColor : colors.textSecondary;

					if (tab.isSpecial) {
						return (
							<Pressable
								key={tab.id}
								style={styles.specialTab}
								onPress={tab.onPress}
							>
								<View style={styles.specialIconContainer}>
									{tab.renderIcon(color)}
								</View>
								<Text style={styles.specialLabel}>{t(tab.labelKey)}</Text>
							</Pressable>
						);
					}

					return (
						<Pressable key={tab.id} style={styles.tab} onPress={tab.onPress}>
							{tab.renderIcon(color)}
							<Text style={[styles.label, { color }]}>{t(tab.labelKey)}</Text>
						</Pressable>
					);
				})}
			</View>
		</View>
	);
}
