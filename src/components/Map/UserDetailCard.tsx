import React from 'react';
import { X, Star, Clock, MapPin } from 'lucide-react';

interface UserDetailCardProps {
  user: any;
  onClose: () => void;
}

const UserDetailCard: React.FC<UserDetailCardProps> = ({ user, onClose }) => {
  if (!user) return null;

  const isParent = user.userType === 'parent';
  const themeColor = isParent ? 'var(--parent-color)' : 'var(--nanny-color)';
  
  return (
    <div style={{
      position: 'absolute',
      bottom: '24px',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '90%',
      maxWidth: '400px',
      background: 'rgba(30, 30, 30, 0.95)',
      backdropFilter: 'blur(16px)',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: '24px',
      padding: '24px',
      color: 'white',
      boxShadow: '0 20px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)',
      zIndex: 999999,
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: '50%', backgroundColor: themeColor,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: 'bold'
          }}>
            {user.fullName ? user.fullName.charAt(0).toUpperCase() : '?'}
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 600 }}>{user.fullName || 'Unknown'}</h3>
            <span style={{ fontSize: '12px', color: themeColor, textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>
              {user.userType}
            </span>
          </div>
        </div>
        <button 
          onClick={onClose}
          style={{ background: 'transparent', border: 'none', color: '#9CA3AF', cursor: 'pointer', padding: '4px' }}
        >
          <X size={20} />
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', gap: '16px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Clock size={16} color="#9CA3AF" />
          <span style={{ fontSize: '14px', color: '#E5E7EB' }}>{user.yoe ? `${user.yoe} Yrs Exp` : 'New'}</span>
        </div>
        {user.interviewRating && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Star size={16} color="#FBBF24" fill="#FBBF24" />
            <span style={{ fontSize: '14px', color: '#E5E7EB' }}>{user.interviewRating}/5</span>
          </div>
        )}
      </div>

      {/* Description */}
      {user.description && (
        <p style={{ margin: 0, fontSize: '14px', color: '#D1D5DB', lineHeight: 1.5, maxHeight: '80px', overflowY: 'auto' }}>
          {user.description}
        </p>
      )}

      {/* Footer / Tags */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#9CA3AF' }}>
          <MapPin size={14} />
          <span style={{ fontSize: '12px' }}>{user.address?.area || 'Bengaluru'}</span>
        </div>
        
        {user.languages && user.languages.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '4px' }}>
            {user.languages.map((lang: string) => (
              <span key={lang} style={{
                fontSize: '10px', padding: '4px 8px', borderRadius: '12px', 
                background: 'rgba(255,255,255,0.1)', color: '#D1D5DB'
              }}>
                {lang}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDetailCard;
