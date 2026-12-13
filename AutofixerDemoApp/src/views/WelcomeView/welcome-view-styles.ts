import { StyleSheet } from "react-native";
import { Spacing } from "constants/Sizes";

export const createStyles = () => {
	return StyleSheet.create({
		container: {
			flex: 1,
			padding: Spacing.m,
		},
		contentWrapper: {
			paddingBottom: Spacing.m,
			flex: 1,
			justifyContent: "space-between",
			alignItems: "center",
		},
		bottomGroup: {
			width: "100%",
			gap: Spacing.l,
		},
		startButton: {
			width: "100%",
		},
	});
};
