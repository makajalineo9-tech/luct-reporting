import React, { useEffect, useState } from 'react';

export default function StudentForm({ user }) {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/reports')
      .then(res => res.json())
      .then(data => setReports(data))
      .catch(err => alert('Failed to fetch reports'));
  }, []);

  return (
    <div style={{ maxWidth: 800 }}>
      <h2>Student Dashboard</h2>
      <p>Welcome, {user.username}</p>
      <h3>Reports</h3>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Faculty</th>
            <th>Lecturer</th>
            <th>Week</th>
            <th>Status</th>
            <th>PRL Comment</th>
          </tr>
        </thead>
        <tbody>
          {reports.map(r => (
            <tr key={r.id}>
              <td>{r.faculty_name}</td>
              <td>{r.lecturer_name}</td>
              <td>{r.week}</td>
              <td>{r.status}</td>
              <td>{r.prl_comment || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
