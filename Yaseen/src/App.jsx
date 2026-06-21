import { useState } from "react";
import "./App.css";

// Condition → emoji map
const conditionIcon = (main = "") => {
  const map = {
    Clear: "☀️",
    Clouds: "☁️",
    Rain: "🌧️",
    Drizzle: "🌦️",
    Thunderstorm: "⛈️",
    Snow: "❄️",
    Mist: "🌫️",
    Fog: "🌫️",
    Haze: "🌫️",
    Smoke: "🌫️",
    Dust: "🌪️",
    Sand: "🌪️",
    Tornado: "🌪️",
  };
  return map[main] || "🌡️";
};

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const getWeather = async () => {
    if (!city.trim()) return;
    setError("");
    setWeather(null);
    setLoading(true);

    try {
      const apiKey = import.meta.env.VITE_yaseen;
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      const data = await response.json();

      if (data.cod !== 200) {
        setError("City not found. Please try again.");
      } else {
        setWeather(data);
      }
    } catch {
      setError("Something went wrong. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter") getWeather();
  };

  return (
    <>
      {/* Atmospheric background */}
      <div className="weather-bg" />

      <div className="app-wrapper">
        {/* Header */}
        <header className="app-header">
          <span className="label">Real-time Forecast</span>
          <h1>WEATHER</h1>
        </header>

        {/* Search */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={handleKey}
          />
          <button onClick={getWeather} disabled={loading}>
            {loading ? "..." : "Search"}
          </button>
        </div>

        {/* Error */}
        {error && <p className="error-msg">{error}</p>}

        {/* Weather Card */}
        {weather && weather.main && (
          <div className="weather-card">
            {/* Top row */}
            <div className="card-top">
              <div>
                <div className="city-name">{weather.name}</div>
                <div className="country-code">{weather.sys?.country}</div>
              </div>
              <div className="condition-badge">
                <span className="condition-icon">
                  {conditionIcon(weather.weather[0].main)}
                </span>
                {weather.weather[0].main}
              </div>
            </div>

            {/* Temperature */}
            <div className="temp-display">
              <div className="temp-value">
                {Math.round(weather.main.temp)}
                <sup>°C</sup>
              </div>
              <div className="feels-like">
                Feels like {Math.round(weather.main.feels_like)}°C
                &nbsp;·&nbsp;
                {weather.weather[0].description}
              </div>
            </div>

            <div className="divider" />

            {/* Stats */}
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-label">Humidity</div>
                <div className="stat-value">
                  {weather.main.humidity}
                  <span className="stat-unit">%</span>
                </div>
              </div>

              <div className="stat-item">
                <div className="stat-label">Wind Speed</div>
                <div className="stat-value">
                  {weather.wind?.speed}
                  <span className="stat-unit">m/s</span>
                </div>
              </div>

              <div className="stat-item">
                <div className="stat-label">Min Temp</div>
                <div className="stat-value">
                  {Math.round(weather.main.temp_min)}
                  <span className="stat-unit">°C</span>
                </div>
              </div>

              <div className="stat-item">
                <div className="stat-label">Max Temp</div>
                <div className="stat-value">
                  {Math.round(weather.main.temp_max)}
                  <span className="stat-unit">°C</span>
                </div>
              </div>

              <div className="stat-item">
                <div className="stat-label">Pressure</div>
                <div className="stat-value">
                  {weather.main.pressure}
                  <span className="stat-unit">hPa</span>
                </div>
              </div>

              <div className="stat-item">
                <div className="stat-label">Visibility</div>
                <div className="stat-value">
                  {weather.visibility
                    ? (weather.visibility / 1000).toFixed(1)
                    : "—"}
                  <span className="stat-unit">km</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <footer className="app-footer">Powered by OpenWeatherMap</footer>
      </div>
    </>
  );
}

export default App;
