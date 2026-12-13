import { View, Text } from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";

import { Car } from "types/Car";

import { styles } from "./car-card-styles";

type CarCardProps = {
	car: Car;
};

export default function CarCard({ car }: CarCardProps) {
	return (
		<View style={styles.container}>
			<Image
				source={{ uri: car.imageUrl }}
				style={styles.image}
				contentFit="cover"
			/>

			<LinearGradient
				colors={["rgba(0,0,0,0.05)", "rgba(0,0,0,0.85)"]}
				start={{ x: 0, y: 0 }}
				end={{ x: 0, y: 1 }}
				style={styles.gradient}
			/>

			<View style={styles.overlay}>
				<View style={styles.topRow}>
					<View style={styles.badge}>
						<Text style={styles.badgeText}>{car.registration_number}</Text>
					</View>
				</View>

				<View style={styles.bottomGroup}>
					<Text style={styles.carName}>
						{car.brand} {car.model}
					</Text>
					<Text style={styles.carInfo}>
						{car.engine_version} · {car.production_year}
					</Text>
				</View>
			</View>
		</View>
	);
}
