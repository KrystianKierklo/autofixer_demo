import { View } from "react-native";

import { useTheme } from "context/ThemeContext";

import contentData from "api/contentData.json";

import UserAvatar from "components/UserAvatar";

import AutofixerLogo from "assets/icons/auto-fixer-logo.svg";
import AutofixerLogoDark from "assets/icons/auto-fixer-logo-dark.svg";

import { createStyles } from "./top-bar-styles";

const TopBar = () => {
	const { scheme, colors } = useTheme();

	const styles = createStyles(colors);

	return (
		<View style={styles.topBar}>
			{scheme === "dark" ? (
				<AutofixerLogo width={120} height={45} />
			) : (
				<AutofixerLogoDark width={120} height={45} />
			)}
			<UserAvatar userName={contentData.user_name} size={45} />
		</View>
	);
};

export default TopBar;
