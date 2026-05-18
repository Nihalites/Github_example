// App.jsx — Root router configuration
//
// Public routes:   /  /login  /register
// Protected routes (require JWT): /dashboard  /protected

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import Home          from './pages/Home';
import Login         from './pages/Login';
import Register      from './pages/Register';
import Dashboard     from './pages/Dashboard';
import ProtectedData from './pages/ProtectedData';

export default function App() {
  return (
    <BrowserRouter>
      {/* Navbar is always visible at the top */}
      <Navbar />

      <Routes>
        {/* ─── Public routes ─── */}
        <Route path="/"         element={<Home />} />
        <Route path="/login"    element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ─── Protected routes (need a valid JWT) ─── */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/protected" element={<ProtectedData />} />
        </Route>

        {/* ─── Catch-all: redirect unknown routes to home ─── */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Footer is always visible at the bottom */}
      <Footer />
    </BrowserRouter>
  );
}
