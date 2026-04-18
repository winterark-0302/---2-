import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Map, ShieldAlert, Navigation, BellRing, X } from 'lucide-react';
import './index.css';

import MapScreen from './screens/MapScreen';
import HomeScreen from './screens/HomeScreen';
import SOSScreen from './screens/SOSScreen';
import SOSFab from './components/SOSFab';

const BottomNav = () => {
  const location = useLocation();
  return (
    <nav className="nav-bottom">
      <Link to="/" className={`nav-item ${location.pathname === '/' ? 'active' : ''}`} style={{ textDecoration: 'none' }}>
        <Navigation size={24} /> 
        <span>Explore</span>
      </Link>
      <Link to="/map" className={`nav-item ${location.pathname === '/map' ? 'active' : ''}`} style={{ textDecoration: 'none' }}>
        <Map size={24} /> 
        <span>Map</span>
      </Link>
      <Link to="/sos" className={`nav-item ${location.pathname === '/sos' ? 'active' : ''}`} style={{ textDecoration: 'none' }}>
        <ShieldAlert size={24} /> 
        <span>Help</span>
      </Link>
    </nav>
  );
};

function App() {
  const [showPush, setShowPush] = useState(false);

  useEffect(() => {
    // Simulate a push notification arriving shortly after opening the app
    const timer = setTimeout(() => {
      setShowPush(true);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      <div className="app-container" style={{ position: 'relative' }}>
        
        {/* Mock Push Notification Toast */}
        {showPush && (
          <div style={{
            position: 'absolute', top: '1rem', left: '1rem', right: '1rem', zIndex: 9999,
            background: 'rgba(15, 23, 42, 0.95)', color: 'white', padding: '1rem', borderRadius: '12px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.2)', display: 'flex', gap: '0.75rem', alignItems: 'flex-start',
            animation: 'fadeIn 0.5s ease-out'
          }}>
            <BellRing size={20} color="#fca5a5" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '0.2rem' }}>SafeK Alert</div>
              <p style={{ margin: 0, fontSize: '0.8rem', opacity: 0.9 }}>Too hot outside! Shaded & indoor spots nearby have been prioritized.</p>
            </div>
            <button onClick={() => setShowPush(false)} style={{ background: 'none', border: 'none', color: 'white', opacity: 0.7, cursor: 'pointer', padding: 0 }}>
              <X size={18} />
            </button>
          </div>
        )}

        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/map" element={<MapScreen />} />
          <Route path="/sos" element={<SOSScreen />} />
        </Routes>
        
        {/* Global Floating Action Button for Emergency */}
        <SOSFab />
        
        {/* Fixed Navigation Bar */}
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}

export default App;
