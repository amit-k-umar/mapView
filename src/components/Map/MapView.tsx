import { useState, useEffect, useMemo, useCallback } from 'react';
import { Map } from 'pigeon-maps';
import useSupercluster from 'use-supercluster';
import { LocateFixed } from 'lucide-react';
import ClusterMarker from './ClusterMarker';
import SingleUserMarker from './SingleUserMarker';
import UserDetailCard from './UserDetailCard';
import UserLocationMarker from './UserLocationMarker';
import ClusterSidebar from './ClusterSidebar';

const MapMarker = ({ left, top, children, onClick }: any) => {
  return (
    <div 
      style={{
        position: 'absolute',
        left: left || 0,
        top: top || 0,
        pointerEvents: 'none',
      }}
    >
      <div 
        style={{ 
          position: 'absolute', 
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'auto'
        }}
        onClick={onClick}
      >
        {children}
      </div>
    </div>
  );
};

const MapView = () => {
  const [zoom, setZoom] = useState(12);
  const [bounds, setBounds] = useState<[number, number, number, number] | null>(null);
  const [center, setCenter] = useState<[number, number]>([12.9716, 77.5946]); // Bangalore

  const [users, setUsers] = useState<any[]>([]);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [selectedClusterUsers, setSelectedClusterUsers] = useState<any[] | null>(null);

  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [isLocating, setIsLocating] = useState(false);

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [nanniesRes, parentsRes] = await Promise.allSettled([
          fetch(`${import.meta.env.BASE_URL}data/nannies.json`).then(res => res.json()),
          fetch(`${import.meta.env.BASE_URL}data/parents.json`).then(res => res.json())
        ]);

        const nannies = nanniesRes.status === 'fulfilled' ? nanniesRes.value : [];
        const parents = parentsRes.status === 'fulfilled' ? parentsRes.value : [];

        const combined = [
          ...(Array.isArray(nannies) ? nannies : []).map((n: any) => ({ ...n, userType: 'nanny' })),
          ...(Array.isArray(parents) ? parents : []).map((p: any) => ({ ...p, userType: 'parent' }))
        ];

        setUsers(combined);
      } catch (err) {
        console.error("Failed to load data", err);
      }
    };

    fetchData();
  }, []);

  // Parse geo coordinates
  const points = useMemo(() => {
    return users.map(user => {
      let lng = 0, lat = 0;
      if (user.address && typeof user.address.geo === 'string') {
        const parts = user.address.geo.split(',');
        if (parts.length === 2) {
          lng = parseFloat(parts[0]);
          lat = parseFloat(parts[1]);
        }
      }

      // Fallback to center of bangalore if parsing fails or missing
      if (isNaN(lng) || isNaN(lat) || (lng === 0 && lat === 0)) {
        lng = 77.5946 + (Math.random() - 0.5) * 0.1;
        lat = 12.9716 + (Math.random() - 0.5) * 0.1;
      }

      return {
        type: 'Feature',
        properties: {
          cluster: false,
          userId: user.id,
          userType: user.userType,
          userData: user,
          actualLng: lng,
          actualLat: lat
        },
        geometry: {
          type: 'Point',
          coordinates: [lng, lat]
        }
      };
    });
  }, [users]);

  const { clusters, supercluster } = useSupercluster({
    points,
    bounds: bounds,
    zoom,
    options: { radius: 120, maxZoom: 20 }
  });

  const handleLocateMe = useCallback(() => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setUserLocation([latitude, longitude]);
        setCenter([latitude, longitude]);
        setZoom(14);
        setIsLocating(false);
      },
      (error) => {
        console.error(error);
        alert("Unable to retrieve your location. Please check browser permissions.");
        setIsLocating(false);
      }
    );
  }, []);

  return (
    <div style={{ width: '100%', height: '100%', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', position: 'relative' }}>

      {/* GPS Button */}
      <button
        onClick={handleLocateMe}
        disabled={isLocating}
        style={{
          position: 'absolute',
          top: '16px',
          right: '16px',
          zIndex: 10,
          background: 'rgba(30, 30, 30, 0.9)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '50%',
          width: '48px',
          height: '48px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: isLocating ? '#9CA3AF' : '#6366F1',
          cursor: isLocating ? 'not-allowed' : 'pointer',
          boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
          transition: 'all 0.2s ease'
        }}
      >
        <LocateFixed size={24} />
      </button>

      <Map
        center={center}
        zoom={zoom}
        onBoundsChanged={({ center, zoom, bounds }) => {
          setCenter(center);
          setZoom(zoom);
          setBounds([bounds.sw[1], bounds.sw[0], bounds.ne[1], bounds.ne[0]]);
        }}
        onClick={() => {
          setSelectedUser(null);
          setSelectedClusterUsers(null);
        }}
        provider={(x, y, z, dpr = 1) => `https://cartodb-basemaps-a.global.ssl.fastly.net/dark_all/${z}/${x}/${y}${dpr >= 2 ? '@2x' : ''}.png`}
      >
        {/* User GPS Location Marker */}
        {userLocation && (


          <MapMarker anchor={userLocation}>
            <UserLocationMarker />
          </MapMarker>

        )}

        {/* Clusters and Points */}
        {clusters.map(cluster => {
          const [longitude, latitude] = cluster.geometry.coordinates;
          const { cluster: isCluster, point_count: pointCount } = cluster.properties;

          if (isCluster) {
            const leaves = supercluster?.getLeaves(cluster.id, Infinity) || [];
            let parents = 0;
            let nannies = 0;
            leaves.forEach((l: any) => {
              if (l.properties.userType === 'parent') parents++;
              if (l.properties.userType === 'nanny') nannies++;
            });

            return (
              <MapMarker
                key={`cluster-${cluster.id}`}
                anchor={[latitude, longitude]}
              >
                <ClusterMarker
                  parents={parents}
                  nannies={nannies}
                  total={pointCount}
                  onClick={(e: React.MouseEvent) => {
                    if (e && typeof e.stopPropagation === 'function') {
                      e.stopPropagation();
                    }

                    // Extract users to show in sidebar
                    const leaves = supercluster?.getLeaves(cluster.id, Infinity) || [];
                    const clusterUsers = leaves.map((l: any) => l.properties.userData);
                    setSelectedClusterUsers(clusterUsers);

                    // const expansionZoom = Math.min(
                    //   supercluster?.getClusterExpansionZoom(cluster.id) || 20,
                    //   20
                    // );
                    setCenter([latitude, longitude]);
                    // setZoom(expansionZoom);
                  }}
                />
              </MapMarker>
            );
          }

          return (
            <MapMarker
              key={`point-${cluster.properties.userId}`}
              anchor={[cluster.properties.actualLat, cluster.properties.actualLng]}
            >
              <SingleUserMarker
                userType={cluster.properties.userType}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedUser(cluster.properties.userData);
                  setCenter([latitude, longitude]);
                }}
              />
            </MapMarker>
          );
        })}
      </Map>

      {/* Detail Card Overlay */}
      <UserDetailCard
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
      />

      {/* Cluster Sidebar Overlay */}
      <ClusterSidebar
        users={selectedClusterUsers || []}
        onClose={() => setSelectedClusterUsers(null)}
        onUserSelect={(user) => {
          setSelectedClusterUsers(null);
          setSelectedUser(user);
        }}
      />
    </div>
  );
};

export default MapView;
