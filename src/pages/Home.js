// src/pages/Home.js
import React, { useEffect, useState } from 'react';
import api from '../api';
import DonorCard from '../components/DonorCard';
import { isAuthenticated, getUser } from '../utils/auth';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [donors, setDonors] = useState([]);
  const [blood, setBlood] = useState('');
  const [city, setCity] = useState('');
  const [available, setAvailable] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function load() {
    setLoading(true);
    try {
      const q = {};
      if (blood) q.blood = blood;
      if (city) q.city = city;
      if (available) q.available = 'true';
      const res = await api.listDonors(q);
      setDonors(res);
    } catch (err) {
      console.error(err);
      alert(err.message || 'Failed to load donors');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function handleSearch(e) {
    e.preventDefault();
    await load();
  }

  async function handleRequestClick(profile) {
    if (!isAuthenticated()) {
      navigate('/login');
      return;
    }
    const me = getUser();
    if (!me) { navigate('/login'); return; }
    // only patients can send requests (frontend guard)
    // role stored on backend profile; we don't have role in user object necessarily.
    // We'll attempt to call API and let backend enforce role.
    try {
      const msg = window.prompt('Optional message to donor', '');
      await api.sendRequest(profile.id, { message: msg || '' });
      alert('Request sent successfully.');
    } catch (err) {
      alert(err.data?.detail || err.message);
    }
  }

  return (
    <div className="container py-4">
      <h2 className="mb-3">Available Donors</h2>

      <form className="row g-2 align-items-end mb-4" onSubmit={handleSearch}>
        <div className="col-md-3">
          <label className="form-label">Blood Group</label>
          <select className="form-select" value={blood} onChange={e => setBlood(e.target.value)}>
            <option value="">All</option>
            {['A+','A-','B+','B-','O+','O-','AB+','AB-'].map(bg => <option key={bg}>{bg}</option>)}
          </select>
        </div>
        <div className="col-md-3">
          <label className="form-label">City</label>
          <input className="form-control" value={city} onChange={e => setCity(e.target.value)} placeholder="City" />
        </div>
        <div className="col-md-2">
          <label className="form-label">Available now</label>
          <div>
            <input id="avail" type="checkbox" checked={available} onChange={e => setAvailable(e.target.checked)} />
            <label htmlFor="avail" className="ms-2">Only available</label>
          </div>
        </div>
        <div className="col-md-2">
          <button className="btn btn-primary">Search</button>
        </div>
      </form>

      {loading ? <div>Loading...</div> : (
        donors.length === 0 ? <p>No donors found.</p> : donors.map(d => (
          <DonorCard key={d.id} profile={d} onRequestClick={handleRequestClick} />
        ))
      )}
    </div>
  );
}
