import React from 'react';
import { CloudRain, Sun, Cloud, CloudSnow, CloudLightning, Wind, Droplets } from 'lucide-react';

// Maps WMO weather codes to appropriate Lucide icons
const getWeatherIcon = (code) => {
  if (code === 0) return <Sun size={64} color="#fcd34d" />; // Clear
  if (code >= 1 && code <= 3) return <Cloud size={64} color="#e5e7eb" />; // Partly cloudy
  if (code >= 45 && code <= 48) return <Cloud size={64} color="#9ca3af" />; // Fog
  if (code >= 51 && code <= 67) return <CloudRain size={64} color="#60a5fa" />; // Rain/Drizzle
  if (code >= 71 && code <= 77) return <CloudSnow size={64} color="#e2e8f0" />; // Snow
  if (code >= 80 && code <= 82) return <CloudRain size={64} color="#3b82f6" />; // Rain showers
  if (code >= 95 && code <= 99) return <CloudLightning size={64} color="#f59e0b" />; // Thunderstorm
  return <Sun size={64} color="#fcd34d" />;
};

const getWeatherDescription = (code) => {
  if (code === 0) return 'Clear sky';
  if (code === 1) return 'Mainly clear';
  if (code === 2) return 'Partly cloudy';
  if (code === 3) return 'Overcast';
  if (code >= 45 && code <= 48) return 'Foggy';
  if (code >= 51 && code <= 55) return 'Drizzle';
  if (code >= 61 && code <= 65) return 'Rain';
  if (code >= 71 && code <= 77) return 'Snow';
  if (code >= 80 && code <= 82) return 'Rain showers';
  if (code >= 95 && code <= 99) return 'Thunderstorm';
  return 'Unknown';
};

export default function WeatherCard({ data }) {
  if (!data) return null;

  return (
    <div className="glass-panel animate-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', animationDelay: '200ms' }}>
      <h2 style={{ fontSize: '1.75rem', fontWeight: '600', margin: 0 }}>{data.city}</h2>
      
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', margin: '1rem 0' }}>
        <div style={{ filter: 'drop-shadow(0 0 16px rgba(255,255,255,0.2))' }}>
          {getWeatherIcon(data.weatherCode)}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '3.5rem', fontWeight: '700', lineHeight: 1 }}>{Math.round(data.temperature)}°</span>
          <span style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>{getWeatherDescription(data.weatherCode)}</span>
        </div>
      </div>

      <div style={{ 
        display: 'flex', 
        width: '100%', 
        justifyContent: 'space-around', 
        paddingTop: '1.5rem', 
        borderTop: '1px solid var(--card-border)',
        marginTop: '0.5rem'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
          <Wind size={24} color="var(--primary)" />
          <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Wind</span>
          <span style={{ fontWeight: '500' }}>{data.windSpeed} km/h</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
          <Droplets size={24} color="#3b82f6" />
          <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Humidity</span>
          <span style={{ fontWeight: '500' }}>{data.humidity ?? '--'}%</span>
        </div>
      </div>
    </div>
  );
}
