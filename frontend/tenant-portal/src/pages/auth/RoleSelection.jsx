import React from 'react';
import { User, ShieldCheck, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RoleSelection = () => {
  const navigate = useNavigate();

  const roles = [
    {
      title: 'Tenant',
      description: 'Find your perfect home, manage leases, and pay rent with ease.',
      icon: <Home size={48} />,
      path: '/login?role=tenant', // Leads to tenant login
      color: '#6366f1'
    },
    {
      title: 'Landlord',
      description: 'List properties, manage tenants, and track your rental income.',
      icon: <User size={48} />,
      path: '/login?role=landlord', // Unified path
      color: '#10b981'
    },
    {
      title: 'Admin',
      description: 'Full system oversight, global analytics, and user management.',
      icon: <ShieldCheck size={48} />,
      path: '/login?role=admin', // Unified path
      color: '#f59e0b'
    }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(circle at top right, #1e1b4b, #0f172a)',
      padding: '40px'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h1 style={{ fontSize: '3.5rem', fontWeight: '800', marginBottom: '16px', color: '#f8fafc', letterSpacing: '-0.02em' }}>
          RentEase <span style={{ color: '#818cf8' }}>Hub</span>
        </h1>
        <p style={{ fontSize: '1.25rem', color: '#94a3b8', maxWidth: '600px' }}>
          Welcome to the unified Property Rental Management System. Select your destination.
        </p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
        gap: '40px',
        maxWidth: '1200px',
        width: '100%'
      }}>
        {roles.map((role) => (
          <div 
            key={role.title}
            onClick={() => navigate(role.path)}
            className="glass-card"
            style={{
              cursor: 'pointer',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '24px',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              padding: '48px 32px'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-12px) scale(1.02)';
              e.currentTarget.style.boxShadow = `0 30px 60px -15px ${role.color}33`;
              e.currentTarget.style.borderColor = `${role.color}33`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.5)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
            }}
          >
            <div style={{ 
              background: `${role.color}15`, 
              color: role.color, 
              padding: '24px', 
              borderRadius: '24px',
              transition: 'all 0.3s'
            }}>
              {role.icon}
            </div>
            <div>
              <h3 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '12px' }}>{role.title}</h3>
              <p style={{ color: '#94a3b8', fontSize: '1rem', lineHeight: '1.6' }}>{role.description}</p>
            </div>
            <div style={{ 
              marginTop: 'auto', 
              color: role.color, 
              fontWeight: '700', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              fontSize: '1.1rem'
            }}>
              Open {role.title} Portal &rarr;
            </div>
          </div>
        ))}
      </div>

      <p style={{ marginTop: '80px', color: '#475569', fontSize: '0.9rem', fontWeight: '500' }}>
        Unified Multi-Role Architecture • Data Engineering Project 2026
      </p>
    </div>
  );
};

export default RoleSelection;
