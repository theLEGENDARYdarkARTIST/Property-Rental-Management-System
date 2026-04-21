import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import RoleSelection from './pages/auth/RoleSelection';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import TenantDashboard from './pages/dashboard/TenantDashboard';
import LandlordDashboard from './pages/landlord/LandlordDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import './index.css';

// Simple Private Route check
const ProtectedRoute = ({ children, role }) => {
  const token = localStorage.getItem(`${role}Token`);
  if (!token) return <Navigate to={`/login?role=${role}`} />;
  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<RoleSelection />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Role-Specific Protected Dashboards */}
        <Route 
          path="/tenant-dashboard" 
          element={<ProtectedRoute role="tenant"><TenantDashboard /></ProtectedRoute>} 
        />
        <Route 
          path="/landlord-dashboard" 
          element={<ProtectedRoute role="landlord"><LandlordDashboard /></ProtectedRoute>} 
        />
        <Route 
          path="/admin-dashboard" 
          element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} 
        />

        {/* Legacy redirect for old dashboard path */}
        <Route path="/dashboard" element={<Navigate to="/tenant-dashboard" />} />
        
        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
