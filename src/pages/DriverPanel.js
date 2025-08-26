import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function DriverPanel() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [driver, setDriver] = useState(null);
  const [trips, setTrips] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const API = "http://localhost:4000/api/drivers"; // Updated base URL
  const token = localStorage.getItem("driverToken");

  // Check login state
  useEffect(() => {
    async function fetchProfile() {
      if (!token) return;
      try {
        const res = await fetch(`${API}/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Not logged in");
        const data = await res.json();
        setDriver(data);
      } catch {
        setDriver(null);
        localStorage.removeItem("driverToken");
      }
    }
    fetchProfile();
  }, [token]);

  // Fetch assigned trips
  useEffect(() => {
    if (!token) return;
    async function fetchTrips() {
      try {
        const res = await fetch(`${API}/assigned`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Failed to load trips");
        const data = await res.json();
        setTrips(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
      }
    }
    fetchTrips();
  }, [token]);

  // Handle login
  async function handleLogin(e) {
    e.preventDefault();
    try {
      const res = await fetch(`${API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");
      localStorage.setItem("driverToken", data.token);
      setDriver(data.driver);
      setMessage("✅ Login successful");
    } catch (err) {
      setMessage("❌ " + err.message);
    }
  }

  // Logout
  function handleLogout() {
    localStorage.removeItem("driverToken");
    setDriver(null);
    setTrips([]);
    setMessage("✅ Logged out");
    navigate("/driver");
  }

  // Respond to trip (accept/reject)
  async function handleRespondTrip(id, response) {
    try {
      const res = await fetch(`${API}/${id}/respond`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ response }),
      });
      if (!res.ok) throw new Error(await res.text());
      const updatedTrip = await res.json();
      setTrips(trips.map(t => (t._id === id ? updatedTrip : t)));
    } catch (err) {
      setMessage("❌ Failed to update trip status");
    }
  }

  if (!driver) {
    return (
      <div className="container mt-4">
        <h3>Driver Login</h3>
        {message && <div className="alert alert-danger">{message}</div>}
        <form onSubmit={handleLogin} className="card p-3">
          <input
            type="email"
            className="form-control mb-2"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            className="form-control mb-2"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="btn btn-primary" type="submit">
            Login
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center">
        <h3>Driver Dashboard</h3>
        <button onClick={handleLogout} className="btn btn-danger">
          Logout
        </button>
      </div>

      {message && (
        <div
          className={`alert ${
            message.startsWith("✅") ? "alert-success" : "alert-danger"
          } mt-3`}
        >
          {message}
        </div>
      )}

      <h5 className="mt-4">Welcome, {driver.name}</h5>

      <div className="card mt-3 p-3">
        <h5>Assigned Trips</h5>
        {trips.length === 0 && <p>No trips assigned</p>}
        <ul className="list-group">
          {trips.map((t) => (
            <li key={t._id} className="list-group-item">
              <div>
                <b>{t.code || t._id}</b> — {t.pickupAddress?.line1} →{" "}
                {t.dropAddress?.line1} ({t.parcel?.description},{" "}
                {t.parcel?.weightKg}kg)
              </div>
              <div>Status: {t.status}</div>
              {t.status === "pending" && (
                <div className="mt-2">
                  <button
                    onClick={() => handleRespondTrip(t._id, "accepted")}
                    className="btn btn-success btn-sm me-2"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => handleRespondTrip(t._id, "rejected")}
                    className="btn btn-danger btn-sm"
                  >
                    Reject
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default DriverPanel;
