# 🌤️ React Weather App

A beautiful, responsive, and real-time weather application built with React, Redux, and Tailwind CSS. This app allows users to search for cities to get current weather conditions along with a comprehensive multi-day forecast.

## ✨ Features

- **Real-Time Weather Data:** Fetches up-to-date weather conditions dynamically.
- **City Search:** Easily search for weather and forecasts by entering the city name.
- **Detailed Forecast:** Provides detailed multi-day forecast reports.
- **Global State Management:** Fast and predictable state handling using Redux and Redux Thunk.
- **Aesthetic UI:** Styled beautifully using Tailwind CSS v4 and DaisyUI components.
- **Responsive Design:** Optimized for desktops, tablets, and mobile devices.

## 🛠️ Tech Stack

- **Frontend:** React 19
- **State Management:** Redux + Redux-Thunk
- **Styling:** Tailwind CSS v4 + DaisyUI
- **Data Fetching:** Axios
- **Build Tool:** Vite

### 🚀 Demo You can try *Weather-App* live here: [![Deploy with Vercel](https://vercel.com/button)](https://weather-app-wine-delta-90.vercel.app/)

## 📷 Screenshot: 👇👇
![cannot loading!](<Screenshot 2026-03-12 094604.png>)

---

## 🚀 Getting Started

Follow these instructions to set up the project locally.

### Prerequisites

- **Node.js** (v16 or higher recommended)
- **npm** or **yarn**

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd Weather-app
   ```

2. **Install all required dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory and add your [OpenWeatherMap](https://openweathermap.org/) API key. 
   ```env
   VITE_WEATHER_API=your_openweathermap_api_key_here
   ```
   > *Note: Without the API key, the weather data will not fetch properly. You can get a free API key by signing up on their website.*

4. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   
5. **View in Browser:**
   Open your browser and navigate to `http://localhost:5173` (or the port Vite provides).


## 🤝 Contributing

Contributions, issues, and feature requests are welcome! If you'd like to improve the app or fix any bugs, feel free to fork this project and submit a Pull Request.

## 📝 License

This project is open-source and free to use.
