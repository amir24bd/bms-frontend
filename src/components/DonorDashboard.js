// src/components/DashboardDonor.js
import React, { useEffect, useState } from "react";
import API_BASE, { authHeaders } from "../utils/api";

export default function DashboardDonor() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadRequests = async (controller = null) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/requests/donor/`, {
        headers: authHeaders(),
        signal: controller ? controller.signal : undefined,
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

  const respond = async (requestId, status) => {
    try {
      const res = await fetch(`${API_BASE}/requests/respond/${requestId}/`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (res.ok) {
        alert("Response saved successfully!");
        // refresh donor requests list
        loadRequests();
      } else {
        alert(data.detail || "Failed to update request");
      }
    } catch (err) {
      console.error(err);
      alert("Error responding to request");
    }
  };

  return (
    <div className="container mt-4">
      <h3>Requests For You</h3>
      {loading && <div>Loading...</div>}
      {!loading && requests.length === 0 && <div>No requests.</div>}
      {requests.map((r) => (
        <div className="card mb-2 shadow-sm" key={r.id}>
          <div className="card-body d-flex justify-content-between align-items-center">
            <div>
              <strong>From:</strong> {r.requester_profile?.name} <br />
              <small>{r.message}</small>
            </div>
            <div>
              <div className="mb-2">
                Status:{" "}
                <strong
                  className={
                    r.status === "accepted"
                      ? "text-success"
                      : r.status === "rejected"
                      ? "text-danger"
                      : "text-muted"
                  }
                >
                  {r.status}
                </strong>
              </div>
              {r.status === "pending" && (
                <>
                  <button
                    className="btn btn-success btn-sm me-2"
                    onClick={() => respond(r.id, "accepted")}
                  >
                    Accept
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => respond(r.id, "rejected")}
                  >
                    Reject
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
