import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return React.createElement(
    "div",
    null,

    // Navbar
    React.createElement(
      "nav",
      { className: "navbar navbar-expand-lg navbar-dark bg-dark" },
      React.createElement(
        "div",
        { className: "container-fluid" },
        React.createElement(
          Link,
          { className: "navbar-brand", to: "/" },
          "Ahmed Movers"
        ),
        React.createElement(
          "button",
          {
            className: "navbar-toggler",
            type: "button",
            "data-bs-toggle": "collapse",
            "data-bs-target": "#navbarNav",
            "aria-controls": "navbarNav",
            "aria-expanded": "false",
            "aria-label": "Toggle navigation",
          },
          React.createElement("span", { className: "navbar-toggler-icon" })
        ),
        React.createElement(
          "div",
          { className: "collapse navbar-collapse", id: "navbarNav" },
          React.createElement(
            "ul",
            { className: "navbar-nav ms-auto" },
            React.createElement(
              "li",
              { className: "nav-item" },
              React.createElement(
                Link,
                { className: "nav-link", to: "/admin" },
                "Admin Panel"
              )
            ),
            React.createElement(
              "li",
              { className: "nav-item" },
              React.createElement(
                Link,
                { className: "nav-link", to: "/driver" },
                "Driver Panel"
              )
            ),
            React.createElement(
              "li",
              { className: "nav-item" },
              React.createElement(
                Link,
                { className: "nav-link", to: "/track" },
                "Track Trip"
              )
            )
          )
        )
      )
    ),

    // Hero Section
    React.createElement(
      "header",
      { className: "bg-light text-dark text-center py-5" },
      React.createElement("h1", { className: "display-4 fw-bold" }, "Welcome to Movers"),
      React.createElement(
        "p",
        { className: "lead mt-3" },
        "Reliable truck transportation with real-time tracking for Admins, Drivers, and Customers."
      ),
      React.createElement(
        Link,
        { to: "/track", className: "btn btn-primary btn-lg mt-3" },
        "Track Your Truck"
      )
    ),

    // Features Section
    React.createElement(
      "section",
      { className: "container text-center my-5" },
      React.createElement(
        "div",
        { className: "row" },
        React.createElement(
          "div",
          { className: "col-md-4" },
          React.createElement("i", { className: "bi bi-truck display-4 text-primary" }),
          React.createElement("h4", { className: "mt-3" }, "Driver Allocation"),
          React.createElement("p", null, "Admins can assign drivers to trips instantly.")
        ),
        React.createElement(
          "div",
          { className: "col-md-4" },
          React.createElement("i", { className: "bi bi-map display-4 text-success" }),
          React.createElement("h4", { className: "mt-3" }, "Real-Time Tracking"),
          React.createElement("p", null, "Users and Admins can track trucks live on the map.")
        ),
        React.createElement(
          "div",
          { className: "col-md-4" },
          React.createElement("i", { className: "bi bi-shield-check display-4 text-danger" }),
          React.createElement("h4", { className: "mt-3" }, "Safe & Reliable"),
          React.createElement("p", null, "Secured trips with instant updates and notifications.")
        )
      )
    )
  );
}

export default Home;
