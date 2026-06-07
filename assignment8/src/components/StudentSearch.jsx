import React from 'react';

function StudentSearch({ query, onQueryChange }) {
  return (
    <div className="search-section">
      <input
        type="text"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Search student by name..."
        className="search-input"
      />
    </div>
  );
}

export default StudentSearch;
