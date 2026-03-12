import { useSelector } from "react-redux";

const getWeatherIcon = (iconCode) =>
  `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

const formatDay = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
};

const ForecastDetails = () => {
  const { forecast, loading, error } = useSelector((state) => state.weatherDetails);

  if (loading) return null;
  if (error) return null;
  if (!forecast || forecast.length === 0) return null;

  // Group by day (use noon 12:00:00 entry or first of each day)
  const dailyMap = {};
  forecast.forEach((item) => {
    const day = item.dt_txt.split(" ")[0];
    if (!dailyMap[day]) {
      dailyMap[day] = [];
    }
    dailyMap[day].push(item);
  });

  // Get up to 5 days, pick the noon slot or middle of the day
  const days = Object.keys(dailyMap).slice(0, 5);

  const dailyForecasts = days.map((day) => {
    const slots = dailyMap[day];
    // prefer the 12:00:00 entry
    const noonSlot = slots.find((s) => s.dt_txt.includes("12:00:00")) || slots[Math.floor(slots.length / 2)];
    const temps = slots.map((s) => s.main.temp);
    const minTemp = Math.round(Math.min(...temps));
    const maxTemp = Math.round(Math.max(...temps));
    return { day, noonSlot, minTemp, maxTemp };
  });

  return (
    <div className="w-full max-w-3xl mx-auto mt-6 px-2">
      <h2 className="text-white text-xl font-bold mb-3 text-center tracking-wide">
        📅 5-Day Forecast
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {dailyForecasts.map(({ day, noonSlot, minTemp, maxTemp }) => (
          <div
            key={day}
            className="flex flex-col items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3 text-white shadow-lg hover:bg-white/20 transition-all duration-300 hover:scale-105"
          >
            <p className="text-xs font-semibold opacity-80 mb-1">
              {formatDay(day)}
            </p>
            <img
              src={getWeatherIcon(noonSlot.weather[0].icon)}
              alt={noonSlot.weather[0].description}
              className="w-14 h-14"
            />
            <p className="capitalize text-xs text-center opacity-75 mt-1 leading-tight">
              {noonSlot.weather[0].description}
            </p>
            <div className="mt-2 flex gap-2 text-sm font-bold">
              <span className="text-blue-200">↓{minTemp}°</span>
              <span className="text-yellow-200">↑{maxTemp}°</span>
            </div>
            <div className="mt-1 text-xs opacity-70">
              💧 {noonSlot.main.humidity}%
            </div>
            <div className="mt-1 text-xs opacity-70">
              🌬️ {Math.round(noonSlot.wind.speed)} m/s
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastDetails;
