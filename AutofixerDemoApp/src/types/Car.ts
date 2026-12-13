export type MonthlyStatistic = {
	month: string;
	mileage: number;
	average_consumption: number;
	fuel_cost: number;
	maintenance_cost: number;
};

export type CarStatistics = {
	current_mileage: number;
	yearly_mileage: number;
	average_consumption: number;
	fuel_cost: number;
	maintenance_cost: number;
	last_service_date: string;
	next_service_mileage: number;
	insurance_expiry_date: string;
};

export type Car = {
	id: string;
	brand: string;
	model: string;
	engine_version: string;
	production_year: number;
	registration_number: string;
	imageUrl: string;
	statistics: CarStatistics;
	monthly_statistics: MonthlyStatistic[];
};
