import { Activity, Users, Clock, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="container fade-in">
      <div className="card glass">
        <h2 className="title-gradient" style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>User Dashboard</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Welcome back! Here's an overview of your activity.</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
          <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem', textAlign: 'center' }}>
            <Activity color="#6366f1" style={{ marginBottom: '0.5rem' }} />
            <h4 style={{ fontSize: '1.5rem', margin: '0.5rem 0' }}>1,280</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Total Views</p>
          </div>
          <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem', textAlign: 'center' }}>
            <Users color="#6366f1" style={{ marginBottom: '0.5rem' }} />
            <h4 style={{ fontSize: '1.5rem', margin: '0.5rem 0' }}>85</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>New Referrals</p>
          </div>
          <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem', textAlign: 'center' }}>
            <Clock color="#6366f1" style={{ marginBottom: '0.5rem' }} />
            <h4 style={{ fontSize: '1.5rem', margin: '0.5rem 0' }}>4.2h</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Avg. Session</p>
          </div>
          <div className="glass" style={{ padding: '1.5rem', borderRadius: '1rem', textAlign: 'center' }}>
            <TrendingUp color="#6366f1" style={{ marginBottom: '0.5rem' }} />
            <h4 style={{ fontSize: '1.5rem', margin: '0.5rem 0' }}>+12%</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Growth</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
