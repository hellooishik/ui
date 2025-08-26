// src/socket.js
import { io } from "socket.io-client";

const token = localStorage.getItem("token"); // adminToken or driverToken

const socket = io("http://localhost:4000", {
  transports: ["websocket"], // use websocket only
  auth: {
    token, // JWT from login
  },
  withCredentials: true,
});

export default socket;
