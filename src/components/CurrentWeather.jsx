import React from "react";
import { useSelector } from "react-redux";

const getWeatherIcon = (iconCode) =>
  `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

const CurrentWeather = () => {
  const { current, loading, error } = useSelector((state) => state.weatherDetails);

  if (loading)
    return (
      <div className="flex flex-col items-center mt-10 text-white gap-3">
        <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
        <p className="text-white/70 text-sm">Fetching weather data...</p>
      </div>
    );

  if (error)
    return (
      <div className="mt-6 px-6 py-4 rounded-2xl bg-red-500/20 border border-red-400/40 text-red-200 text-sm text-center max-w-sm mx-auto">
        ⚠️ {error}
      </div>
    );

  if (!current) return null;

  const iconUrl = getWeatherIcon(current.weather[0].icon);
  const feelsLike = current.main.feels_like;
  const windSpeed = current.wind.speed;
  const visibility = current.visibility ? (current.visibility / 1000).toFixed(1) : "N/A";
  const pressure = current.main.pressure;
  const sunrise = new Date(current.sys.sunrise * 1000).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
  const sunset = new Date(current.sys.sunset * 1000).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="w-full max-w-3xl mx-auto mt-6 px-2">
      {/* Main weather card */}
      <div className="relative bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 text-white shadow-2xl overflow-hidden">
        {/* Decorative blur circle */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-400/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-400/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          {/* Icon + city */}
          <div className="flex flex-col items-center sm:items-start">
            <img src={iconUrl} alt={current.weather[0].description} className="w-28 h-28 drop-shadow-xl" />
            <p className="capitalize text-sm opacity-75 text-center sm:text-left">
              {current.weather[0].description}
            </p>
          </div>

          {/* Temp + city */}
          <div className="flex-1 text-center sm:text-left">
            <h1 className="text-6xl font-extrabold tracking-tighter leading-none">
              {Math.round(current.main.temp)}°<span className="text-3xl font-semibold">C</span>
            </h1>
            <h2 className="text-2xl font-bold mt-1">
              {current.name}
              <span className="text-base font-medium opacity-60 ml-2">{current.sys.country}</span>
            </h2>
            <p className="text-sm opacity-60 mt-1">
              Feels like {Math.round(feelsLike)}°C &nbsp;·&nbsp;
              High {Math.round(current.main.temp_max)}° &nbsp;·&nbsp; Low {Math.round(current.main.temp_min)}°
            </p>
          </div>
        </div>

        {/* Stat pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
          {[
            { icon: "💧", label: "Humidity", value: `${current.main.humidity}%` },
            { icon: "🌬️", label: "Wind", value: `${Math.round(windSpeed)} m/s` },
            { icon: "👁️", label: "Visibility", value: `${visibility} km` },
            { icon: "🔵", label: "Pressure", value: `${pressure} hPa` },
            { icon: "🌅", label: "Sunrise", value: sunrise },
            { icon: "🌇", label: "Sunset", value: sunset },
            { icon: "💨", label: "Feels Like", value: `${Math.round(feelsLike)}°C` },
            { icon: "☁️", label: "Clouds", value: `${current.clouds.all}%` },
          ].map(({ icon, label, value }) => (
            <div
              key={label}
              className="flex flex-col items-center bg-white/10 rounded-xl py-3 px-2 hover:bg-white/20 transition-all duration-200"
            >
              <span className="text-xl">{icon}</span>
              <span className="text-xs opacity-60 mt-1">{label}</span>
              <span className="text-sm font-bold">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
