import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/register";
import Profile from "./pages/profile";
<<<<<<< HEAD
import ApiTest from "./ApiTest";
=======
import Home from "./pages/home";
>>>>>>> 156f7720bb43e086f3acbbaa92c58d3efcec3631
import "./App.css";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/profile" element={<Profile />} />
<<<<<<< HEAD
      <Route path="/ApiTest" element={<ApiTest />} />
=======
      <Route path="/home" element={<Home />} />
>>>>>>> 156f7720bb43e086f3acbbaa92c58d3efcec3631
    </Routes>
  );
}
