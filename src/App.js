import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Menu from "./pages/Menu";  

import "./App.css";

function AppContent() {
  const location = useLocation();

  // Pages where navbar should be hidden
  const hideNavbarPages = ["/login", "/signup", "/menu"];
  return (
    <>
      {/* ✔ Navbar is hidden on /login */}
      {!hideNavbarPages.includes(location.pathname) && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/menu" element={<Menu />} />
      </Routes>

      {/* Footer is hidden on menu page */}
      {location.pathname !== "/menu" && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
