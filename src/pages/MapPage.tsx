
import MapView from '../components/Map/MapView';
import { MapPin } from 'lucide-react';

const MapPage = () => {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      height: '100vh',
      padding: '24px',
      gap: '24px',
      background: 'linear-gradient(to bottom right, var(--bg-dark), #1E1B4B)'
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ 
          background: 'rgba(99, 102, 241, 0.2)', 
          padding: '12px', 
          borderRadius: '12px',
          color: '#818CF8'
        }}>
          <MapPin size={24} />
        </div>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 700, margin: 0, color: 'white' }}>Live Radar</h1>
          <p style={{ color: '#94A3B8', fontSize: '14px', margin: 0, marginTop: '4px' }}>
            Discover parents and nannies in your area. Zoom out to see grouped clusters.
          </p>
        </div>
      </div>

      {/* Map Container */}
      <div style={{ 
        flex: 1, 
        border: '1px solid rgba(255,255,255,0.1)', 
        borderRadius: '16px',
        position: 'relative'
      }}>
        <MapView />
      </div>
    </div>
  );
};

export default MapPage;
