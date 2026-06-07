import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch user directory.');
        }
        return response.json();
      })
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="users-container">
      <header className="users-header">
        <h2>User Directory</h2>
      </header>

      {loading && <p className="loading-text">Loading users data...</p>}
      {error && <p className="error-text">{error}</p>}

      {!loading && !error && (
        <div className="users-grid">
          {users.map(user => (
            <div key={user.id} className="user-card">
              <h3 className="user-name">{user.name}</h3>
              <div className="user-info">
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Phone:</strong> {user.phone}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
