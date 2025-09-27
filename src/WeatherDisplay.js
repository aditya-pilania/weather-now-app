import React from 'react';

const weatherCodeMap = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy", 
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  71: "Slight snow",
  73: "Moderate snow",
  75: "Heavy snow",
  80: "Slight rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  95: "Thunderstorm",
  96: "Thunderstorm with slight hail",
  99: "Thunderstorm with heavy hail"
};

const getWeatherIcon = (weatherCode, isDay = true) => {
  const iconMap = {
    0: isDay ? '☀️' : '🌙',
    1: isDay ? '🌤️' : '🌙',
    2: '⛅',
    3: '☁️',
    45: '🌫️',
    48: '🌫️',
    51: '🌦️',
    53: '🌦️',
    55: '🌦️',
    61: '🌧️',
    63: '🌧️',
    65: '🌧️',
    71: '🌨️',
    73: '❄️',
    75: '❄️',
    80: '🌦️',
    81: '🌦️',
    82: '⛈️',
    95: '⛈️',
    96: '⛈️',
    99: '⛈️'
  };
  return iconMap[weatherCode] || '🌤️';
};

function WeatherDisplay({ data, isCelsius, onToggleUnit }) {
  if (!data || !data.current) return null;
  const current = data.current;
  const daily = data.daily;

  const temperature = isCelsius 
    ? Math.round(current.temperature_2m)
    : Math.round(current.temperature_2m * 9/5 + 32);

  const feelsLike = isCelsius
    ? Math.round(current.apparent_temperature)
    : Math.round(current.apparent_temperature * 9/5 + 32);

  const weatherDescription = weatherCodeMap[current.weather_code] || "Unknown";
  const weatherIcon = getWeatherIcon(current.weather_code, current.is_day);

  const formatTime = (timeString) => {
    try {
      return new Date(timeString).toLocaleTimeString('en-US', {
        hour: '2-digit', 
        minute: '2-digit'
      });
    } catch (e) {
      return timeString;
    }
  };

  return (
    <div className="weather-display">
      <div className="location">
        <h2>📍 {data.location}</h2>
      </div>
      <div className="main-weather">
        <div className="temperature-section">
          <span className="weather-icon">
            {weatherIcon}
          </span>
          <div className="temperature">
            <span className="temp-value">{temperature}°</span>
            <button className="unit-toggle" onClick={onToggleUnit}>
              {isCelsius ? 'C' : 'F'}
            </button>
          </div>
        </div>
        <div className="weather-details">
          <p className="weather-condition">{weatherDescription}</p>
          <p className="feels-like">Feels like {feelsLike}°{isCelsius ? 'C' : 'F'}</p>
        </div>
      </div>
      <div className="weather-stats">
        <div className="stat">
          <span className="stat-icon">💧</span>
          <div>
            <p className="stat-label">Humidity</p>
            <p className="stat-value">{current.relative_humidity_2m}%</p>
          </div>
        </div>
        <div className="stat">
          <span className="stat-icon">💨</span>
          <div>
            <p className="stat-label">Wind Speed</p>
            <p className="stat-value">{Math.round(current.wind_speed_10m)} km/h</p>
          </div>
        </div>
        <div className="stat">
          <span className="stat-icon">👁️</span>
          <div>
            <p className="stat-label">Visibility</p>
            <p className="stat-value">{current.visibility ? Math.round(current.visibility / 1000) : 'N/A'} km</p>
          </div>
        </div>
        <div className="stat">
          <span className="stat-icon">🌡️</span>
          <div>
            <p className="stat-label">Pressure</p>
            <p className="stat-value">{Math.round(current.pressure_msl)} hPa</p>
          </div>
        </div>
        {daily && daily.sunrise && daily.sunrise[0] && (
          <div className="stat">
            <span className="stat-icon">🌅</span>
            <div>
              <p className="stat-label">Sunrise</p>
              <p className="stat-value">{formatTime(daily.sunrise[0])}</p>
            </div>
          </div>
        )}
        {daily && daily.sunset && daily.sunset[0] && (
          <div className="stat">
            <span className="stat-icon">🌇</span>
            <div>
              <p className="stat-label">Sunset</p>
              <p className="stat-value">{formatTime(daily.sunset[0])}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default WeatherDisplay;
