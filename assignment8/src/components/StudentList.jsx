import React from 'react';

function StudentList({ students, onDeleteStudent }) {
  return (
    <div className="list-section">
      <h3>Student List</h3>
      {students.length > 0 ? (
        <table className="student-table">
          <thead>
            <tr>
              <th>Roll No</th>
              <th>Name</th>
              <th>Course</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.rollNo}>
                <td>{student.rollNo}</td>
                <td>{student.name}</td>
                <td>{student.course}</td>
                <td>
                  <button
                    type="button"
                    onClick={() => onDeleteStudent(student.rollNo)}
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="no-students">No students found matching the criteria.</p>
      )}
    </div>
  );
}

export default StudentList;
