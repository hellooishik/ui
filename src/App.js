import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AdminPanel from "./pages/AdminPanel";
import AdminLogin from "./pages/AdminLogin";
import DriverPanel from "./pages/DriverPanel";
import TrackTrip from "./pages/TrackTrip";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "leaflet/dist/leaflet.css";

function App() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(
    !!localStorage.getItem("adminToken")
  );

  return React.createElement(
    BrowserRouter,
    null,
    React.createElement(
      Routes,
      null,
      React.createElement(Route, { path: "/", element: React.createElement(Home) }),
      React.createElement(Route, {
        path: "/admin",
        element: isAdminLoggedIn
          ? React.createElement(AdminPanel)
          : React.createElement(AdminLogin, { onLogin: () => setIsAdminLoggedIn(true) }),
      }),
      React.createElement(Route, { path: "/driver", element: React.createElement(DriverPanel) }),
      React.createElement(Route, { path: "/track", element: React.createElement(TrackTrip) })
    )
  );
}

export default App;
