import React, { useEffect, useState } from 'react';

export default function PLForm({ user }) {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/reports')
      .then(res => res.json())
      .then(data => setReports(data.filter(r => r.status==='Reviewed')))
      .catch(err => alert('Failed to fetch reports'));
  }, []);

  return (
    <div style={{ maxWidth: 800 }}>
      <h2>PL Dashboard</h2>
      <p>Welcome, {user.username}</p>
      <h3>PRL-Approved Reports</h3>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Lecturer</th>
            <th>Week</th>
            <th>Content</th>
            <th>PRL Comment</th>
          </tr>
        </thead>
        <tbody>
          {reports.map(r => (
            <tr key={r.id}>
              <td>{r.lecturer_name}</td>
              <td>{r.week}</td>
              <td>{r.content}</td>
              <td>{r.prl_comment}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
