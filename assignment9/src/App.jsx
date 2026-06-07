import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    // Start interval to update time every second
    const intervalId = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    // Clean up interval on component unmount to prevent memory leaks
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="clock-container">
      <h2>Digital Clock</h2>
      <div className="clock-card">
        <p className="time-display">Current Time: {time}</p>
      </div>
    </div>
  );
}

export default App;
