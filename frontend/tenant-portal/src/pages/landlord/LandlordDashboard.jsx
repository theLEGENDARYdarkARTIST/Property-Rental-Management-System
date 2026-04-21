import React, { useState } from 'react';
import { 
  Building, 
  Users, 
  DollarSign, 
  AlertCircle,
  LayoutDashboard,
  LogOut,
  TrendingUp,
  Mail,
  PlusCircle,
  CheckCircle2
} from 'lucide-react';
import { 
  Chart as ChartJS, 
  ArcElement, 
  Tooltip, 
  Legend, 
  CategoryScale, 
  LinearScale, 
  BarElement 
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const LandlordDashboard = () => {
  const [activeTab, setActiveTab] = useState('Overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'Overview':
        return (
          <>
            <div className="stats-grid">
              <StatCard label="Total Properties" value="10" icon={<Building color="#10b981" />} />
              <StatCard label="Total Revenue" value="$10,500" icon={<DollarSign color="#10b981" />} />
              <StatCard label="Occupancy Rate" value="80%" icon={<TrendingUp color="#10b981" />} />
              <StatCard label="Pending Tasks" value="4" icon={<AlertCircle color="#10b981" />} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <div className="glass-card">
                <h3 style={{ marginBottom: '24px' }}>Occupancy Status</h3>
                <div style={{ height: '300px', display: 'flex', justifyContent: 'center' }}>
                  <Pie data={{
                    labels: ['Occupied', 'Vacant'],
                    datasets: [{
                      data: [8, 2],
                      backgroundColor: ['#10b981', 'rgba(255, 255, 255, 0.05)'],
                      borderWidth: 0,
                    }],
                  }} options={{ maintainAspectRatio: false }} />
                </div>
              </div>
              <div className="glass-card">
                <h3 style={{ marginBottom: '24px' }}>Revenue by Property</h3>
                <Bar data={{
                    labels: ['Prop A', 'Prop B', 'Prop C', 'Prop D'],
                    datasets: [{
                      label: 'Revenue ($)',
                      data: [3500, 2800, 4200, 1500],
                      backgroundColor: '#10b981',
                      borderRadius: 8,
                    }],
                  }} />
              </div>
            </div>
          </>
        );
      case 'My Properties':
        return (
          <div className="glass-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
              <h3>Your Portfolio</h3>
              <button className="btn" style={{ background: '#10b981', color: 'white', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <PlusCircle size={20} /> Add Property
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
              <PropertyItem name="Skyline Tower - Flat 101" address="Andheri West, Mumbai" rent="$1,200" status="Occupied" />
              <PropertyItem name="Green Valley - Villa 4" address="Pune, MH" rent="$3,500" status="Vacant" />
              <PropertyItem name="Ocean View - Apt 20" address="Goa, IN" rent="$800" status="Occupied" />
            </div>
          </div>
        );
      case 'Tenants':
        return (
          <div className="glass-card">
            <h3 style={{ marginBottom: '24px' }}>Active Tenants</h3>
            <div className="table-row">
              <div style={{ flex: 1.5 }}><strong>Name</strong></div>
              <div style={{ flex: 2 }}><strong>Property</strong></div>
              <div style={{ flex: 1 }}><strong>Lease End</strong></div>
              <div style={{ flex: 1 }}><strong>Action</strong></div>
            </div>
            <TenantRow name="John Doe" property="Skyline Tower 101" end="Dec 2026" />
            <TenantRow name="Sarah Smith" property="Ocean View 20" end="Jan 2027" />
          </div>
        );
      case 'Finance':
        return (
          <div className="glass-card">
            <h3 style={{ marginBottom: '24px' }}>Financial Ledger</h3>
            <div style={{ display: 'flex', gap: '24px', marginBottom: '32px' }}>
              <div style={{ flex: 1, padding: '20px', borderRadius: '16px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                <div style={{ fontSize: '0.9rem', color: '#10b981' }}>Total Collected</div>
                <div style={{ fontSize: '1.5rem', fontWeight: '800' }}>$125,400</div>
              </div>
              <div style={{ flex: 1, padding: '20px', borderRadius: '16px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Outstanding</div>
                <div style={{ fontSize: '1.5rem', fontWeight: '800' }}>$2,100</div>
              </div>
            </div>
            <h4 style={{ marginBottom: '16px' }}>Recent Transactions</h4>
            {[1, 2, 3].map(i => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid var(--border)' }}>
                <span>Rent Received - Flat 101</span>
                <span style={{ fontWeight: '700', color: '#10b981' }}>+$1,200</span>
              </div>
            ))}
          </div>
        );
      case 'Requests':
        return (
          <div className="glass-card">
            <h3 style={{ marginBottom: '24px' }}>Booking & Maintenance Requests</h3>
            <RequestItem type="Booking" title="New Application - Villa 4" user="Mike Ross" date="Today" />
            <RequestItem type="Maintenance" title="Water Leak - Flat 101" user="John Doe" date="Yesterday" priority="High" />
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="dashboard-container">
      <div className="sidebar" style={{ borderColor: 'rgba(16, 185, 129, 0.1)' }}>
        <h2 style={{ marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ background: '#10b981', padding: '6px', borderRadius: '8px' }}><Building size={20} /></div>
          Landlord <span style={{ color: '#10b981' }}>Pro</span>
        </h2>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <SidebarItem icon={<LayoutDashboard size={20} />} label="Overview" active={activeTab === 'Overview'} onClick={() => setActiveTab('Overview')} color="#10b981" />
          <SidebarItem icon={<Building size={20} />} label="My Properties" active={activeTab === 'My Properties'} onClick={() => setActiveTab('My Properties')} color="#10b981" />
          <SidebarItem icon={<Users size={20} />} label="Tenants" active={activeTab === 'Tenants'} onClick={() => setActiveTab('Tenants')} color="#10b981" />
          <SidebarItem icon={<DollarSign size={20} />} label="Finance" active={activeTab === 'Finance'} onClick={() => setActiveTab('Finance')} color="#10b981" />
          <SidebarItem icon={<AlertCircle size={20} />} label="Requests" active={activeTab === 'Requests'} onClick={() => setActiveTab('Requests')} color="#10b981" />
        </nav>
        <button 
          className="btn" 
          style={{ marginTop: 'auto', color: 'var(--error)', background: 'none', display: 'flex', alignItems: 'center', gap: '8px' }} 
          onClick={() => {
            localStorage.removeItem('landlordToken');
            localStorage.removeItem('landlordProfile');
            window.location.href = '/';
          }}
        >
          <LogOut size={20} /> Logout
        </button>
      </div>

      <div className="main-content">
        <header style={{ marginBottom: '40px' }}>
          <h1>Landlord Dashboard</h1>
          <p style={{ color: 'var(--text-muted)' }}>Portfolio Management &gt; {activeTab}</p>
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
  <div className="glass-card stat-card" style={{ borderBottom: '4px solid #10b981' }}>
    <div style={{ marginBottom: '12px' }}>{icon}</div>
    <div className="stat-label">{label}</div>
    <div className="stat-value">{value}</div>
  </div>
);

const PropertyItem = ({ name, address, rent, status }) => (
  <div className="glass-card" style={{ padding: '24px' }}>
    <h4 style={{ marginBottom: '8px' }}>{name}</h4>
    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>{address}</p>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ fontWeight: '700', fontSize: '1.1rem' }}>{rent}/mo</span>
      <span style={{ padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', background: status === 'Occupied' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255,255,255,0.05)', color: status === 'Occupied' ? '#10b981' : 'var(--text-muted)' }}>{status}</span>
    </div>
  </div>
);

const TenantRow = ({ name, property, end }) => (
  <div style={{ display: 'flex', padding: '16px', borderBottom: '1px solid var(--border)', alignItems: 'center' }}>
    <div style={{ flex: 1.5, fontWeight: '600' }}>{name}</div>
    <div style={{ flex: 2, fontSize: '0.9rem' }}>{property}</div>
    <div style={{ flex: 1, fontSize: '0.9rem' }}>{end}</div>
    <div style={{ flex: 1 }}><button style={{ color: '#10b981', background: 'none', border: 'none', cursor: 'pointer' }}><Mail size={18} /></button></div>
  </div>
);

const RequestItem = ({ type, title, user, date, priority }) => (
  <div style={{ padding: '16px', borderRadius: '16px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', marginBottom: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <div>
      <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: type === 'Booking' ? '#818cf8' : '#f87171', fontWeight: '700', marginBottom: '4px' }}>{type} {priority && `• ${priority}`}</div>
      <div style={{ fontWeight: '600' }}>{title}</div>
      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>From: {user} • {date}</div>
    </div>
    <div style={{ display: 'flex', gap: '8px' }}>
      <button style={{ padding: '6px 12px', borderRadius: '8px', border: 'none', background: '#10b981', color: 'white', cursor: 'pointer' }}><CheckCircle2 size={18} /></button>
    </div>
  </div>
);

export default LandlordDashboard;
