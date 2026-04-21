import React, { useEffect, useState } from 'react';
import { 
  LayoutDashboard, 
  Search, 
  CreditCard, 
  AlertCircle, 
  Bell, 
  LogOut,
  Home,
  FileText,
  CheckCircle,
  Clock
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

const TenantDashboard = () => {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [stats] = useState({
    activeRental: '2BHK Apartment',
    monthlyRent: '$1,200',
    pendingPayments: '$0',
    complaintsCount: 0
  });

  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Rent Paid ($)',
      data: [1200, 1200, 1200, 1200, 1200, 1200],
      borderColor: '#818cf8',
      backgroundColor: 'rgba(129, 140, 248, 0.2)',
      tension: 0.4,
      fill: true
    }],
  };

  const handleLogout = () => {
    localStorage.removeItem('tenantToken');
    localStorage.removeItem('tenantProfile');
    window.location.href = '/';
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'Dashboard':
        return (
          <>
            <div className="stats-grid">
              <StatCard label="Active Rental" value={stats.activeRental} icon={<Home color="var(--primary)" />} />
              <StatCard label="Monthly Rent" value={stats.monthlyRent} icon={<CreditCard color="var(--success)" />} />
              <StatCard label="Pending Due" value={stats.pendingPayments} icon={<AlertCircle color="var(--warning)" />} />
              <StatCard label="Open Complaints" value={stats.complaintsCount} icon={<AlertCircle color="var(--error)" />} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
              <div className="glass-card">
                <h3 style={{ marginBottom: '24px' }}>Rent Payment Trend</h3>
                <Line data={chartData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
              </div>
              <div className="glass-card">
                <h3 style={{ marginBottom: '24px' }}>Upcoming Dues</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <DueItem label="July Rent" date="01 July 2026" amount="$1,200" />
                  <DueItem label="Electricity Bill" date="05 July 2026" amount="$85" />
                </div>
              </div>
            </div>
          </>
        );
      case 'Search Properties':
        return (
          <div className="glass-card">
            <h3 style={{ marginBottom: '20px' }}>Explore Properties</h3>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
              <input type="text" className="input-field" placeholder="Search by city, locality, or landmark..." />
              <button className="btn btn-primary">Search</button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
              <PropertyCard title="Luxury 3BHK" location="South Mumbai" price="$3,500" />
              <PropertyCard title="Modern Studio" location="Andheri East" price="$800" />
              <PropertyCard title="Spacious 2BHK" location="Bandra West" price="$2,200" />
            </div>
          </div>
        );
      case 'My Leases':
        return (
          <div className="glass-card">
            <h3 style={{ marginBottom: '24px' }}>Active Lease Agreements</h3>
            <div className="table-row">
              <div style={{ flex: 2 }}><strong>Property</strong></div>
              <div style={{ flex: 1 }}><strong>Term</strong></div>
              <div style={{ flex: 1 }}><strong>Status</strong></div>
              <div style={{ flex: 1 }}><strong>Action</strong></div>
            </div>
            <div className="table-row">
              <div style={{ flex: 2 }}>Skyline Tower - Flat 101</div>
              <div style={{ flex: 1 }}>12 Months</div>
              <div style={{ flex: 1, color: 'var(--success)' }}>Active</div>
              <div style={{ flex: 1 }}><button style={{ color: 'var(--primary)', background: 'none', border: 'none', cursor: 'pointer' }}>View PDF</button></div>
            </div>
          </div>
        );
      case 'Payments':
        return (
          <div className="glass-card">
            <h3 style={{ marginBottom: '24px' }}>Transaction History</h3>
            {[1, 2, 3].map(i => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '16px', borderBottom: '1px solid var(--border)' }}>
                <div>
                  <div style={{ fontWeight: '600' }}>Rent Payment - June 2026</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>ID: #TXN-99203{i}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: '700', color: 'var(--success)' }}>$1,200.00</div>
                  <div style={{ fontSize: '0.8rem' }}>Success</div>
                </div>
              </div>
            ))}
          </div>
        );
      case 'Complaints':
        return (
          <div className="glass-card" style={{ maxWidth: '600px' }}>
            <h3 style={{ marginBottom: '24px' }}>Report an Issue</h3>
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px' }}>Category</label>
              <select className="input-field"><option>Plumbing</option><option>Electrical</option><option>General</option></select>
            </div>
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', marginBottom: '8px' }}>Description</label>
              <textarea className="input-field" rows="4" placeholder="Describe the issue in detail..."></textarea>
            </div>
            <button className="btn btn-primary" style={{ width: '100%' }}>Submit Complaint</button>
          </div>
        );
      case 'Notifications':
        return (
          <div className="glass-card">
            <h3 style={{ marginBottom: '24px' }}>Recent Notifications</h3>
            <NotificationItem title="Rent Payment Successful" time="2 hours ago" type="success" />
            <NotificationItem title="New Policy Update" time="1 day ago" type="info" />
            <NotificationItem title="Maintenance Scheduled" time="3 days ago" type="warning" />
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="dashboard-container">
      <div className="sidebar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' }}>
          <div style={{ background: 'var(--primary)', padding: '8px', borderRadius: '8px' }}>
            <Home size={24} />
          </div>
          <h2 style={{ fontSize: '1.25rem' }}>RentEase</h2>
        </div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <SidebarItem icon={<LayoutDashboard size={20} />} label="Dashboard" active={activeTab === 'Dashboard'} onClick={() => setActiveTab('Dashboard')} />
          <SidebarItem icon={<Search size={20} />} label="Search Properties" active={activeTab === 'Search Properties'} onClick={() => setActiveTab('Search Properties')} />
          <SidebarItem icon={<FileText size={20} />} label="My Leases" active={activeTab === 'My Leases'} onClick={() => setActiveTab('My Leases')} />
          <SidebarItem icon={<CreditCard size={20} />} label="Payments" active={activeTab === 'Payments'} onClick={() => setActiveTab('Payments')} />
          <SidebarItem icon={<AlertCircle size={20} />} label="Complaints" active={activeTab === 'Complaints'} onClick={() => setActiveTab('Complaints')} />
          <SidebarItem icon={<Bell size={20} />} label="Notifications" active={activeTab === 'Notifications'} onClick={() => setActiveTab('Notifications')} />
        </nav>
        <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border)', paddingTop: '20px' }}>
          <button onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--error)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: '600' }}>
            <LogOut size={20} /> Logout
          </button>
        </div>
      </div>

      <div className="main-content">
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <div>
            <h1 style={{ fontSize: '1.875rem', fontWeight: '700' }}>Welcome, John!</h1>
            <p style={{ color: 'var(--text-muted)' }}>Current Path: Tenant &gt; {activeTab}</p>
          </div>
        </header>
        {renderContent()}
      </div>
    </div>
  );
};

