import React, { useState } from 'react';
import './App.css';

interface WeatherInfo {
  temp: number;
  humidity: number;
  condition: 'sunny' | 'cloudy' | 'rainy' | 'snowy';
}

const weatherData: Record<string, WeatherInfo> = {
  Cotonou: { temp: 31, humidity: 78, condition: 'sunny' },
  Paris: { temp: 14, humidity: 62, condition: 'cloudy' },
  Tokyo: { temp: 22, humidity: 55, condition: 'rainy' },
  Montreal: { temp: -3, humidity: 80, condition: 'snowy' },
};

const getWeatherIcon = (condition: string): string => {
  const icons: Record<string, string> = {
    sunny: '☀️',
    cloudy: '☁️',
    rainy: '🌧️',
    snowy: '❄️',
  };
  return icons[condition] || '🌡️';
};

export default function App() {
  const [selectedCity, setSelectedCity] = useState<string>('Cotonou');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const cities = Object.keys(weatherData);
  const currentWeather = weatherData[selectedCity];

  const handleRefresh = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
  };

  const handleCityChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCity(event.target.value);
  };

  return (
    <div className="dashboard">
      <h1>Dashboard Météo</h1>
      
      <div className="controls">
        <label htmlFor="citySelect">Choisir une ville:</label>
        <select 
          id="citySelect" 
          value={selectedCity} 
          onChange={handleCityChange}
          disabled={isLoading}
        >
          {cities.map(city => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      {currentWeather && (
        <div className="weather-card">
          <div className="weather-header">
            <span className="weather-icon">{getWeatherIcon(currentWeather.condition)}</span>
            <h2>{selectedCity}</h2>
          </div>

          <div className="weather-info">
            <div className="weather-item">
              <span className="label">Température</span>
              <span className="value">{currentWeather.temp}°C</span>
            </div>
            <div className="weather-item">
              <span className="label">Humidité</span>
              <span className="value">{currentWeather.humidity}%</span>
            </div>
            <div className="weather-item">
              <span className="label">Condition</span>
              <span className="value">{currentWeather.condition}</span>
            </div>
          </div>

          <button 
            onClick={handleRefresh} 
            disabled={isLoading}
            className="refresh-button"
          >
            {isLoading ? 'Chargement...' : 'Actualiser'}
          </button>
        </div>
      )}
    </div>
  );
}
