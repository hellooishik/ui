import React, { useState } from "react";

function TripForm({ users = [], drivers = [], onTripCreated }) {
  const [userId, setUserId] = useState("");
  const [driverId, setDriverId] = useState("");
  const [pickup, setPickup] = useState({ line1: "", city: "", postcode: "" });
  const [drop, setDrop] = useState({ line1: "", city: "", postcode: "" });
  const [parcel, setParcel] = useState({ description: "", weightKg: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    const newTrip = {
      userId,
      driverId: driverId || null, // optional
      pickup,
      drop,
      parcel,
    };

    try {
      const res = await fetch("http://localhost:5000/api/trips", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newTrip),
      });

      if (!res.ok) {
        throw new Error("Failed to create trip");
      }

      const data = await res.json();
      setSuccess("Trip created successfully ✅");

      if (onTripCreated) {
        onTripCreated(data); // send back new trip to parent
      }

      // reset form
      setUserId("");
      setDriverId("");
      setPickup({ line1: "", city: "", postcode: "" });
      setDrop({ line1: "", city: "", postcode: "" });
      setParcel({ description: "", weightKg: "" });
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="row g-3 mt-3">
      {/* User Select */}
      <div className="col-md-3">
        <label className="form-label">User</label>
        <select
          className="form-select"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          required
        >
          <option value="">Select User</option>
          {users.map((u) => (
            <option key={u._id} value={u._id}>
              {u.name}
            </option>
          ))}
        </select>
      </div>

      {/* Driver Select */}
      <div className="col-md-3">
        <label className="form-label">Driver (optional)</label>
        <select
          className="form-select"
          value={driverId}
          onChange={(e) => setDriverId(e.target.value)}
        >
          <option value="">Select Driver</option>
          {drivers.map((d) => (
            <option key={d._id} value={d._id}>
              {d.name}
            </option>
          ))}
        </select>
      </div>

      {/* Pickup */}
      <div className="col-md-3">
        <label className="form-label">Pickup Line1</label>
        <input
          className="form-control"
          value={pickup.line1}
          onChange={(e) => setPickup({ ...pickup, line1: e.target.value })}
          required
        />
      </div>
      <div className="col-md-2">
        <label className="form-label">Pickup City</label>
        <input
          className="form-control"
          value={pickup.city}
          onChange={(e) => setPickup({ ...pickup, city: e.target.value })}
          required
        />
      </div>
      <div className="col-md-2">
        <label className="form-label">Pickup Postcode</label>
        <input
          className="form-control"
          value={pickup.postcode}
          onChange={(e) => setPickup({ ...pickup, postcode: e.target.value })}
          required
        />
      </div>

      {/* Drop */}
      <div className="col-md-3">
        <label className="form-label">Drop Line1</label>
        <input
          className="form-control"
          value={drop.line1}
          onChange={(e) => setDrop({ ...drop, line1: e.target.value })}
          required
        />
      </div>
      <div className="col-md-2">
        <label className="form-label">Drop City</label>
        <input
          className="form-control"
          value={drop.city}
          onChange={(e) => setDrop({ ...drop, city: e.target.value })}
          required
        />
      </div>
      <div className="col-md-2">
        <label className="form-label">Drop Postcode</label>
        <input
          className="form-control"
          value={drop.postcode}
          onChange={(e) => setDrop({ ...drop, postcode: e.target.value })}
          required
        />
      </div>

      {/* Parcel */}
      <div className="col-md-4">
        <label className="form-label">Parcel Description</label>
        <input
          className="form-control"
          value={parcel.description}
          onChange={(e) =>
            setParcel({ ...parcel, description: e.target.value })
          }
          required
        />
      </div>
      <div className="col-md-2">
        <label className="form-label">Weight (Kg)</label>
        <input
          type="number"
          min="0.1"
          step="0.1"
          className="form-control"
          value={parcel.weightKg}
          onChange={(e) => setParcel({ ...parcel, weightKg: e.target.value })}
          required
        />
      </div>

      {/* Messages */}
      {error && <div className="col-12 text-danger">{error}</div>}
      {success && <div className="col-12 text-success">{success}</div>}

      {/* Submit */}
      <div className="col-12">
        <button type="submit" className="btn btn-warning" disabled={loading}>
          {loading ? "Creating..." : "Create Trip"}
        </button>
      </div>
    </form>
  );
}

export default TripForm;
