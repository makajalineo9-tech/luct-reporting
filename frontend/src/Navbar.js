import React from 'react';
export default function Navbar({user,onLogout}){
  return (<div style={{display:'flex',gap:10,alignItems:'center'}}>
    <button onClick={onLogout}>Logout</button>
    <div>Role: {user.role}</div>
  </div>);
}
