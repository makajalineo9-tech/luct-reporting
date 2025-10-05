import React, {useState} from 'react';
import StudentForm from './StudentForm';
import LecturerForm from './LecturerForm';
import PRLForm from './PRLForm';
import PLForm from './PLForm';

export default function Login(){
  const [username,setUsername]=useState('');
  const [password,setPassword]=useState('');
  const [user, setUser] = useState(null);

  const submit=async(e)=>{
    e.preventDefault();
    try{
   const res = await fetch('http://localhost:5000/api/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username, password })
});

      const j = await res.json();
      if(res.ok){
        setUser(j.user); // store logged-in user
      } else {
        alert(j.error || 'Login failed');
      }
    }catch(err){
      alert('Failed to connect to server');
    }
  };

  // Render forms based on role
  if(user){
    switch(user.role){
      case 'Student': return <StudentForm user={user} />;
      case 'Lecturer': return <LecturerForm user={user} />;
      case 'PRL': return <PRLForm user={user} />;
      case 'PL': return <PLForm user={user} />;
      default: return <div>Unknown role</div>;
    }
  }

  return (
    <form onSubmit={submit} style={{maxWidth:400}}>
      <h2>Login</h2>
      <div><input placeholder='username' value={username} onChange={e=>setUsername(e.target.value)} /></div>
      <div><input placeholder='password' type='password' value={password} onChange={e=>setPassword(e.target.value)} /></div>
      <button type='submit'>Login</button>
    </form>
  );
}
