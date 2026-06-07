import React, { useState } from 'react';
import './App.css';

function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  // Calculation function
  const calculate = (operator) => {
    setError('');
    setResult(null);

    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (isNaN(n1) || isNaN(n2)) {
      setError('Please enter valid numbers in both fields.');
      return;
    }

    let res;
    switch (operator) {
      case 'add':
        res = n1 + n2;
        break;
      case 'subtract':
        res = n1 - n2;
        break;
      case 'multiply':
        res = n1 * n2;
        break;
      case 'divide':
        if (n2 === 0) {
          setError('Error: Cannot divide by zero.');
          return;
        }
        res = n1 / n2;
        break;
      default:
        return;
    }

    setResult(res);
  };

  return (
    <div className="calculator-container">
      <h2>Simple Calculator</h2>
      
      <div className="input-group">
        <label htmlFor="num1-input">Number 1:</label>
        <input
          id="num1-input"
          type="number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          placeholder="Enter first number"
        />
      </div>

      <div className="input-group">
        <label htmlFor="num2-input">Number 2:</label>
        <input
          id="num2-input"
          type="number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          placeholder="Enter second number"
        />
      </div>

      <div className="buttons-group">
        <button type="button" onClick={() => calculate('add')} className="calc-btn">Add (+)</button>
        <button type="button" onClick={() => calculate('subtract')} className="calc-btn">Subtract (-)</button>
        <button type="button" onClick={() => calculate('multiply')} className="calc-btn">Multiply (*)</button>
        <button type="button" onClick={() => calculate('divide')} className="calc-btn">Divide (/)</button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {result !== null && (
        <div className="result-container">
          <h3>Result: {result}</h3>
        </div>
      )}
    </div>
  );
}

export default App;
