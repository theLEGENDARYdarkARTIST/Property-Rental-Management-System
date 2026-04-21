import React, { useState } from 'react';
import { 
  Shield, 
  Users, 
  Globe, 
  Activity,
  LayoutDashboard,
  LogOut,
  BarChart3,
  Server,
  Database,
  Lock,
  UserCheck
} from 'lucide-react';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  Title, 
  Tooltip, 
  Legend 
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('System Health');

  const renderContent = () => {
    switch (activeTab) {
      case 'System Health':
        return (
          <>
            <div className="stats-grid">
              <StatCard label="Global Users" value="1,240" icon={<Users color="#f59e0b" />} />
              <StatCard label="Platform Revenue" value="$42,800" icon={<Activity color="#f59e0b" />} />
              <StatCard label="Active Cities" value="12" icon={<Globe color="#f59e0b" />} />
              <StatCard label="System Status" value="Healthy" icon={<Shield color="#f59e0b" />} />
            </div>
            <div className="glass-card">
              <h3 style={{ marginBottom: '24px' }}>Platform Growth & Revenue</h3>
              <Line data={{
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                  label: 'System Revenue ($)',
                  data: [15000, 18000, 22000, 21000, 25000, 28000],
                  borderColor: '#f59e0b',
                  tension: 0.4,
                  fill: true,
                  backgroundColor: 'rgba(245, 158, 11, 0.1)'
                }],
              }} options={{ responsive: true }} />
            </div>
          </>
        );
      case 'User Management':
        return (
          <div className="glass-card">
            <h3 style={{ marginBottom: '24px' }}>Global User Directory</h3>
            <div className="table-row">
              <div style={{ flex: 1.5 }}><strong>User</strong></div>
              <div style={{ flex: 1 }}><strong>Role</strong></div>
              <div style={{ flex: 1.5 }}><strong>Email</strong></div>
              <div style={{ flex: 1 }}><strong>Status</strong></div>
            </div>
            <UserRow name="Alice Landlord" role="Landlord" email="alice@example.com" status="Verified" />
            <UserRow name="Bob Tenant" role="Tenant" email="bob@example.com" status="Verified" />
            <UserRow name="System Admin" role="Admin" email="admin@example.com" status="Verified" />
          </div>
        );
      case 'Regional Analytics':
        return (
          <div className="glass-card">
            <h3 style={{ marginBottom: '24px' }}>Top Performing Regions</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
              <RegionStat city="Mumbai" revenue="$25k" growth="+12%" />
              <RegionStat city="Pune" revenue="$18k" growth="+8%" />
              <RegionStat city="Bangalore" revenue="$32k" growth="+15%" />
            </div>
          </div>
        );
      case 'Global Reports':
        return (
          <div className="glass-card" style={{ maxWidth: '600px' }}>
            <h3 style={{ marginBottom: '24px' }}>Report Generator</h3>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px' }}>Report Type</label>
              <select className="input-field"><option>Revenue Summary</option><option>User Growth</option><option>Complaint Resolution</option></select>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
              <div><label>Start Date</label><input type="date" className="input-field" /></div>
              <div><label>End Date</label><input type="date" className="input-field" /></div>
            </div>
            <button className="btn btn-primary" style={{ background: '#f59e0b', width: '100%' }}>Download Report (PDF)</button>
          </div>
        );
      case 'Security Logs':
        return (
          <div className="glass-card">
            <h3 style={{ marginBottom: '24px' }}>System Security Logs</h3>
            <LogItem time="10:45 AM" user="admin@example.com" action="User Login" ip="192.168.1.1" />
            <LogItem time="09:30 AM" user="alice@example.com" action="Property Listed" ip="112.45.23.1" />
            <LogItem time="08:15 AM" user="SYSTEM" action="Database Backup" ip="localhost" />
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="dashboard-container">
      <div className="sidebar" style={{ borderColor: 'rgba(245, 158, 11, 0.1)' }}>
        <h2 style={{ marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ background: '#f59e0b', padding: '6px', borderRadius: '8px' }}><Shield size={20} /></div>
          Admin <span style={{ color: '#f59e0b' }}>HQ</span>
        </h2>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <SidebarItem icon={<LayoutDashboard size={20} />} label="System Health" active={activeTab === 'System Health'} onClick={() => setActiveTab('System Health')} color="#f59e0b" />
          <SidebarItem icon={<Users size={20} />} label="User Management" active={activeTab === 'User Management'} onClick={() => setActiveTab('User Management')} color="#f59e0b" />
          <SidebarItem icon={<Globe size={20} />} label="Regional Analytics" active={activeTab === 'Regional Analytics'} onClick={() => setActiveTab('Regional Analytics')} color="#f59e0b" />
          <SidebarItem icon={<BarChart3 size={20} />} label="Global Reports" active={activeTab === 'Global Reports'} onClick={() => setActiveTab('Global Reports')} color="#f59e0b" />
          <SidebarItem icon={<Shield size={20} />} label="Security Logs" active={activeTab === 'Security Logs'} onClick={() => setActiveTab('Security Logs')} color="#f59e0b" />
        </nav>
        <button 
          className="btn" 
          style={{ marginTop: 'auto', color: 'var(--error)', background: 'none', display: 'flex', alignItems: 'center', gap: '8px' }} 
          onClick={() => {
            localStorage.removeItem('adminToken');
            localStorage.removeItem('adminProfile');
            window.location.href = '/';
          }}
        >
          <LogOut size={20} /> Logout
        </button>
      </div>

      <div className="main-content">
        <header style={{ marginBottom: '40px' }}>
          <h1>System Administration</h1>
          <p style={{ color: 'var(--text-muted)' }}>Security & Analytics &gt; {activeTab}</p>
        </header>
        {renderContent()}
      </div>
    </div>
  );
};

