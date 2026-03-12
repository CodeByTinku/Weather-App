import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchWeather, setCity } from "../store/actions/weatherAction";

const Search = () => {
  const city = useSelector((state) => state.weatherDetails.city);
  const dispatch = useDispatch();

  const handleInput = (e) => {
    dispatch(setCity(e.target.value));
  };

  const handleSearch = () => {
    if (city.trim()) dispatch(fetchWeather(city.trim()));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl px-4 py-3 shadow-lg focus-within:border-white/50 transition-all duration-300">
        <svg
          className="w-5 h-5 text-white/60 flex-shrink-0"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.3-4.3"></path>
        </svg>
        <input
          type="text"
          placeholder="Search city..."
          value={city}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent text-white placeholder-white/50 outline-none text-base"
        />
        <button
          onClick={handleSearch}
          className="bg-white/20 hover:bg-white/35 text-white text-sm font-semibold px-4 py-1.5 rounded-xl transition-all duration-200 active:scale-95"
        >
          Search
        </button>
      </div>
    </div>
  );
};

export default Search;
