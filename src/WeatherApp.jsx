import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState({
    city: "Goa",
    feelsLike: 24.3,
    temp: 23.33,
    tempMin: 18.04,
    tempMax: 23.45,
    humidity: 47,
    weather: "haze",
  });

  const updateInfo = (result) => {
    setWeatherInfo(result);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-blue-100 to-blue-200 text-black flex flex-col items-center py-8 px-4">
      <h3 className="text-4xl md:text-5xl font-bold text-center mb-6">
        Weather App by Raghu
      </h3>
      <SearchBox updateInfo={updateInfo} />
      <div className="mt-6 w-full flex justify-center">
        <InfoBox info={weatherInfo} />
      </div>
    </div>
  );
}
