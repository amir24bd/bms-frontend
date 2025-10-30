// src/components/Register.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE from "../utils/api";

const BLOOD_GROUPS = ["A+","A-","B+","B-","O+","O-","AB+","AB-"];

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [blood, setBlood] = useState("O+");
  const [city, setCity] = useState("");
  const [role, setRole] = useState("patient");
  const [everDonated, setEverDonated] = useState(false);
  const [lastDonation, setLastDonation] = useState("");
  const [photo, setPhoto] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submitRegister = async (e) => {
    e.preventDefault();
    setError("");
    if (password !== confirm) { setError("Passwords do not match"); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters"); return; }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("blood_group", blood);
    formData.append("city", city);
    formData.append("role", role);
    formData.append("ever_donated", everDonated ? "true" : "false");
    if (everDonated && lastDonation) formData.append("last_donation", lastDonation);
    if (photo) formData.append("photo", photo);

    try {
      const res = await fetch(`${API_BASE}/users/register/`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(JSON.stringify(data));
        return;
      }

      // Save tokens and user
      if (data.access) localStorage.setItem("access", data.access);
      if (data.refresh) localStorage.setItem("refresh", data.refresh);
      if (data.user) localStorage.setItem("user", JSON.stringify(data.user));

      // notify app
      window.dispatchEvent(new Event("authChange"));
      window.dispatchEvent(new StorageEvent("storage", { key: "user", newValue: localStorage.getItem("user") }));

      // go to Home so the navbar updates
      navigate("/");
    } catch (err) {
      console.error(err);
      setError("Registration failed");
    }
  };

  return (
    <div className="row justify-content-center mt-4">
      <div className="col-md-7">
        <div className="card p-4 bg-primary bg-opacity-10">
          <h3>Register</h3>
          {error && <div className="alert alert-danger">{error}</div>}
          <form onSubmit={submitRegister}>
            <div className="mb-2"><label>Name</label><input className="form-control" value={name} onChange={(e)=>setName(e.target.value)} required/></div>
            <div className="mb-2"><label>Email</label><input type="email" className="form-control" value={email} onChange={(e)=>setEmail(e.target.value)} required/></div>

            <div className="mb-2">
              <label>Blood Group</label>
              <select className="form-select" value={blood} onChange={(e)=>setBlood(e.target.value)}>
                {BLOOD_GROUPS.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>

            <div className="mb-2"><label>City</label><input className="form-control" value={city} onChange={(e)=>setCity(e.target.value)} required/></div>

            <div className="mb-2">
              <label>Role</label>
              <select className="form-select" value={role} onChange={(e)=>setRole(e.target.value)}>
                <option value="patient">Patient</option>
                <option value="donor">Donor</option>
              </select>
            </div>

            {role === "donor" && (
              <>
                <div className="mb-2">
                  <label>Ever Donated?</label><br/>
                  <div className="form-check form-check-inline">
                    <input className="form-check-input" type="radio" checked={!everDonated} onChange={()=>setEverDonated(false)} />
                    <label className="form-check-label">No</label>
                  </div>
                  <div className="form-check form-check-inline">
                    <input className="form-check-input" type="radio" checked={everDonated} onChange={()=>setEverDonated(true)} />
                    <label className="form-check-label">Yes</label>
                  </div>
                </div>
                {everDonated && <div className="mb-2"><label>Last Donation</label><input type="date" className="form-control" value={lastDonation} onChange={(e)=>setLastDonation(e.target.value)} /></div>}
              </>
            )}

            <div className="mb-2"><label>Photo (optional)</label><input type="file" accept="image/*" className="form-control" onChange={(e)=>setPhoto(e.target.files[0])} /></div>

            <div className="mb-2"><label>Password</label><input type="password" className="form-control" value={password} onChange={(e)=>setPassword(e.target.value)} required/></div>
            <div className="mb-2"><label>Confirm Password</label><input type="password" className="form-control" value={confirm} onChange={(e)=>setConfirm(e.target.value)} required/></div>

            <button className="btn btn-primary">Register</button>
          </form>
        </div>
      </div>
    </div>
  );
}