const SidebarItem = ({ icon, label, active, onClick, color }) => (
  <div onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '12px', background: active ? `${color}15` : 'transparent', color: active ? color : 'var(--text-muted)', cursor: 'pointer', transition: 'all 0.2s' }}>
    {icon} <span style={{ fontWeight: active ? '700' : '500' }}>{label}</span>
  </div>
);

const StatCard = ({ label, value, icon }) => (
  <div className="glass-card stat-card" style={{ borderBottom: '4px solid #f59e0b' }}>
    <div style={{ marginBottom: '12px' }}>{icon}</div>
    <div className="stat-label">{label}</div>
    <div className="stat-value">{value}</div>
  </div>
);

const UserRow = ({ name, role, email, status }) => (
  <div style={{ display: 'flex', padding: '16px', borderBottom: '1px solid var(--border)', alignItems: 'center' }}>
    <div style={{ flex: 1.5, fontWeight: '600' }}>{name}</div>
    <div style={{ flex: 1 }}><span style={{ padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', background: 'rgba(255,255,255,0.05)' }}>{role}</span></div>
    <div style={{ flex: 1.5, fontSize: '0.9rem', color: 'var(--text-muted)' }}>{email}</div>
    <div style={{ flex: 1, color: '#10b981', fontSize: '0.9rem' }}>{status}</div>
  </div>
);

const RegionStat = ({ city, revenue, growth }) => (
  <div className="glass-card" style={{ padding: '20px' }}>
    <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{city}</div>
    <div style={{ fontSize: '1.5rem', fontWeight: '800', margin: '4px 0' }}>{revenue}</div>
    <div style={{ color: '#10b981', fontSize: '0.8rem', fontWeight: '600' }}>{growth} ↑</div>
  </div>
);

const LogItem = ({ time, user, action, ip }) => (
  <div style={{ display: 'flex', gap: '16px', padding: '12px', borderBottom: '1px solid var(--border)', fontSize: '0.9rem' }}>
    <div style={{ color: 'var(--text-muted)', minWidth: '80px' }}>{time}</div>
    <div style={{ flex: 1 }}><strong>{user}</strong> {action}</div>
    <div style={{ color: 'var(--text-muted)' }}>{ip}</div>
  </div>
);

export default AdminDashboard;