const SidebarItem = ({ icon, label, active, onClick }) => (
  <div onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '12px', background: active ? 'rgba(129, 140, 248, 0.1)' : 'transparent', color: active ? 'var(--primary)' : 'var(--text-muted)', cursor: 'pointer', transition: 'all 0.2s' }}>
    {icon} <span style={{ fontWeight: active ? '700' : '500' }}>{label}</span>
  </div>
);

const StatCard = ({ label, value, icon }) => (
  <div className="glass-card stat-card" style={{ borderBottom: '4px solid var(--primary)' }}>
    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>{icon}</div>
    <div className="stat-label">{label}</div>
    <div className="stat-value">{value}</div>
  </div>
);

const DueItem = ({ label, date, amount }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderRadius: '16px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
    <div>
      <div style={{ fontWeight: '600' }}>{label}</div>
      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Due: {date}</div>
    </div>
    <div style={{ fontWeight: '800', color: 'var(--primary)' }}>{amount}</div>
  </div>
);

const NotificationItem = ({ title, time, type }) => (
  <div style={{ display: 'flex', gap: '16px', padding: '16px', borderBottom: '1px solid var(--border)' }}>
    <div style={{ color: type === 'success' ? 'var(--success)' : type === 'warning' ? 'var(--warning)' : 'var(--primary)' }}>
      {type === 'success' ? <CheckCircle size={24} /> : <Clock size={24} />}
    </div>
    <div>
      <div style={{ fontWeight: '600' }}>{title}</div>
      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{time}</div>
    </div>
  </div>
);

const PropertyCard = ({ title, location, price }) => (
  <div className="glass-card" style={{ padding: '20px' }}>
    <div style={{ height: '160px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Home size={40} color="rgba(255,255,255,0.1)" />
    </div>
    <h4 style={{ marginBottom: '4px' }}>{title}</h4>
    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '16px' }}>{location}</p>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ fontWeight: '800', color: 'var(--success)', fontSize: '1.1rem' }}>{price}</span>
      <button className="btn" style={{ padding: '6px 12px', fontSize: '0.8rem', background: 'rgba(255,255,255,0.1)' }}>Details</button>
    </div>
  </div>
);

export default TenantDashboard;
