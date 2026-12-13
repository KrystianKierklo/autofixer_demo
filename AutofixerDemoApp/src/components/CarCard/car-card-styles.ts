import { StyleSheet } from "react-native";
import { FontSize, Radius, Spacing } from "constants/Sizes";

export const styles = StyleSheet.create({
	container: {
		width: "100%",
		height: "100%",
	},
	image: {
		width: "100%",
		height: "100%",
	},
	gradient: {
		...StyleSheet.absoluteFill,
	},
	overlay: {
		...StyleSheet.absoluteFill,
		padding: Spacing.m,
		justifyContent: "space-between",
	},
	topRow: {
		flexDirection: "row",
		justifyContent: "flex-end",
	},
	badge: {
		backgroundColor: "rgba(0, 0, 0, 0.5)",
		borderRadius: Radius.m,
		borderWidth: 1,
		borderColor: "rgba(255, 255, 255, 0.2)",
		paddingVertical: Spacing.xs,
		paddingHorizontal: Spacing.s,
	},
	badgeText: {
		fontSize: FontSize.s,
		fontWeight: "600",
		color: "#FFFFFF",
		letterSpacing: 1.5,
	},
	bottomGroup: {
		gap: Spacing.xs,
	},
	carName: {
		fontSize: FontSize.xxl,
		fontWeight: "700",
		color: "#FFFFFF",
		letterSpacing: 0.3,
	},
	carInfo: {
		fontSize: FontSize.m,
		fontWeight: "400",
		color: "rgba(255, 255, 255, 0.75)",
		letterSpacing: 0.5,
	},
});
