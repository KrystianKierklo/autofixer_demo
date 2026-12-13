import { View, Text, useWindowDimensions } from "react-native";
import { SymbolView } from "expo-symbols";

import { useTheme } from "hooks/useTheme";
import { useTranslation } from "hooks/useTranslation";
import { Spacing } from "constants/Sizes";
import { CarStatistics } from "types/Car";

import { createStyles } from "./car-stats-section-styles";

function formatNumber(n: number): string {
	return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
}

function formatDate(dateStr: string): string {
	const [year, month, day] = dateStr.split("-");
	return `${day}.${month}.${year}`;
}

function daysUntil(dateStr: string): number {
	const diff = new Date(dateStr).getTime() - Date.now();
	return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

type StatItem = {
	id: string;
	icon: string;
	unit: string;
	labelKey: string;
	getValue: (s: CarStatistics) => string;
	isUrgent: (s: CarStatistics) => boolean;
};

const STAT_ITEMS: StatItem[] = [
	{
		id: "mileage",
		icon: "gauge.medium",
		unit: "km",
		labelKey: "stats_mileage",
		getValue: (s) => formatNumber(s.current_mileage),
		isUrgent: () => false,
	},
	{
		id: "toService",
		icon: "wrench.fill",
		unit: "km",
		labelKey: "stats_to_service",
		getValue: (s) => formatNumber(s.next_service_mileage - s.current_mileage),
		isUrgent: (s) => s.next_service_mileage - s.current_mileage < 3000,
	},
	{
		id: "consumption",
		icon: "drop.fill",
		unit: "L/100",
		labelKey: "stats_consumption",
		getValue: (s) => s.average_consumption.toFixed(1).replace(".", ","),
		isUrgent: () => false,
	},
	{
		id: "fuelCost",
		icon: "fuelpump.fill",
		unit: "zł",
		labelKey: "stats_fuel_cost",
		getValue: (s) => formatNumber(s.fuel_cost),
		isUrgent: () => false,
	},
	{
		id: "insurance",
		icon: "shield.fill",
		unit: "",
		labelKey: "stats_insurance",
		getValue: (s) => formatDate(s.insurance_expiry_date),
		isUrgent: (s) => daysUntil(s.insurance_expiry_date) < 60,
	},
	{
		id: "maintenanceCost",
		icon: "banknote.fill",
		unit: "zł",
		labelKey: "stats_maintenance",
		getValue: (s) => formatNumber(s.maintenance_cost),
		isUrgent: () => false,
	},
];

type CarStatsSectionProps = {
	statistics: CarStatistics;
};

export default function CarStatsSection({ statistics }: CarStatsSectionProps) {
	const { colors } = useTheme();
	const { t } = useTranslation("common");
	const { width } = useWindowDimensions();
	const styles = createStyles(colors);

	const cardWidth = (width - Spacing.m * 2 - Spacing.s) / 2;

	return (
		<View style={styles.wrapper}>
			<View style={styles.sectionHeader}>
				<Text style={styles.sectionTitle}>{t("stats_title")}</Text>
			</View>

			<View style={styles.grid}>
				{STAT_ITEMS.map((item) => {
					const urgent = item.isUrgent(statistics);

					return (
						<View
							key={item.id}
							style={[
								styles.card,
								{ width: cardWidth },
								urgent && styles.cardUrgent,
							]}
						>
							<View style={styles.iconRow}>
								<SymbolView
									name={item.icon as any}
									size={22}
									tintColor={
										urgent ? colors.primaryColor : colors.textSecondary
									}
								/>
							</View>

							<View style={styles.valueRow}>
								<Text
									style={[styles.value, urgent && styles.valueUrgent]}
									numberOfLines={1}
									adjustsFontSizeToFit
								>
									{item.getValue(statistics)}
								</Text>
								{item.unit ? (
									<Text style={styles.unit}>{item.unit}</Text>
								) : null}
							</View>

							<Text style={styles.label}>{t(item.labelKey)}</Text>
						</View>
					);
				})}
			</View>
		</View>
	);
}
