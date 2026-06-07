import React, { useState, useMemo } from 'react';
import './App.css';

// Helper function to check if a number is prime
function isPrime(num) {
  if (num <= 1) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;
  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}

function App() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [history, setHistory] = useState([]);

  // Increment logic
  const handleIncrement = () => {
    const prev = count;
    const next = count + step;
    setCount(next);
    addLog(`Incremented by ${step}`, prev, next);
  };

  // Decrement logic (bounded at 0)
  const handleDecrement = () => {
    if (count === 0) return;
    const prev = count;
    const next = Math.max(0, count - step);
    setCount(next);
    addLog(`Decremented by ${step}`, prev, next);
  };

  // Reset logic
  const handleReset = () => {
    const prev = count;
    if (prev === 0) return;
    setCount(0);
    addLog('Reset count to 0', prev, 0);
  };

  // Add a record to the history log (keep last 5)
  const addLog = (action, from, to) => {
    const now = new Date();
    const timeString = now.toTimeString().split(' ')[0];
    const logItem = {
      id: Date.now(),
      time: timeString,
      action,
      from,
      to
    };
    setHistory(prev => [logItem, ...prev.slice(0, 4)]);
  };

  // Milestone tier calculations based on counter value
  const milestone = useMemo(() => {
    if (count === 0) return { tier: "Zen Zero", color: "#6b6375" };
    if (count > 0 && count < 10) return { tier: "Bronze Starter", color: "#b45309" };
    if (count >= 10 && count < 25) return { tier: "Silver Explorer", color: "#64748b" };
    if (count >= 25 && count < 50) return { tier: "Gold Champion", color: "#d97706" };
    return { tier: "Diamond Master", color: "#2563eb" };
  }, [count]);

  // Check mathematical properties
  const isEven = count % 2 === 0;
  const isNumberPrime = isPrime(count);

  return (
    <div className="counter-container">
      {/* Header */}
      <header className="counter-header">
        <span className="app-badge">React State Assignment</span>
        <h1 className="app-title">Interactive Counter</h1>
        <p className="app-subtitle">A reactive dashboard demonstrating state mutations, boundary validations, and dynamic UI updates.</p>
      </header>

      {/* Main Counter Card */}
      <main className="counter-card-wrapper">
        <div className="counter-card" style={{ '--accent-glow': milestone.color }}>
          {/* Top Status Indicators */}
          <div className="card-top-bar">
            <span className="milestone-badge" style={{ backgroundColor: milestone.color }}>
              🏆 {milestone.tier}
            </span>
            <div className="math-badges">
              <span className={`math-badge ${isEven ? 'even' : 'odd'}`}>
                {isEven ? 'Even' : 'Odd'}
              </span>
              {isNumberPrime && (
                <span className="math-badge prime">
                  ✨ Prime
                </span>
              )}
            </div>
          </div>

          {/* Huge Dynamic Counter Number */}
          <div className="counter-display">
            <span className="count-number">{count}</span>
          </div>

          {/* Bonus Output badge */}
          <div className="bonus-badge">
            <span className="bonus-label">Current Count:</span>
            <span className="bonus-value">{count}</span>
          </div>

          {/* Step Configurator */}
          <div className="step-controller">
            <span className="step-label">Step Value:</span>
            <div className="step-buttons">
              {[1, 5, 10].map(val => (
                <button
                  key={val}
                  type="button"
                  className={`step-btn ${step === val ? 'active' : ''}`}
                  onClick={() => setStep(val)}
                >
                  ±{val}
                </button>
              ))}
            </div>
          </div>

          {/* Control Buttons (Increment, Decrement, Reset) */}
          <div className="control-buttons">
            <button
              type="button"
              className="control-btn decrement-btn"
              onClick={handleDecrement}
              disabled={count === 0}
              title="Decrease count (cannot go below 0)"
              aria-label="Decrement"
            >
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M20 12H4"></path>
              </svg>
              Decrement
            </button>

            <button
              type="button"
              className="control-btn increment-btn"
              onClick={handleIncrement}
              title={`Increase count by ${step}`}
              aria-label="Increment"
            >
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"></path>
              </svg>
              Increment
            </button>
          </div>

          <div className="reset-container">
            <button
              type="button"
              className="reset-btn"
              onClick={handleReset}
              disabled={count === 0}
              title="Reset count to 0"
              aria-label="Reset"
            >
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89M9 11l3-3 3 3m-3-3v12"></path>
              </svg>
              Reset Counter
            </button>
          </div>
        </div>
      </main>

      {/* History Log Panel */}
      {history.length > 0 && (
        <section className="history-section" aria-label="Activity log">
          <h2 className="history-title">Activity Log</h2>
          <div className="history-list">
            {history.map(log => (
              <div key={log.id} className="history-item">
                <span className="log-time">{log.time}</span>
                <span className="log-action">{log.action}</span>
                <span className="log-transition">
                  <span className="val-from">{log.from}</span>
                  <svg className="arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                  <span className="val-to">{log.to}</span>
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      <footer className="counter-footer">
        Assignment 2 • React Counter App • Designed with Passion
      </footer>
    </div>
  );
}

export default App;
