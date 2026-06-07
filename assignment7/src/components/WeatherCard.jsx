import React from 'react';
import './WeatherCard.css';

function WeatherCard({ weather }) {
  const { city, temperature, condition, icon } = weather;

  return (
    <div className="weather-card">
      <div className="weather-header">
        <h3 className="city-name">{city}</h3>
      </div>
      <div className="weather-body">
        <span className="weather-icon" role="img" aria-label={condition}>
          {icon}
        </span>
        <h1 className="temperature">{temperature}°C</h1>
        <p className="condition">{condition}</p>
      </div>
    </div>
  );
}

export default WeatherCard;
