import React from 'react';
import WeatherCard from './components/WeatherCard';
import './App.css';

const WEATHER_DATA = [
  { id: 1, city: "Kolkata", temperature: 32, condition: "Sunny", icon: "☀️" },
  { id: 2, city: "Mumbai", temperature: 29, condition: "Rainy", icon: "🌧️" },
  { id: 3, city: "Delhi", temperature: 38, condition: "Hot & Clear", icon: "🌤️" },
  { id: 4, city: "London", temperature: 15, condition: "Cloudy", icon: "☁️" }
];

function App() {
  return (
    <div className="weather-container">
      <header className="weather-dashboard-header">
        <h1>React Weather UI</h1>
        <p>Simple Weather Dashboard Component</p>
      </header>

      <main className="weather-grid">
        {WEATHER_DATA.map(weather => (
          <WeatherCard key={weather.id} weather={weather} />
        ))}
      </main>
    </div>
  );
}

export default App;
