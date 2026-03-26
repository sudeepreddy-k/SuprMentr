import { Rocket, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container fade-in">
      <div className="card glass" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <h2 className="title-gradient" style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>Welcome to NexusHub</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '800px', margin: '0 auto 2.5rem' }}>
          Experience the future of web applications with our ultra-fast, multi-page SPA. Seamlessly navigate through content with fluid transitions and modern aesthetics.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <Link to="/dashboard" className="btn btn-primary">Get Started</Link>
          <Link to="/about" className="btn glass" style={{ color: 'white' }}>Learn More</Link>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '4rem' }}>
        <div className="card glass">
          <Zap size={40} color="#6366f1" style={{ marginBottom: '1rem' }} />
          <h3>Lightning Fast</h3>
          <p style={{ color: 'var(--text-muted)' }}>Powered by Vite and React for near-instant rendering and navigation.</p>
        </div>
        <div className="card glass">
          <Shield size={40} color="#6366f1" style={{ marginBottom: '1rem' }} />
          <h3>Secure & Robust</h3>
          <p style={{ color: 'var(--text-muted)' }}>Built with industry-standard practices and a solid architectural foundation.</p>
        </div>
        <div className="card glass">
          <Rocket size={40} color="#6366f1" style={{ marginBottom: '1rem' }} />
          <h3>Future Ready</h3>
          <p style={{ color: 'var(--text-muted)' }}>Scalable multi-page routing that grows with your application needs.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
