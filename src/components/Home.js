// src/components/Home.js
import React, { useEffect, useState } from "react";
import API_BASE, { authHeaders } from "../utils/api";
import DonorCard from "./DonorCard";

export default function Home() {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadDonors() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`${API_BASE}/donors/`, {
          headers: authHeaders(),
          signal: controller.signal,
        });
        const data = await res.json();
        if (res.ok) setDonors(data);
        else setError("Failed to load donors");
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error(err);
          setError("Error fetching donors");
        }
      } finally {
        setLoading(false);
      }
    }

    loadDonors();
    return () => controller.abort();
  }, []);

  const handleRequest = async (profile) => {
    const token = localStorage.getItem("access");
    if (!token) {
      alert("Please login to send request");
      return;
    }
    try {
      const res = await fetch(`${API_BASE}/requests/send/${profile.id}/`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({ message: "Please help, need blood." }),
      });
      const data = await res.json();
      if (res.ok) alert("Request sent");
      else alert(data.detail || "Failed to send request");
    } catch (err) {
      console.error(err);
      alert("Error sending request");
    }
  };

  if (loading) return <div className="container mt-4 text-center">Loading donors...</div>;
  if (error) return <div className="container mt-4"><div className="alert alert-danger">{error}</div></div>;

  return (
    <div className="container mt-4">
      
      <h2 className="mb-3 text-center">Available Blood Donors</h2>
      {donors.length === 0 ? <p className="text-center">No donors found.</p> :
        donors.map((p) => <DonorCard key={p.id} profile={p} onRequest={handleRequest} />)
      }
    </div>
  );
}
