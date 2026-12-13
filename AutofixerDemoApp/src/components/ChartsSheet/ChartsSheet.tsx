import { forwardRef, useMemo } from "react";
import { View, Text, useWindowDimensions } from "react-native";
import { BarChart, LineChart } from "react-native-gifted-charts";
import { BottomSheetModal, BottomSheetScrollView } from "@gorhom/bottom-sheet";
import * as Haptics from "expo-haptics";

import { useTheme } from "hooks/useTheme";
import { useTranslation } from "hooks/useTranslation";
import { Radius, Spacing } from "constants/Sizes";
import { Car } from "types/Car";

import { createStyles } from "./charts-sheet-styles";

function getMonthIndex(monthStr: string): number {
	return parseInt(monthStr.split("-")[1], 10) - 1;
}

function avg(values: number[]): number {
	return values.reduce((a, b) => a + b, 0) / values.length;
}

type ChartsSheetProps = { car: Car };

const ChartsSheet = forwardRef<BottomSheetModal, ChartsSheetProps>(
	({ car }, ref) => {
		const { colors } = useTheme();
		const { t } = useTranslation("common");
		const { width } = useWindowDimensions();
		const styles = createStyles(colors);
		const monthLabels = t("month_labels", { returnObjects: true }) as string[];

		const snapPoints = useMemo(() => ["55%", "92%"], []);
		const chartWidth = width - Spacing.m * 4;
		const monthly = car.monthly_statistics;

		const kmDeltas = useMemo(
			() =>
				monthly.map((m, i) =>
					i === 0
						? monthly[1]?.mileage - m.mileage
						: m.mileage - monthly[i - 1].mileage,
				),
			[monthly],
		);

		const kmData = useMemo(
			() =>
				monthly.map((m, i) => ({
					value: kmDeltas[i],
					label: monthLabels[getMonthIndex(m.month)],
					frontColor: colors.primaryColor,
				})),
			[monthly, kmDeltas, colors.primaryColor, monthLabels],
		);

		const consumptionData = useMemo(
			() =>
				monthly.map((m) => ({
					value: m.average_consumption,
					label: monthLabels[getMonthIndex(m.month)],
				})),
			[monthly, monthLabels],
		);

		const costData = useMemo(
			() =>
				monthly.map((m) => ({
					stacks: [
						{
							value: m.fuel_cost,
							color: colors.primaryColor,
						},
						{
							value: m.maintenance_cost,
							color: "#64B5F6",
							borderTopLeftRadius: m.maintenance_cost > 0 ? 4 : 0,
							borderTopRightRadius: m.maintenance_cost > 0 ? 4 : 0,
						},
					],
					label: monthLabels[getMonthIndex(m.month)],
				})),
			[monthly, colors.primaryColor, monthLabels],
		);

		const avgKm = useMemo(() => Math.round(avg(kmDeltas)), [kmDeltas]);
		const avgConsumption = useMemo(
			() =>
				parseFloat(avg(monthly.map((m) => m.average_consumption)).toFixed(1)),
			[monthly],
		);
		const avgCost = useMemo(
			() =>
				Math.round(avg(monthly.map((m) => m.fuel_cost + m.maintenance_cost))),
			[monthly],
		);

		const axisTextStyle = { color: colors.textSecondary, fontSize: 10 };
		const avgLabel = t("chart_avg");

		const refLineConfig = (avgValue: number) => ({
			thickness: 1.5,
			color: colors.primaryColor,
			type: "dashed",
			dashWidth: 5,
			dashGap: 5,
			labelText: `${avgLabel} ${avgValue}`,
			labelTextStyle: {
				color: colors.primaryColor,
				fontSize: 9,
				fontWeight: "600" as const,
			},
			zIndex: 0,
		});

		const sharedBarProps = {
			yAxisTextStyle: axisTextStyle,
			xAxisLabelTextStyle: axisTextStyle,
			hideRules: false,
			rulesType: "dashed" as const,
			rulesColor: colors.border,
			dashWidth: 4,
			dashGap: 6,
			noOfSections: 5,
			yAxisThickness: 0,
			xAxisThickness: 1,
			xAxisColor: colors.border,
			showXAxisIndices: true,
			xAxisIndicesHeight: 4,
			xAxisIndicesWidth: 1,
			xAxisIndicesColor: colors.border,
			isAnimated: true,
			animationDuration: 650,
			barWidth: 18,
			barBorderRadius: 4,
			spacing: 14,
			initialSpacing: 10,
			endSpacing: 10,
		};

		const handleChange = (index: number) => {
			if (index === -1) {
				Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
			}
		};

		return (
			<BottomSheetModal
				ref={ref}
				snapPoints={snapPoints}
				enablePanDownToClose
				onChange={handleChange}
				backgroundStyle={{
					backgroundColor: colors.surface,
					borderTopLeftRadius: Radius.xl,
					borderTopRightRadius: Radius.xl,
				}}
				handleIndicatorStyle={{
					backgroundColor: colors.primaryColor,
					width: 40,
					height: 4,
				}}
			>
				<BottomSheetScrollView contentContainerStyle={styles.content}>
					<View style={styles.sheetHeader}>
						<Text style={styles.sheetTitle}>{t("charts_title")}</Text>
						<Text style={styles.sheetSubtitle}>
							{car.brand} {car.model} · {car.production_year}
						</Text>
					</View>

					<View style={styles.section}>
						<View style={styles.sectionLabelRow}>
							<Text style={styles.sectionLabel}>{t("chart_mileage")}</Text>
							<Text style={styles.sectionUnit}>{t("chart_mileage_unit")}</Text>
						</View>
						<View style={styles.chartCard}>
							<BarChart
								data={kmData}
								width={chartWidth}
								height={160}
								frontColor={colors.primaryColor}
								showReferenceLine1
								referenceLine1Position={avgKm}
								referenceLine1Config={refLineConfig(avgKm)}
								{...sharedBarProps}
							/>
						</View>
					</View>

					<View style={styles.divider} />

					<View style={styles.section}>
						<View style={styles.sectionLabelRow}>
							<Text style={styles.sectionLabel}>{t("chart_consumption")}</Text>
							<Text style={styles.sectionUnit}>
								{t("chart_consumption_unit")}
							</Text>
						</View>
						<View style={styles.chartCard}>
							<LineChart
								data={consumptionData}
								width={chartWidth}
								height={160}
								color={colors.primaryColor}
								thickness={3}
								dataPointsColor={colors.primaryColor}
								dataPointsRadius={5}
								startFillColor={colors.primaryColor}
								endFillColor={colors.surface}
								startOpacity={0.22}
								endOpacity={0}
								areaChart
								curved
								showReferenceLine1
								referenceLine1Position={avgConsumption}
								referenceLine1Config={refLineConfig(avgConsumption)}
								yAxisTextStyle={axisTextStyle}
								xAxisLabelTextStyle={axisTextStyle}
								hideRules={false}
								rulesType="dashed"
								rulesColor={colors.border}
								dashWidth={4}
								dashGap={6}
								noOfSections={4}
								yAxisThickness={0}
								xAxisThickness={1}
								xAxisColor={colors.border}
								showXAxisIndices
								xAxisIndicesHeight={4}
								xAxisIndicesWidth={1}
								xAxisIndicesColor={colors.border}
								isAnimated
								animationDuration={700}
								spacing={Math.floor(chartWidth / (monthly.length + 1))}
								initialSpacing={10}
								endSpacing={10}
								xAxisLabelsVerticalShift={4}
							/>
						</View>
					</View>

					<View style={styles.divider} />

					<View style={styles.section}>
						<View style={styles.sectionLabelRow}>
							<Text style={styles.sectionLabel}>{t("chart_costs")}</Text>
							<Text style={styles.sectionUnit}>{t("chart_costs_unit")}</Text>
						</View>
						<View style={styles.chartCard}>
							<BarChart
								stackData={costData}
								width={chartWidth}
								height={160}
								showReferenceLine1
								referenceLine1Position={avgCost}
								referenceLine1Config={refLineConfig(avgCost)}
								{...sharedBarProps}
							/>
						</View>
						<View style={styles.legend}>
							<View style={styles.legendItem}>
								<View
									style={[
										styles.legendDot,
										{ backgroundColor: colors.primaryColor },
									]}
								/>
								<Text style={styles.legendLabel}>{t("chart_fuel")}</Text>
							</View>
							<View style={styles.legendItem}>
								<View
									style={[styles.legendDot, { backgroundColor: "#64B5F6" }]}
								/>
								<Text style={styles.legendLabel}>
									{t("chart_service_cost")}
								</Text>
							</View>
						</View>
					</View>
				</BottomSheetScrollView>
			</BottomSheetModal>
		);
	},
);

ChartsSheet.displayName = "ChartsSheet";
export default ChartsSheet;
