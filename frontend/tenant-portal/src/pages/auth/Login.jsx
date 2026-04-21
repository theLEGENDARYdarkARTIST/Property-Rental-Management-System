import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const role = queryParams.get('role') || 'tenant';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password
      });

      if (res.data.role !== role) {
        setError(`Unauthorized: This account is not registered as a ${role}.`);
        return;
      }

      // Store auth data
      localStorage.setItem(`${role}Token`, res.data.access_token);
      localStorage.setItem(`${role}Profile`, JSON.stringify(res.data));
      
      // Navigate to correct dashboard
      navigate(`/${role}-dashboard`);
    } catch (err) {
      console.error('Login Error:', err);
      const errorMsg = err.response?.data?.message || err.message || 'Login failed';
      setError(errorMsg);
    }
  };

  const getRoleColor = () => {
    if (role === 'landlord') return '#10b981';
    if (role === 'admin') return '#f59e0b';
    return '#6366f1';
  };

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(circle at top right, #1e1b4b, #0f172a)'
    }}>
      <div className="glass-card" style={{ width: '400px', borderColor: `${getRoleColor()}33` }}>
        <h2 style={{ marginBottom: '8px', textAlign: 'center', textTransform: 'capitalize' }}>{role} Login</h2>
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '24px' }}>
          Access your {role} control center.
        </p>
        
        {error && <div style={{ color: 'var(--error)', marginBottom: '16px', textAlign: 'center', fontSize: '0.875rem' }}>{error}</div>}
        
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem' }}>Email Address</label>
            <input 
              type="email" 
              className="input-field" 
              placeholder="name@example.com"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem' }}>Password</label>
            <input 
              type="password" 
              className="input-field" 
              placeholder="••••••••"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button 
            type="submit" 
            className="btn" 
            style={{ 
              width: '100%', 
              background: getRoleColor(), 
              color: 'white',
              boxShadow: `0 10px 15px -3px ${getRoleColor()}44`
            }}
          >
            Sign In as {role.charAt(0).toUpperCase() + role.slice(1)}
          </button>
        </form>
        
        {role !== 'admin' && (
          <p style={{ marginTop: '24px', textAlign: 'center', fontSize: '0.875rem' }}>
            New {role}? <Link to={`/register?role=${role}`} style={{ color: getRoleColor(), textDecoration: 'none', fontWeight: '600' }}>Create Account</Link>
          </p>
        )}
        <p style={{ marginTop: '12px', textAlign: 'center', fontSize: '0.875rem' }}>
          <Link to="/" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>&larr; Switch Role</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
