import React, { useState, useEffect } from 'react';
import { X, Star, Clock, ChevronLeft, MapPin } from 'lucide-react';

interface ClusterSidebarProps {
  users: any[];
  onClose: () => void;
  onUserSelect?: (user: any) => void;
}

const ClusterSidebar: React.FC<ClusterSidebarProps> = ({ users, onClose }) => {
  const [selectedUser, setSelectedUser] = useState<any>(null);

  // Reset selected user when users array changes (e.g., another cluster tapped)
  useEffect(() => {
    setSelectedUser(null);
  }, [users]);

  if (!users || users.length === 0) return null;

  return (
    <div 
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        height: '100%',
        width: '100%',
        maxWidth: '360px',
        background: 'rgba(30, 30, 30, 0.95)',
        backdropFilter: 'blur(16px)',
        borderLeft: '1px solid rgba(255,255,255,0.1)',
        color: 'white',
        boxShadow: '-10px 0 30px rgba(0,0,0,0.5)',
        zIndex: 999998,
        display: 'flex',
        flexDirection: 'column',
        animation: 'slideIn 0.3s ease-out'
      }}
      onClick={(e) => e.stopPropagation()} // Prevent map clicks if sidebar is clicked
    >
      <style>
        {`
          @keyframes slideIn {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
          }
        `}
      </style>

      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        padding: '20px',
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
        {selectedUser ? (
          <button 
            onClick={() => setSelectedUser(null)}
            style={{ background: 'transparent', border: 'none', color: '#E5E7EB', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', padding: 0 }}
          >
            <ChevronLeft size={20} />
            <span style={{ fontSize: '15px', fontWeight: 600 }}>Back</span>
          </button>
        ) : (
          <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 600 }}>
            {users.length} People Here
          </h2>
        )}
        <button 
          onClick={onClose}
          style={{ background: 'transparent', border: 'none', color: '#9CA3AF', cursor: 'pointer', padding: '4px' }}
        >
          <X size={20} />
        </button>
      </div>

      {/* Accordion List View */}
      <div style={{ 
        flex: 1, 
        overflowY: 'auto', 
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        {users.map((user, idx) => {
          const isParent = user.userType === 'parent';
          const themeColor = isParent ? 'var(--parent-color)' : 'var(--nanny-color)';
          const isExpanded = selectedUser?.id === user.id;

          return (
            <div 
              key={user.id || idx}
              style={{
                display: 'flex',
                flexDirection: 'column',
                borderRadius: '12px',
                background: isExpanded ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.05)',
                border: isExpanded ? `1px solid ${themeColor}50` : '1px solid rgba(255,255,255,0.05)',
                transition: 'all 0.3s ease',
                overflow: 'hidden'
              }}
            >
              {/* Accordion Header */}
              <div
                onClick={() => setSelectedUser(isExpanded ? null : user)}
                style={{
                  display: 'flex',
                  gap: '12px',
                  padding: '12px',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => { if (!isExpanded) e.currentTarget.style.background = 'rgba(255,255,255,0.03)' }}
                onMouseLeave={(e) => { if (!isExpanded) e.currentTarget.style.background = 'transparent' }}
              >
                {/* Avatar */}
                <div style={{
                  width: '40px', height: '40px', borderRadius: '50%', backgroundColor: themeColor,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: 'bold',
                  flexShrink: 0
                }}>
                  {user.fullName ? user.fullName.charAt(0).toUpperCase() : '?'}
                </div>

                {/* Info */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: '15px', fontWeight: 600 }}>{user.fullName || 'Unknown'}</span>
                    <span style={{ 
                      fontSize: '10px', 
                      color: themeColor, 
                      textTransform: 'uppercase', 
                      fontWeight: 600,
                      background: `${themeColor}20`,
                      padding: '2px 6px',
                      borderRadius: '8px'
                    }}>
                      {user.userType}
                    </span>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Clock size={12} color="#9CA3AF" />
                      <span style={{ fontSize: '12px', color: '#9CA3AF' }}>{user.yoe ? `${user.yoe}y` : 'New'}</span>
                    </div>
                    {user.interviewRating && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Star size={12} color="#FBBF24" fill="#FBBF24" />
                        <span style={{ fontSize: '12px', color: '#9CA3AF' }}>{user.interviewRating}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Accordion Body */}
              {isExpanded && (
                <div style={{ 
                  padding: '0 12px 16px 12px', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '12px',
                  borderTop: '1px solid rgba(255,255,255,0.05)',
                  marginTop: '4px',
                  paddingTop: '12px',
                  animation: 'fadeIn 0.3s ease'
                }}>
                  <style>
                    {`
                      @keyframes fadeIn {
                        from { opacity: 0; transform: translateY(-5px); }
                        to { opacity: 1; transform: translateY(0); }
                      }
                    `}
                  </style>

                  {user.description && (
                    <p style={{ margin: 0, fontSize: '14px', color: '#D1D5DB', lineHeight: 1.5 }}>
                      {user.description}
                    </p>
                  )}

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#9CA3AF' }}>
                      <MapPin size={14} />
                      <span style={{ fontSize: '13px' }}>{user.address?.fullAddress || user.address?.area || 'Bengaluru'}</span>
                    </div>
                    
                    {user.languages && user.languages.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '4px' }}>
                        {user.languages.map((lang: string) => (
                          <span key={lang} style={{
                            fontSize: '11px', padding: '4px 10px', borderRadius: '12px', 
                            background: 'rgba(255,255,255,0.1)', color: '#E5E7EB', fontWeight: 500
                          }}>
                            {lang}
                          </span>
                        ))}
                      </div>
                    )}
                    
                    {user.softSkillsTags && user.softSkillsTags.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '4px' }}>
                        {user.softSkillsTags.map((skill: string) => (
                          <span key={skill} style={{
                            fontSize: '11px', padding: '4px 10px', borderRadius: '12px', 
                            background: 'rgba(99, 102, 241, 0.2)', color: '#818CF8', fontWeight: 500
                          }}>
                            {skill.replace(/_/g, ' ')}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ClusterSidebar;
