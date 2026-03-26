import React, { useState } from 'react';
import './index.css';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async (city) => {
    setLoading(true);
    setError(null);
    setWeatherData(null);

    try {
      // 1. Geocoding API to get latitude and longitude
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
      if (!geoRes.ok) throw new Error('Failed to fetch location data');
      
      const geoData = await geoRes.json();
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error(`City "${city}" not found. Please try another search.`);
      }

      const location = geoData.results[0];
      const { latitude, longitude, name: resolvedCityName } = location;

      // 2. Weather API to get current weather
      const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`);
      if (!weatherRes.ok) throw new Error('Failed to fetch weather data');

      const weatherDataResp = await weatherRes.json();
      
      setWeatherData({
        city: resolvedCityName,
        temperature: weatherDataResp.current.temperature_2m,
        humidity: weatherDataResp.current.relative_humidity_2m,
        windSpeed: weatherDataResp.current.wind_speed_10m,
        weatherCode: weatherDataResp.current.weather_code
      });
    } catch (err) {
      setError(err.message || 'An unexpected error occurred while fetching weather data.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="glass-panel animate-in">
        <h1 style={{ 
          textAlign: 'center', 
          marginBottom: '1.5rem', 
          fontSize: '1.75rem', 
          fontWeight: '700',
          background: 'linear-gradient(to right, #f8f9fa, #a1a5b5)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Weather Dashboard
        </h1>
        
        <SearchBar onSearch={fetchWeather} />
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && weatherData && <WeatherCard data={weatherData} />}
    </div>
  );
}

export default App;
