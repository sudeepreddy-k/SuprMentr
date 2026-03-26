import { NavLink } from 'react-router-dom';
import { Home, Info, LayoutDashboard, Compass } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="glass" style={{ position: 'sticky', top: 0, zIndex: 100, marginBottom: '2rem' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Compass size={32} color="#6366f1" />
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>Nexus<span style={{ color: '#6366f1' }}>Hub</span></h1>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem' }}>
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Home size={18} /> Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Info size={18} /> About
          </NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <LayoutDashboard size={18} /> Dashboard
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
