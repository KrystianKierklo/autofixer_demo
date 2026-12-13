import { View, Text } from "react-native";
import { Image } from "expo-image";
import { useTheme } from "hooks/useTheme";
import { createStyles } from "./user-avatar-styles";

type UserAvatarProps = {
	userName: string;
	userAvatar?: string;
	size?: number;
};

function getInitials(name: string): string {
	const parts = name.trim().split(/\s+/);
	if (parts.length >= 2) {
		return (parts[0][0] + parts[1][0]).toUpperCase();
	}
	return parts[0].slice(0, 2).toUpperCase();
}

export default function UserAvatar({
	userName,
	userAvatar,
	size = 40,
}: UserAvatarProps) {
	const { colors } = useTheme();
	const styles = createStyles(colors, size);

	return (
		<View style={styles.container}>
			{userAvatar ? (
				<Image
					source={{ uri: userAvatar }}
					style={styles.image}
					contentFit="cover"
				/>
			) : (
				<Text style={styles.initials}>{getInitials(userName)}</Text>
			)}
		</View>
	);
}
