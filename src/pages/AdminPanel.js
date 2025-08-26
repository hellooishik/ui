import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import MapView from "../components/MapView";

function AddressFields({ label, address, setAddress }) {
  return (
    <>
      <div className="col-md-3">
        <label className="form-label">{label} Line1</label>
        <input
          className="form-control"
          required
          value={address.line1}
          onChange={(e) => setAddress({ ...address, line1: e.target.value })}
        />
      </div>
      <div className="col-md-2">
        <label className="form-label">City</label>
        <input
          className="form-control"
          required
          value={address.city}
          onChange={(e) => setAddress({ ...address, city: e.target.value })}
        />
      </div>
      <div className="col-md-2">
        <label className="form-label">Postcode</label>
        <input
          className="form-control"
          required
          value={address.postcode}
          onChange={(e) => setAddress({ ...address, postcode: e.target.value })}
        />
      </div>
    </>
  );
}

function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [trips, setTrips] = useState([]);

  // create user
  const [newUser, setNewUser] = useState({ name: "", email: "", password: "" });

  // create driver
  const [newDriver, setNewDriver] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    licenseNumber: "",
    vehicleType: "truck",
  });

  // create trip
  const [tripForm, setTripForm] = useState({
    userId: "",
    driverId: "",
    pickup: { line1: "", city: "", postcode: "" },
    drop: { line1: "", city: "", postcode: "" },
    parcel: { description: "", weightKg: "" },
  });

  const [selectedTripId, setSelectedTripId] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const API = "http://localhost:4000/api";
  const token = localStorage.getItem("adminToken");

  // Fetch all data
  useEffect(() => {
    async function fetchAll() {
      try {
        if (!token) {
          setMessage("❌ Not authorized. Please login.");
          navigate("/admin");
          return;
        }

        const [uRes, dRes, tRes] = await Promise.all([
          fetch(`${API}/users`, { headers: { Authorization: `Bearer ${token}` } }),
          fetch(`${API}/drivers`, { headers: { Authorization: `Bearer ${token}` } }),
          fetch(`${API}/trips`, { headers: { Authorization: `Bearer ${token}` } }),
        ]);

        if (!uRes.ok || !dRes.ok || !tRes.ok) throw new Error("Fetch failed");

        const [usersData, driversData, tripsData] = await Promise.all([
          uRes.json(),
          dRes.json(),
          tRes.json(),
        ]);

        setUsers(Array.isArray(usersData) ? usersData : []);
        setDrivers(Array.isArray(driversData) ? driversData : []);
        setTrips(Array.isArray(tripsData) ? tripsData : []);
      } catch (err) {
        console.error(err);
        setMessage("❌ Could not load admin data. Check backend and token.");
      }
    }
    fetchAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Create user
  async function handleCreateUser(e) {
    e.preventDefault();
    try {
      const res = await fetch(`${API}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(newUser),
      });
      if (!res.ok) throw new Error(await res.text());
      const created = await res.json();
      setUsers((p) => [created, ...p]);
      setNewUser({ name: "", email: "", password: "" });
      setMessage("✅ User created");
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to create user");
    }
  }

  // Create driver
  async function handleCreateDriver(e) {
    e.preventDefault();
    try {
      const res = await fetch(`${API}/drivers`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(newDriver),
      });
      if (!res.ok) throw new Error(await res.text());
      const created = await res.json();
      setDrivers((p) => [created, ...p]);
      setNewDriver({
        name: "",
        email: "",
        phone: "",
        password: "",
        licenseNumber: "",
        vehicleType: "truck",
      });
      setMessage("✅ Driver created");
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to create driver");
    }
  }

  // Create trip
// Create trip
async function handleCreateTrip(e) {
  e.preventDefault();
  try {
    if (!token) {
      setMessage("❌ Not authorized. Please login again.");
      navigate("/admin");
      return;
    }

    // basic validation
    if (!tripForm.pickup.line1 || !tripForm.drop.line1) {
      setMessage("❌ Pickup and Drop addresses are required");
      return;
    }

    const payload = {
      userId: tripForm.userId,
      pickupAddress: {
        line1: tripForm.pickup.line1.trim(),
        city: tripForm.pickup.city.trim(),
        postcode: tripForm.pickup.postcode.trim(),
      },
      dropAddress: {
        line1: tripForm.drop.line1.trim(),
        city: tripForm.drop.city.trim(),
        postcode: tripForm.drop.postcode.trim(),
      },
      parcel: {
        description: tripForm.parcel.description.trim(),
        weightKg: Number(tripForm.parcel.weightKg) || 0,
      },
    };

    // only include driver if chosen
    if (tripForm.driverId) payload.driver = tripForm.driverId;

    const res = await fetch(`${API}/trips`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Failed to create trip");

    setTrips((p) => [data, ...p]);
    setTripForm({
      userId: "",
      driverId: "",
      pickup: { line1: "", city: "", postcode: "" },
      drop: { line1: "", city: "", postcode: "" },
      parcel: { description: "", weightKg: "" },
    });
    setMessage("✅ Trip created successfully!");
  } catch (err) {
    console.error(err);
    setMessage("❌ Failed to create trip: " + err.message);
  }
}


  function handleLogout() {
    localStorage.removeItem("adminToken");
    navigate("/admin");
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center">
        <h3>Admin Panel</h3>
        <button onClick={handleLogout} className="btn btn-danger">
          Logout
        </button>
      </div>

      {message && (
        <div className={`alert ${message.startsWith("✅") ? "alert-success" : "alert-danger"} mt-3`}>
          {message}
        </div>
      )}

      {/* User Section */}
      <div className="card mt-3 p-3">
        <h5>Create User</h5>
        <form className="row g-2" onSubmit={handleCreateUser}>
          <div className="col-md-4">
            <input required className="form-control" placeholder="Name" value={newUser.name}
              onChange={e => setNewUser({ ...newUser, name: e.target.value })} />
          </div>
          <div className="col-md-4">
            <input required type="email" className="form-control" placeholder="Email" value={newUser.email}
              onChange={e => setNewUser({ ...newUser, email: e.target.value })} />
          </div>
          <div className="col-md-3">
            <input required type="password" className="form-control" placeholder="Password" value={newUser.password}
              onChange={e => setNewUser({ ...newUser, password: e.target.value })} />
          </div>
          <div className="col-md-1">
            <button className="btn btn-success w-100" type="submit">Add</button>
          </div>
        </form>

        <ul className="list-group mt-3">
          {users.map(u => (
            <li key={u._id} className="list-group-item">
              {u.name} — {u.email} — {u.role}
            </li>
          ))}
        </ul>
      </div>

      {/* Driver Section */}
      <div className="card mt-3 p-3">
        <h5>Create Driver</h5>
        <form className="row g-2" onSubmit={handleCreateDriver}>
          <div className="col-md-3"><input required className="form-control" placeholder="Name"
            value={newDriver.name} onChange={e => setNewDriver({ ...newDriver, name: e.target.value })} /></div>
          <div className="col-md-3"><input required type="email" className="form-control" placeholder="Email"
            value={newDriver.email} onChange={e => setNewDriver({ ...newDriver, email: e.target.value })} /></div>
          <div className="col-md-2"><input required className="form-control" placeholder="Phone"
            value={newDriver.phone} onChange={e => setNewDriver({ ...newDriver, phone: e.target.value })} /></div>
          <div className="col-md-2"><input required type="password" className="form-control" placeholder="Password"
            value={newDriver.password} onChange={e => setNewDriver({ ...newDriver, password: e.target.value })} /></div>
          <div className="col-md-2"><input required className="form-control" placeholder="License #"
            value={newDriver.licenseNumber} onChange={e => setNewDriver({ ...newDriver, licenseNumber: e.target.value })} /></div>
          <div className="col-12 mt-2">
            <button className="btn btn-primary" type="submit">Create Driver</button>
          </div>
        </form>

        <ul className="list-group mt-3">
          {drivers.map(d => (
            <li key={d._id} className="list-group-item">
              {d.name} — {d.email} — {d.phone}
            </li>
          ))}
        </ul>
      </div>

      {/* Trip Section */}
      <div className="card mt-3 p-3">
        <h5>Create Trip</h5>
        <form className="row g-2" onSubmit={handleCreateTrip}>
          {/* User */}
          <div className="col-md-3">
            <label className="form-label">User</label>
            <select className="form-select" required value={tripForm.userId}
              onChange={e => setTripForm({ ...tripForm, userId: e.target.value })}>
              <option value="">(select user)</option>
              {users.map(u => <option key={u._id} value={u._id}>{u.name}</option>)}
            </select>
          </div>

          {/* Driver */}
          <div className="col-md-3">
            <label className="form-label">Driver (optional)</label>
            <select className="form-select" value={tripForm.driverId}
              onChange={e => setTripForm({ ...tripForm, driverId: e.target.value })}>
              <option value="">(select driver)</option>
              {drivers.map(d => <option key={d._id} value={d._id}>{d.name}</option>)}
            </select>
          </div>

          {/* Pickup */}
          <AddressFields
            label="Pickup"
            address={tripForm.pickup}
            setAddress={(val) => setTripForm({ ...tripForm, pickup: val })}
          />

          {/* Drop */}
          <AddressFields
            label="Drop"
            address={tripForm.drop}
            setAddress={(val) => setTripForm({ ...tripForm, drop: val })}
          />

          {/* Parcel */}
          <div className="col-md-4 mt-2">
            <label className="form-label">Parcel Description</label>
            <input
              className="form-control"
              required
              value={tripForm.parcel.description}
              onChange={e => setTripForm({ ...tripForm, parcel: { ...tripForm.parcel, description: e.target.value } })}
            />
          </div>
          <div className="col-md-2 mt-2">
            <label className="form-label">Weight (Kg)</label>
            <input
              type="number"
              min="0.1"
              step="0.1"
              className="form-control"
              required
              value={tripForm.parcel.weightKg}
              onChange={e => setTripForm({ ...tripForm, parcel: { ...tripForm.parcel, weightKg: e.target.value } })}
            />
          </div>

          <div className="col-12 mt-3">
            <button className="btn btn-warning" type="submit">Create Trip</button>
          </div>
        </form>

        <ul className="list-group mt-3">
          {trips.map(tr => (
            <li key={tr._id} className="list-group-item" onClick={() => setSelectedTripId(tr._id)}>
              {tr.code || tr._id} — {tr.pickupAddress?.line1} → {tr.dropAddress?.line1} ({tr.parcel?.description}, {tr.parcel?.weightKg}kg)
            </li>
          ))}
        </ul>
      </div>

      {/* Map */}
      {selectedTripId && (
        <div className="mt-3">
          <MapView tripId={selectedTripId} />
        </div>
      )}
    </div>
  );
}

export default AdminPanel;
