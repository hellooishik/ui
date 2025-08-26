import React, { useState } from "react";

function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:4000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) throw new Error("Invalid credentials");

      const data = await res.json();
      localStorage.setItem("adminToken", data.token);
      setMessage("✅ Login successful!");
      onLogin(); // notify App.js
    } catch (err) {
      console.error(err);
      setMessage("❌ Login failed. Try again.");
    }
  }

  return React.createElement(
    "div",
    { className: "container mt-5" },
    React.createElement("h3", null, "Admin Login"),
    message &&
      React.createElement(
        "div",
        { className: `alert ${message.startsWith("✅") ? "alert-success" : "alert-danger"}` },
        message
      ),
    React.createElement(
      "form",
      { onSubmit: handleLogin, className: "row g-3 mt-3" },
      React.createElement(
        "div",
        { className: "col-md-6" },
        React.createElement("label", { className: "form-label" }, "Email"),
        React.createElement("input", {
          type: "email",
          className: "form-control",
          value: email,
          onChange: (e) => setEmail(e.target.value),
          required: true,
        })
      ),
      React.createElement(
        "div",
        { className: "col-md-6" },
        React.createElement("label", { className: "form-label" }, "Password"),
        React.createElement("input", {
          type: "password",
          className: "form-control",
          value: password,
          onChange: (e) => setPassword(e.target.value),
          required: true,
        })
      ),
      React.createElement(
        "div",
        { className: "col-12" },
        React.createElement("button", { type: "submit", className: "btn btn-primary" }, "Login")
      )
    )
  );
}

export default AdminLogin;
