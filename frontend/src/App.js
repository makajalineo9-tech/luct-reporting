import React, { useState, useEffect } from 'react';
import Login from './Login';
import Navbar from './Navbar';
import StudentForm from './StudentForm';
import LecturerFormComponent from './LecturerForm';
import PRLForm from './PRLForm';
import PLForm from './PLForm';

export default function App() {
  // Persistent login from localStorage
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('luct_user');
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    if (user) localStorage.setItem('luct_user', JSON.stringify(user));
    else localStorage.removeItem('luct_user');
  }, [user]);

  // Logout handler
  const handleLogout = () => setUser(null);

  if (!user) return <Login onLogin={setUser} />;

  // Render based on role
  let content;
  switch (user.role) {
    case 'Student':
      content = <StudentForm user={user} />;
      break;
    case 'Lecturer':
      content = <LecturerFormComponent user={user} />; // use imported component
      break;
    case 'PRL':
      content = <PRLForm user={user} />;
      break;
    case 'PL':
      content = <PLForm user={user} />;
      break;
    default:
      content = <div>Unknown role</div>;
  }

  return (
    <div style={{ padding: 20 }}>
      <Navbar user={user} onLogout={handleLogout} />
      <h2>
        Welcome, {user.username} ({user.role})
      </h2>
      {content}
    </div>
  );
}

