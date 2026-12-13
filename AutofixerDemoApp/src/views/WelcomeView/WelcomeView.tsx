import { View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { VideoView, useVideoPlayer } from "expo-video";
import { useTranslation } from "hooks/useTranslation";
import { Routes } from "constants/Routes";

import UniversalButton from "components/UniversalButton";
import AnimatedTagline from "components/AnimatedTagline";

import AutoFixerLogo from "assets/icons/auto-fixer-logo.svg";
import RacingIcon from "assets/icons/icn-racing.svg";

import { createStyles } from "./welcome-view-styles";

const videoSource = require("./bmw.mp4");

export default function WelcomeView() {
	const router = useRouter();
	const { t } = useTranslation("common");

	const styles = createStyles();

	const player = useVideoPlayer(videoSource, (p) => {
		p.loop = true;
		p.muted = true;
		p.play();
	});

	return (
		<View style={StyleSheet.absoluteFill}>
			<VideoView
				player={player}
				style={StyleSheet.absoluteFill}
				contentFit="cover"
				nativeControls={false}
			/>
			<SafeAreaView style={styles.container}>
				<View style={styles.contentWrapper}>
					<AutoFixerLogo width={300} height={300} />
					<View style={styles.bottomGroup}>
						<AnimatedTagline
							phrases={t("taglines", { returnObjects: true }) as string[]}
						/>
						<UniversalButton
							label={t("lets_go")}
							icon={<RacingIcon width={32} height={32} />}
							variant="glass"
							iconBadge
							style={styles.startButton}
							onPress={() => router.push(Routes.HOME)}
						/>
					</View>
				</View>
			</SafeAreaView>
		</View>
	);
}
