import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import Loader from "./components/Loader";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getWeatherIcon = (code) => {
    if (code === 0) return "☀️";
    if (code <= 3) return "⛅";
    if (code <= 67) return "🌧️";
    if (code <= 77) return "❄️";
    return "⛈️";
  };

  const getWeatherCondition = (code) => {
    if (code === 0) return "Clear Sky";
    if (code <= 3) return "Partly Cloudy";
    if (code <= 67) return "Rainy";
    if (code <= 77) return "Snow";
    return "Stormy";
  };

  const fetchWeather = async (cityName) => {
    try {
      setLoading(true);
      setError("");

      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}`
      );

      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        setError("City not found.");
        setWeather(null);
        return;
      }

      const { latitude, longitude, name } = geoData.results[0];

      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
      );

      const weatherData = await weatherResponse.json();

      setWeather({
        city: name,
        temperature: weatherData.current.temperature_2m,
        humidity: weatherData.current.relative_humidity_2m,
        wind: weatherData.current.wind_speed_10m,
        condition: getWeatherCondition(
          weatherData.current.weather_code
        ),
        icon: getWeatherIcon(
          weatherData.current.weather_code
        ),
      });
    } catch (err) {
      console.error(err);
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (!city.trim()) return;
    fetchWeather(city);
  };

  useEffect(() => {
    fetchWeather("Karachi");
  }, []);

  return (
    <div className="app">
      <div className="content">
        <h1>🌦 Weather Forecast</h1>

        <p className="subtitle">
          Search any city in the world
        </p>

        <SearchBar
          city={city}
          setCity={setCity}
          handleSearch={handleSearch}
        />

        {loading && <Loader />}

        {error && (
          <div className="error">
            {error}
          </div>
        )}

        {weather && !loading && (
          <div className="weather-card">
            <h2>{weather.city}</h2>

            <div className="date">
              {new Date().toDateString()}
            </div>

            <div className="icon">
              {weather.icon}
            </div>

            <div className="temp">
              {weather.temperature}°C
            </div>

            <div className="condition">
              {weather.condition}
            </div>

            <div className="details">
              <div className="detail-box">
                <h4>Humidity</h4>
                <p>{weather.humidity}%</p>
              </div>

              <div className="detail-box">
                <h4>Wind Speed</h4>
                <p>{weather.wind} km/h</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;