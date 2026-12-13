import { useRef, useCallback, useState } from "react";
import { View } from "react-native";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import * as Haptics from "expo-haptics";

import { useTabRegistry } from "./useTabRegistry";

import { Spacing } from "constants/Sizes";

import ChartsSheet from "components/ChartsSheet/ChartsSheet";
import FixiBubble from "components/FixiBubble/FixiBubble";
import NavbarRender from "./NavbarRender";

import { Car } from "types/Car";

const BOT_BUTTON_CLEARANCE = Spacing.xl;

type NavbarContainerProps = {
	selectedCar: Car;
};

export default function NavbarContainer({ selectedCar }: NavbarContainerProps) {
	const [navHeight, setNavHeight] = useState(0);
	const chartsSheetRef = useRef<BottomSheetModal>(null);

	const handleStatsPress = useCallback(() => {
		chartsSheetRef.current?.present();
		Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
	}, []);

	const tabs = useTabRegistry({ onStatsPress: handleStatsPress });

	return (
		<View
			onLayout={(e) => setNavHeight(e.nativeEvent.layout.height)}
			style={{ overflow: "visible" }}
		>
			<ChartsSheet ref={chartsSheetRef} car={selectedCar} />
			<NavbarRender tabs={tabs} />

			{navHeight > 0 && (
				<View
					style={{
						position: "absolute",
						bottom: navHeight + BOT_BUTTON_CLEARANCE,
						left: 0,
						right: 0,
						alignItems: "center",
						pointerEvents: "box-none",
					}}
					pointerEvents="box-none"
				>
					<FixiBubble />
				</View>
			)}
		</View>
	);
}
