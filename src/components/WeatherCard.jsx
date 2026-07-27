import { motion } from "framer-motion";

function WeatherCard({ weather }) {
  return (
    <motion.div
      className="weather-card"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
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
    </motion.div>
  );
}

export default WeatherCard;