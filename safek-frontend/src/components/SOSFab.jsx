import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SOSFab = () => {
  const navigate = useNavigate();
  return (
    <button 
      className="btn btn-sos sos-fab" 
      onClick={() => navigate('/sos')}
      style={{ 
        position: 'fixed', 
        bottom: '80px', 
        right: '1.5rem', 
        zIndex: 1000, 
        width: '56px', 
        height: '56px', 
        borderRadius: '50%', 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        padding: 0,
        boxShadow: '0 4px 15px rgba(239, 68, 68, 0.5)'
      }}
    >
      <ShieldAlert size={28} />
    </button>
  );
};
export default SOSFab;
