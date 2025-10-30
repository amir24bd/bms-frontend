import React, { useEffect, useState } from 'react';
import API_BASE from '../utils/api';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard(){
  const [stats, setStats] = useState(null);
  const navigate = useNavigate();
  useEffect(()=> {
    const user = localStorage.getItem('user');
    if(!user) navigate('/login');
    else fetchStats();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[]);

  async function fetchStats(){
    const token = localStorage.getItem('access');
    const res = await fetch(`${API_BASE}/admin/stats/`, {
      headers: {'Authorization': `Bearer ${token}`}
    });
    if (!res.ok) {
      setStats(null);
      return;
    }
    const data = await res.json();
    setStats(data);
  }

  if(!stats) return <p>Loading...</p>;
  return (
    <div className="container mt-4">
      <h2>Admin Dashboard</h2>
      <ul className="list-group">
        <li className="list-group-item">Total donors: {stats.donors}</li>
        <li className="list-group-item">Total patients: {stats.patients}</li>
        <li className="list-group-item">Pending requests: {stats.pending_requests}</li>
      </ul>
    </div>
  );
}
