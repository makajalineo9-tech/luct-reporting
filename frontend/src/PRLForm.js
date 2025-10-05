import React, { useEffect, useState } from 'react';

export default function PRLForm({ user }) {
  const [reports, setReports] = useState([]);
  const [comments, setComments] = useState({});

  useEffect(() => {
    fetch('http://localhost:5000/api/reports')
      .then(res => res.json())
      .then(data => setReports(data))
      .catch(err => alert('Failed to fetch reports'));
  }, []);

  const submitComment = async (id) => {
    const comment = comments[id] || '';
    try {
      const res = await fetch(`http://localhost:5000/api/reports/${id}/prl-comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prl_comment: comment })
      });
      if (res.ok) alert('Comment added'); 
      else alert('Failed to add comment');
    } catch (err) {
      alert('Failed to connect to server');
    }
  };

  return (
    <div style={{ maxWidth: 800 }}>
      <h2>PRL Dashboard</h2>
      <p>Welcome, {user.username}</p>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Lecturer</th>
            <th>Week</th>
            <th>Content</th>
            <th>PRL Comment</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {reports.map(r => (
            <tr key={r.id}>
              <td>{r.lecturer_name}</td>
              <td>{r.week}</td>
              <td>{r.content}</td>
              <td>
                <input 
                  value={comments[r.id] || r.prl_comment || ''} 
                  onChange={e => setComments({...comments, [r.id]: e.target.value})} 
                />
              </td>
              <td><button onClick={() => submitComment(r.id)}>Submit</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
