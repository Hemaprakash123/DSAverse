import { Button } from "@/components/ui/button"
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Login from "./pages/Login"
import axios from "axios";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<Home/>} />
        <Route path="/profile" element={<Profile/>} />
      </Routes>
    </BrowserRouter>

  )
}

export default App