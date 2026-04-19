import React from 'react';
import { User, Baby } from 'lucide-react';

interface SingleUserMarkerProps {
  userType: 'parent' | 'nanny';
  onClick?: (e: React.MouseEvent) => void;
}

const SingleUserMarker: React.FC<SingleUserMarkerProps> = ({ userType, onClick }) => {
  const isParent = userType === 'parent';
  const bgColor = isParent ? 'var(--parent-color)' : 'var(--nanny-color)';

  return (
    <div
      onClick={onClick}
      style={{
        width: '36px',
        height: '36px',
        backgroundColor: bgColor,
        borderRadius: '50%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white',
        boxShadow: `0 4px 12px ${bgColor}80`,
        transform: 'translate(-50%, -50%)',
        cursor: 'pointer',
        border: '3px solid white',
        transition: 'transform 0.2s',
        zIndex: 100,
        pointerEvents: 'auto',
      }}
      onMouseEnter={(e) => e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1.1)'}
      onMouseLeave={(e) => e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1)'}
    >
      {isParent ? <User size={18} strokeWidth={2.5} /> : <Baby size={18} strokeWidth={2.5} />}
    </div>
  );
};

export default SingleUserMarker;
