import { useState } from "react";

import contentData from "api/contentData.json";
import { Car } from "types/Car";

import HomeViewRender from "./HomeViewRender";

export default function HomeViewContainer() {
	const carList: Car[] = contentData.user_cars;
	const userName: string = contentData.user_name.split(" ")[0];

	const [selectedCar, setSelectedCar] = useState<Car>(carList[0]);

	const handleCarSelect = (car: Car) => {
		setSelectedCar(car);
	};

	return (
		<HomeViewRender
			userName={userName}
			carList={carList}
			selectedCar={selectedCar}
			onCarSelect={handleCarSelect}
		/>
	);
}
