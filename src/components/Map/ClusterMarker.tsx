import React from 'react';

interface ClusterMarkerProps {
  parents: number;
  nannies: number;
  total: number;
  onClick: (e: React.MouseEvent) => void;
}

const ClusterMarker: React.FC<ClusterMarkerProps> = ({ parents, nannies, onClick }) => {
  return (
    <div 
      onClick={onClick}
      style={{
        background: 'rgba(30, 30, 30, 0.95)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.1)',
        padding: '8px 12px',
        borderRadius: '24px',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        cursor: 'pointer',
        boxShadow: '0 4px 15px rgba(0,0,0,0.3), 0 0 0 2px rgba(99, 102, 241, 0.5)',
        transform: 'translate(-50%, -50%)',
        transition: 'all 0.2s ease-in-out',
        whiteSpace: 'nowrap',
        pointerEvents: 'auto',
        zIndex: 100,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1.05)';
        e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.4), 0 0 0 2px rgba(99, 102, 241, 0.8)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1)';
        e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.3), 0 0 0 2px rgba(99, 102, 241, 0.5)';
      }}
    >
      {parents > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--parent-color)' }} />
          <span style={{ fontSize: '12px', fontWeight: 600 }}>{parents} <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>Parent{parents !== 1 ? 's' : ''}</span></span>
        </div>
      )}
      {parents > 0 && nannies > 0 && <div style={{ width: 1, height: 12, backgroundColor: 'rgba(255,255,255,0.2)' }} />}
      {nannies > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'var(--nanny-color)' }} />
          <span style={{ fontSize: '12px', fontWeight: 600 }}>{nannies} <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>Nann{nannies !== 1 ? 'ies' : 'y'}</span></span>
        </div>
      )}
    </div>
  );
};

export default ClusterMarker;
