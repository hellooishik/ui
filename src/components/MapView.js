import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import socket from "../socket"; // your socket.io-client instance

function MapView({ tripId }) {
  const [loc, setLoc] = useState(null);

  useEffect(() => {
    if (!tripId) return;
    // join watch room for the trip
    socket.emit("watch:trip", { tripId });

    socket.on("driver:location", (data) => {
      // server sends { driverId, tripId, coords: { lat, lng, heading, speed } }
      if (data && data.tripId === tripId) {
        setLoc({ lat: data.coords.lat, lng: data.coords.lng, heading: data.coords.heading });
      }
    });

    return () => {
      socket.emit("unwatch:trip", { tripId });
      socket.off("driver:location");
    };
  }, [tripId]);

  const center = loc ? [loc.lat, loc.lng] : [51.505, -0.09];

  return (
    <div>
      <MapContainer center={center} zoom={13} style={{ height: "400px", width: "100%" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {loc && <Marker position={[loc.lat, loc.lng]}><Popup>Truck location</Popup></Marker>}
      </MapContainer>
    </div>
  );
}

export default MapView;
