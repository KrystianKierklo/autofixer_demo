import { View, Text, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTheme } from "context/ThemeContext";
import { useTranslation } from "hooks/useTranslation";

import TopBar from "components/TopBar";
import CarsCarousel from "components/CarsCarousel";
import CarStatsSection from "components/CarStatsSection/CarStatsSection";
import NavbarContainer from "./Navbar";

import { Car } from "types/Car";
import { createStyles } from "./home-view-styles";

type HomeViewRenderProps = {
	userName: string;
	carList: Car[];
	selectedCar: Car;
	onCarSelect: (car: Car) => void;
};

export default function HomeViewRender({
	userName,
	carList,
	selectedCar,
	onCarSelect,
}: HomeViewRenderProps) {
	const { t } = useTranslation("common");
	const { colors } = useTheme();
	const insets = useSafeAreaInsets();
	const styles = createStyles(colors);

	return (
		<View style={styles.root}>
			<View style={{ paddingTop: insets.top }}>
				<TopBar />
			</View>

			<ScrollView
				style={styles.scroll}
				contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
				showsVerticalScrollIndicator={false}
			>
				<View style={styles.headerContainer}>
					<Text style={styles.headerTitle}>
						{t("welcome", { name: userName })}
					</Text>
					<Text style={styles.headerSubtitle}>{t("welcome_subtitle")}</Text>
				</View>

				<View style={{ marginTop: 20 }}>
					<CarsCarousel cars={carList} onCarSelect={onCarSelect} />
				</View>

				<CarStatsSection statistics={selectedCar.statistics} />
			</ScrollView>

			<NavbarContainer selectedCar={selectedCar} />
		</View>
	);
}
