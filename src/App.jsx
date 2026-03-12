import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchWeather } from "./store/actions/weatherAction";
import Search from "./components/Search";
import CurrentWeather from "./components/CurrentWeather";
import ForecastDetails from "./components/ForecastDetails";

const App = () => {
  const city = useSelector((state) => state.weatherDetails.city);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchWeather(city));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900 flex flex-col items-center py-10 px-4">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-extrabold text-white tracking-tight">
          🌤️ Weather<span className="text-blue-300">Now</span>
        </h1>
        <p className="text-white/50 text-sm mt-1">Real-time weather & 5-day forecast</p>
      </div>

      {/* Search */}
      <Search />

      {/* Current Weather */}
      <CurrentWeather />

      {/* 5-Day Forecast */}
      <ForecastDetails />

      {/* Footer */}
      <p className="mt-10 text-white/25 text-xs">Powered by OpenWeatherMap</p>
    </div>
  );
};

export default App;
