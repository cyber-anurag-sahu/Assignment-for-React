import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputVal, setInputVal] = useState('');

  // Add a task
  const handleAddTask = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    setTasks(prev => [...prev, inputVal.trim()]);
    setInputVal('');
  };

  // Delete a task
  const handleDeleteTask = (indexToDelete) => {
    setTasks(prev => prev.filter((_, idx) => idx !== indexToDelete));
  };

  // Clear all tasks
  const handleClearAll = () => {
    setTasks([]);
  };

  return (
    <div className="todo-container">
      <h2>To-Do List</h2>
      
      <form onSubmit={handleAddTask} className="todo-form">
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Learn React"
          className="todo-input"
          required
        />
        <button type="submit" className="add-btn">Add</button>
      </form>

      {tasks.length > 0 ? (
        <div className="tasks-wrapper">
          <ol className="todo-list">
            {tasks.map((task, idx) => (
              <li key={idx} className="todo-item">
                <span className="todo-text">{task}</span>
                <button
                  type="button"
                  onClick={() => handleDeleteTask(idx)}
                  className="delete-btn"
                  title="Delete this task"
                >
                  Delete
                </button>
              </li>
            ))}
          </ol>
          <div className="clear-container">
            <button type="button" onClick={handleClearAll} className="clear-btn">
              Clear All
            </button>
          </div>
        </div>
      ) : (
        <p className="no-tasks">No tasks yet. Add one above!</p>
      )}
    </div>
  );
}

export default App;
