import React, { useState } from 'react';

function StudentForm({ onAddStudent, existingRollNumbers }) {
  const [name, setName] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [course, setCourse] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const trimmedRoll = rollNo.trim();
    if (existingRollNumbers.includes(trimmedRoll)) {
      setError('Error: Roll number must be unique.');
      return;
    }

    onAddStudent({
      name: name.trim(),
      rollNo: trimmedRoll,
      course: course.trim()
    });

    setName('');
    setRollNo('');
    setCourse('');
  };

  return (
    <div className="form-section">
      <h3>Add New Student</h3>
      <form onSubmit={handleSubmit} className="student-form">
        <div className="form-group">
          <label htmlFor="student-name">Name:</label>
          <input
            id="student-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="e.g. Rahul"
          />
        </div>
        <div className="form-group">
          <label htmlFor="student-roll">Roll Number:</label>
          <input
            id="student-roll"
            type="text"
            value={rollNo}
            onChange={(e) => setRollNo(e.target.value)}
            required
            placeholder="e.g. 101"
          />
        </div>
        <div className="form-group">
          <label htmlFor="student-course">Course:</label>
          <input
            id="student-course"
            type="text"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            required
            placeholder="e.g. React JS"
          />
        </div>
        {error && <p className="error-text">{error}</p>}
        <button type="submit" className="add-btn">Add Student</button>
      </form>
    </div>
  );
}

export default StudentForm;
