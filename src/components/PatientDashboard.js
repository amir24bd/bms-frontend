// src/components/DashboardPatient.js
import React, { useEffect, useState } from "react";
import API_BASE, { authHeaders } from "../utils/api";

export default function DashboardPatient() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadRequests = async (controller = null) => {
    setLoading(true);
    try {
      const signal = controller ? controller.signal : undefined;
      const res = await fetch(`${API_BASE}/requests/patient/`, {
        headers: authHeaders(),
        signal,
      });
      const data = await res.json();
      if (res.ok) setRequests(data);
      else setRequests([]);
    } catch (err) {
      if (err.name !== "AbortError") console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    loadRequests(controller);
    return () => controller.abort();
  }, []);

  return (
    <div className="container mt-4">
      <h3>Requests You Made</h3>
      {loading && <div>Loading...</div>}
      {!loading && requests.length === 0 && <div>You have not made any requests yet.</div>}
      {requests.map((r) => (
        <div className="card mb-2" key={r.id}>
          <div className="card-body">
            <div><strong>To:</strong> {r.donor_profile?.name}</div>
            <div><strong>Message:</strong> {r.message}</div>
            <div><strong>Status:</strong> {r.status}</div>
            <div><small>Requested at: {new Date(r.requested_at).toLocaleString()}</small></div>
          </div>
        </div>
      ))}
    </div>
  );
}
