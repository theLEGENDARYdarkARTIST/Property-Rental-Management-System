import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const role = queryParams.get('role') || 'tenant';

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    password: '',
    role: role,
    occupation: '', // for tenant
    address: '',    // for landlord
    designation: '' // for admin
  });

  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', formData);
      setMsg(res.data.message);
      setTimeout(() => navigate(`/login?role=${role}`), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  const getRoleColor = () => {
    if (role === 'landlord') return '#10b981';
    if (role === 'admin') return '#f59e0b';
    return '#6366f1';
  };

  if (role === 'admin') {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f172a' }}>
        <div className="glass-card" style={{ textAlign: 'center', maxWidth: '400px' }}>
          <h2 style={{ color: 'var(--error)' }}>Restricted Access</h2>
          <p style={{ margin: '20px 0', color: 'var(--text-muted)' }}>Admin accounts must be created internally by the system administrator.</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>Back to Hub</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(circle at top right, #1e1b4b, #0f172a)'
    }}>
      <div className="glass-card" style={{ width: '450px', borderColor: `${getRoleColor()}33` }}>
        <h2 style={{ marginBottom: '8px', textAlign: 'center', textTransform: 'capitalize' }}>{role} Registration</h2>
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '24px' }}>
          Join the platform as a {role}.
        </p>
        
        {msg && <div style={{ color: 'var(--success)', marginBottom: '16px', textAlign: 'center', fontSize: '0.875rem' }}>{msg}</div>}
        {error && <div style={{ color: 'var(--error)', marginBottom: '16px', textAlign: 'center', fontSize: '0.875rem' }}>{error}</div>}
        
        <form onSubmit={handleRegister}>
          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.875rem' }}>Full Name</label>
            <input type="text" className="input-field" required onChange={(e) => setFormData({...formData, full_name: e.target.value})} />
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.875rem' }}>Email</label>
              <input type="email" className="input-field" required onChange={(e) => setFormData({...formData, email: e.target.value})} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.875rem' }}>Phone</label>
              <input type="text" className="input-field" required onChange={(e) => setFormData({...formData, phone: e.target.value})} />
            </div>
          </div>

          {role === 'tenant' && (
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.875rem' }}>Occupation</label>
              <input type="text" className="input-field" onChange={(e) => setFormData({...formData, occupation: e.target.value})} />
            </div>
          )}

          {role === 'landlord' && (
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.875rem' }}>Office/Home Address</label>
              <input type="text" className="input-field" required onChange={(e) => setFormData({...formData, address: e.target.value})} />
            </div>
          )}

          {role === 'admin' && (
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.875rem' }}>Designation</label>
              <input type="text" className="input-field" required onChange={(e) => setFormData({...formData, designation: e.target.value})} />
            </div>
          )}

          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.875rem' }}>Password</label>
            <input type="password" className="input-field" required onChange={(e) => setFormData({...formData, password: e.target.value})} />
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
            Create {role.charAt(0).toUpperCase() + role.slice(1)} Account
          </button>
        </form>
        
        <p style={{ marginTop: '20px', textAlign: 'center', fontSize: '0.875rem' }}>
          Already registered? <Link to={`/login?role=${role}`} style={{ color: getRoleColor(), textDecoration: 'none', fontWeight: '600' }}>Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
