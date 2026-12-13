import { useState } from "react";
import {
	View,
	ScrollView,
	useWindowDimensions,
	Platform,
	NativeSyntheticEvent,
	NativeScrollEvent,
} from "react-native";
import * as Haptics from "expo-haptics";
import Animated, {
	useAnimatedStyle,
	withTiming,
} from "react-native-reanimated";

import { useTheme } from "hooks/useTheme";

import CarCard from "components/CarCard";

import { Car } from "types/Car";

import { createStyles } from "./cars-carousel-styles";

type AnimatedDotProps = {
	isActive: boolean;
	activeColor: string;
};

function AnimatedDot({ isActive, activeColor }: AnimatedDotProps) {
	const style = useAnimatedStyle(() => ({
		width: withTiming(isActive ? 20 : 8, { duration: 250 }),
		backgroundColor: withTiming(isActive ? activeColor : "rgba(0,0,0,0.2)", {
			duration: 250,
		}),
	}));
	return <Animated.View style={[dotStyle, style]} />;
}

const dotStyle = {
	height: 8,
	borderRadius: 4,
	marginHorizontal: 3,
};

type CarsCarouselProps = {
	cars: Car[];
	onCarSelect?: (car: Car, index: number) => void;
};

export default function CarsCarousel({ cars, onCarSelect }: CarsCarouselProps) {
	const { width } = useWindowDimensions();
	const { colors } = useTheme();
	const [activeIndex, setActiveIndex] = useState(0);

	const itemHeight = Math.round(width * 0.72);
	const styles = createStyles(colors, width, itemHeight);

	const handleScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
		const index = Math.round(e.nativeEvent.contentOffset.x / width);
		if (index !== activeIndex) {
			setActiveIndex(index);
			if (Platform.OS !== "web") {
				Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
			}
			onCarSelect?.(cars[index], index);
		}
	};

	if (cars.length === 0) return null;

	if (cars.length === 1) {
		return (
			<View style={styles.singleContainer}>
				<CarCard car={cars[0]} />
			</View>
		);
	}

	return (
		<View style={styles.container}>
			<ScrollView
				horizontal
				pagingEnabled
				showsHorizontalScrollIndicator={false}
				decelerationRate="fast"
				onMomentumScrollEnd={handleScrollEnd}
			>
				{cars.map((car) => (
					<View key={car.id} style={styles.pageItem}>
						<View style={styles.itemContainer}>
							<CarCard car={car} />
						</View>
					</View>
				))}
			</ScrollView>
			<View style={styles.dots}>
				{cars.map((_, i) => (
					<AnimatedDot
						key={i}
						isActive={i === activeIndex}
						activeColor={colors.button.primaryBg}
					/>
				))}
			</View>
		</View>
	);
}
