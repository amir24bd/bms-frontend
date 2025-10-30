import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_BASE from "../utils/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(`${API_BASE}/users/login/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.detail || JSON.stringify(data));
        return;
      }

      // Save tokens and user
      if (data.access) localStorage.setItem("access", data.access);
      if (data.refresh) localStorage.setItem("refresh", data.refresh);
      if (data.user) localStorage.setItem("user", JSON.stringify(data.user));
      else {
        // fallback: create a minimal user object
        const minimal = { username: email, email };
        localStorage.setItem("user", JSON.stringify(minimal));
      }

      // notify rest of app in same tab & other tabs
      window.dispatchEvent(new Event("authChange"));
      window.dispatchEvent(new StorageEvent("storage", { key: "user", newValue: localStorage.getItem("user") }));

      // go to Home so navbar shows Dashboard immediately
      navigate("/");
    } catch (err) {
      console.error(err);
      setError("Login failed");
    }
  };

  return (
    <div className="row justify-content-center mt-4">
      <div className="col-md-5">
        <div className="card p-4 bg-primary bg-opacity-10">
          <h3>Login</h3>
          {error && <div className="alert alert-danger">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="mb-2">
              <label>Email</label>
              <input className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="mb-2">
              <label>Password</label>
              <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>           
            <div className="d-flex justify-content-between align-items-center mt-3">
              <button className="btn btn-primary">Login</button>
              <Link to="/register">Register Now</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
