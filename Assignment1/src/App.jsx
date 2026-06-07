import React, { useState, useMemo } from 'react';
import StudentCard from './components/StudentCard';
import './App.css';

const STUDENT_DATABASE = [
  {
    name: "John Doe",
    rollNo: "101",
    course: "React",
    email: "john.doe@edu.com",
    avatar: "👨‍💻",
    gpa: "3.8",
    attendance: "95%",
    status: "Active",
    joinedDate: "Jan 2026",
    color: "linear-gradient(135deg, #aa3bff 0%, #6366f1 100%)"
  },
  {
    name: "Alice Smith",
    rollNo: "102",
    course: "React",
    email: "alice.smith@edu.com",
    avatar: "👩‍💻",
    gpa: "3.9",
    attendance: "98%",
    status: "Active",
    joinedDate: "Jan 2026",
    color: "linear-gradient(135deg, #10b981 0%, #059669 100%)"
  },
  {
    name: "Bob Johnson",
    rollNo: "103",
    course: "Node.js",
    email: "bob.j@edu.com",
    avatar: "👨‍🎓",
    gpa: "3.4",
    attendance: "91%",
    status: "On Leave",
    joinedDate: "Feb 2026",
    color: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)"
  },
  {
    name: "Clara Oswald",
    rollNo: "104",
    course: "UI/UX Design",
    email: "clara.o@edu.com",
    avatar: "🎨",
    gpa: "3.7",
    attendance: "96%",
    status: "Active",
    joinedDate: "Jan 2026",
    color: "linear-gradient(135deg, #ec4899 0%, #db2777 100%)"
  },
  {
    name: "David Tenant",
    rollNo: "105",
    course: "Node.js",
    email: "david.t@edu.com",
    avatar: "🚀",
    gpa: "4.0",
    attendance: "100%",
    status: "Active",
    joinedDate: "Feb 2026",
    color: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)"
  },
  {
    name: "Emma Watson",
    rollNo: "106",
    course: "UI/UX Design",
    email: "emma.w@edu.com",
    avatar: "👩‍🎓",
    gpa: "3.6",
    attendance: "93%",
    status: "Active",
    joinedDate: "Mar 2026",
    color: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)"
  }
];

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('All');

  // Available unique courses for filter buttons
  const coursesList = useMemo(() => {
    const courses = new Set(STUDENT_DATABASE.map(student => student.course));
    return ['All', ...Array.from(courses)];
  }, []);

  // Filter students based on search and course selection
  const filteredStudents = useMemo(() => {
    return STUDENT_DATABASE.filter(student => {
      const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            student.rollNo.includes(searchQuery) ||
                            student.email.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCourse = selectedCourse === 'All' || student.course === selectedCourse;

      return matchesSearch && matchesCourse;
    });
  }, [searchQuery, selectedCourse]);

  // Compute live statistics
  const stats = useMemo(() => {
    const total = STUDENT_DATABASE.length;
    const active = STUDENT_DATABASE.filter(s => s.status === 'Active').length;
    const avgGpa = (STUDENT_DATABASE.reduce((acc, s) => acc + parseFloat(s.gpa), 0) / total).toFixed(2);
    return { total, active, avgGpa };
  }, []);

  return (
    <div className="dashboard-container">
      {/* Dashboard Header */}
      <header className="dashboard-header">
        <div className="dashboard-title-wrapper">
          <span className="dashboard-icon">🎓</span>
          <h1 className="dashboard-title">{"Student Directory "}</h1>
        </div>
        <p className="dashboard-subtitle">
          Interactive portal to search, filter, and view details of students enrolled in the Academy.
        </p>
      </header>

      {/* Live Statistics Summary Cards */}
      <section className="stats-summary" aria-label="Directory statistics">
        <div className="summary-item">
          <span className="summary-number">{stats.total}</span>
          <span className="summary-text">Total Enrolled</span>
        </div>
        <div className="summary-item">
          <span className="summary-number">{stats.active}</span>
          <span className="summary-text">Active Now</span>
        </div>
        <div className="summary-item">
          <span className="summary-number">{stats.avgGpa}</span>
          <span className="summary-text">Average GPA</span>
        </div>
      </section>

      {/* Search and Filters panel */}
      <section className="control-panel" aria-label="Controls">
        <div className="search-wrapper">
          <svg className="search-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Search by name, roll number, or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-wrapper">
          <span className="filter-label">Filter by Course:</span>
          {coursesList.map(course => (
            <button
              key={course}
              className={`filter-btn ${selectedCourse === course ? 'active' : ''}`}
              onClick={() => setSelectedCourse(course)}
            >
              {course}
            </button>
          ))}
        </div>
      </section>

      {/* Student Cards Grid */}
      <main className="cards-grid">
        {filteredStudents.length > 0 ? (
          filteredStudents.map(student => (
            <StudentCard key={student.rollNo} student={student} />
          ))
        ) : (
          <div className="no-results">
            <div className="no-results-icon">🔍</div>
            <h3>No Students Found</h3>
            <p>We couldn't find any students matching your criteria. Try adjusting your search query or filters.</p>
          </div>
        )}
      </main>

      <footer className="footer-info">
        Student Profile Card Assignment • Built with React & Vite
      </footer>
    </div>
  );
}

export default App;
