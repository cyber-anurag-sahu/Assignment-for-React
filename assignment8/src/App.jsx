import React, { useState } from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import StudentSearch from './components/StudentSearch';
import './App.css';

const INITIAL_STUDENTS = [
  { name: "Rahul", rollNo: "101", course: "React JS" },
  { name: "Priya", rollNo: "102", course: "Node JS" }
];

function App() {
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [searchQuery, setSearchQuery] = useState('');

  // Add student handler
  const handleAddStudent = (newStudent) => {
    setStudents(prev => [...prev, newStudent]);
  };

  // Delete student handler
  const handleDeleteStudent = (rollNoToDelete) => {
    setStudents(prev => prev.filter(student => student.rollNo !== rollNoToDelete));
  };

  // Search filter query (case-insensitive search by name)
  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Extract roll numbers to check for uniqueness in form input
  const existingRollNumbers = students.map(student => student.rollNo);

  return (
    <div className="sms-container">
      <header className="sms-header">
        <h2>Student Management System</h2>
      </header>

      {/* Search Input Box */}
      <StudentSearch query={searchQuery} onQueryChange={setSearchQuery} />

      {/* Grid displaying Form and Student Table side-by-side */}
      <div className="sms-grid">
        <StudentForm onAddStudent={handleAddStudent} existingRollNumbers={existingRollNumbers} />
        <StudentList students={filteredStudents} onDeleteStudent={handleDeleteStudent} />
      </div>
    </div>
  );
}

export default App;
