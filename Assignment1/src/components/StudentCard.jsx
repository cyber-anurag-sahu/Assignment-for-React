import React from 'react';
import './StudentCard.css';

function StudentCard({ student }) {
  const { name, rollNo, course, email, avatar, gpa, attendance, status, joinedDate, color } = student;

  return (
    <div className="student-card">
      {/* Decorative top gradient bar */}
      <div className="card-banner" style={{ background: color || 'var(--accent)' }}>
        <span className={`status-badge ${status.toLowerCase().replace(' ', '-')}`}>
          {status}
        </span>
      </div>

      <div className="card-avatar-wrapper">
        <div className="card-avatar" style={{ background: color || 'var(--accent)' }}>
          {avatar || '🎓'}
        </div>
      </div>

      <div className="card-content">
        <h3 className="student-name">{name}</h3>
        <p className="student-roll">Roll No: <span>{rollNo}</span></p>
        
        <div className="info-divider"></div>

        <div className="student-details">
          <div className="detail-item">
            <span className="detail-label">Course</span>
            <span className="detail-value">{course}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Email</span>
            <a href={`mailto:${email}`} className="detail-value email-link" title={`Send email to ${name}`}>
              {email}
            </a>
          </div>
        </div>

        <div className="card-stats">
          <div className="stat-box">
            <span className="stat-value">{gpa}</span>
            <span className="stat-label">GPA</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">{attendance}</span>
            <span className="stat-label">Attendance</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">{joinedDate}</span>
            <span className="stat-label">Joined</span>
          </div>
        </div>

        <div className="card-actions">
          <a href={`mailto:${email}`} className="contact-btn">
            <svg className="mail-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
            </svg>
            Email Student
          </a>
        </div>
      </div>
    </div>
  );
}

export default StudentCard;
