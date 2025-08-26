import React, { useState } from "react";
import MapView from "../components/MapView";

function TrackTrip() {
  const [tripId, setTripId] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return React.createElement(
    "div",
    { className: "container mt-4" },
    React.createElement("h3", null, "Track Your Shipment"),
    React.createElement(
      "form",
      { onSubmit: handleSubmit, className: "mb-3" },
      React.createElement(
        "div",
        { className: "input-group" },
        React.createElement("input", {
          type: "text",
          className: "form-control",
          placeholder: "Enter Trip ID",
          value: tripId,
          onChange: function (e) {
            setTripId(e.target.value);
          },
        }),
        React.createElement("button", { type: "submit", className: "btn btn-primary" }, "Track")
      )
    ),
    submitted && React.createElement(MapView, { tripId: tripId })
  );
}

export default TrackTrip;
