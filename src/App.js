import React, { useState, useEffect } from 'react';
import './App.css';
import SearchBar from './SearchBar';
import WeatherDisplay from './WeatherDisplay';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isCelsius, setIsCelsius] = useState(true);

  const searchWeather = async (cityName) => {
    setLoading(true);
    setError('');
    setWeatherData(null);

    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`
      );
      if (!geoRes.ok) throw new Error('Location request failed');
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error('City not found. Check spelling and try again.');
      }
      const { latitude, longitude, name, country } = geoData.results[0];

      const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,visibility&hourly=uv_index&daily=sunrise,sunset&timezone=auto&forecast_days=1`;
      const weatherRes = await fetch(url);
      if (!weatherRes.ok) throw new Error('Weather request failed');
      const weather = await weatherRes.json();

      setWeatherData({
        location: `${name}, ${country}`,
        ...weather
      });
    } catch (err) {
      setError(err.message || 'Could not fetch weather');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    searchWeather('Mumbai');
  }, []);

  return (
    <div className="app">
      <header className="header">
        <h1>🌤️ Weather Now</h1>
        <p>Quick weather check for outdoor enthusiasts</p>
      </header>
      <SearchBar onSearch={searchWeather} loading={loading} />
      {error && <div className="error"><p>❌ {error}</p></div>}
      {loading &&
        <div className="loading">
          <div className="spinner">🌤️</div>
          <p>Getting weather data...</p>
        </div>
      }
      {weatherData && !loading && (
        <WeatherDisplay
          data={weatherData}
          isCelsius={isCelsius}
          onToggleUnit={() => setIsCelsius(!isCelsius)}
        />
      )}
      {!weatherData && !loading && !error && (
        <div className="welcome-message">
          <p>🌍 Enter a city name to get current weather conditions</p>
        </div>
      )}
    </div>
  );
}

export default App;
