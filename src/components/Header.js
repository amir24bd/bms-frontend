import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // read user from localStorage safely
  const readUserFromStorage = () => {
    try {
      const raw = localStorage.getItem("user");
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      console.error("Failed to parse user from localStorage", e);
      return null;
    }
  };

  useEffect(() => {
    // initial load
    setUser(readUserFromStorage());

    // handle custom auth change
    const handleAuthChange = () => setUser(readUserFromStorage());

    // handle storage event (other tabs)
    const onStorage = (e) => {
      if (e.key === "user" || e.key === "access" || e.key === "refresh") {
        setUser(readUserFromStorage());
      }
    };

    window.addEventListener("authChange", handleAuthChange);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("authChange", handleAuthChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("user");
    // notify other components in same tab
    window.dispatchEvent(new Event("authChange"));
    setUser(null);
    navigate("/login");
  };

  const getDashboardLink = () => {
    if (!user) return "/";
    if (user.is_staff) return "/dashboard/admin";
    if (user.profile && user.profile.role === "donor") return "/dashboard/donor";
    if (user.profile && user.profile.role === "patient") return "/dashboard/patient";
    return "/";
  };

  // Display name resolution:
  const displayName = (() => {
    if (!user) return "";
    // backend now returns user.name (from serializer) and user.profile.name as well
    if (user.name) return user.name;
    if (user.profile && user.profile.name) return user.profile.name;
    if (user.username) return user.username;
    if (user.email) return user.email;
    return "";
  })();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: '#442275'}}>
      <div className="container">
        <Link className="navbar-brand text-warning" to="/">
          BMS
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navmenu"
          aria-controls="navmenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navmenu">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>
            {user && (
              <li className="nav-item">
                <Link className="nav-link" to={getDashboardLink()}>
                  Dashboard
                </Link>
              </li>
            )}
          </ul>

          <ul className="navbar-nav">
            {!user && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/register">
                    Register
                  </Link>
                </li>
              </>
            )}

            {user && (
              <>
                <li className="nav-item nav-link text-white">
                  <div style={{ lineHeight: 1 }}>
                    <strong>{displayName}</strong>
                  </div>
                </li>
                <li className="nav-item">
                  <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
