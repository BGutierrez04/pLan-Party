import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/login";
import Register from "./pages/register";
import Profile from "./pages/profile";
import Home from "./pages/home";
import Search from "./pages/search";
import Schedule from "./pages/schedule";

import "./App.css";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/profile" element={<Profile />} />

      <Route path="/home" element={<Home />} />

      <Route path="/search" element={<Search />} />

      <Route path="/schedule" element={<Schedule />} />
    </Routes>
  );
}
