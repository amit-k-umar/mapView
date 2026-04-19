const UserLocationMarker = () => {
  return (
    <div style={{ position: 'relative' }}>
      {/* Pulsing ring */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '40px', height: '40px',
        backgroundColor: 'rgba(59, 130, 246, 0.4)',
        borderRadius: '50%',
        animation: 'pulse 2s infinite'
      }} />
      <style>
        {`
          @keyframes pulse {
            0% { transform: translate(-50%, -50%) scale(0.5); opacity: 1; }
            100% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
          }
        `}
      </style>
      
      {/* Core dot */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '16px', height: '16px',
        backgroundColor: '#3B82F6',
        border: '3px solid white',
        borderRadius: '50%',
        boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
        zIndex: 2
      }} />
    </div>
  );
};

export default UserLocationMarker;
