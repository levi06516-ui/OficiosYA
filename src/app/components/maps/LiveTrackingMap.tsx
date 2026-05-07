import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle } from 'react-leaflet';
import { LatLngExpression, divIcon, Icon } from 'leaflet';
import { useGeolocation } from '../../hooks/useGeolocation';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { MapPin, Navigation, User, Clock } from 'lucide-react';

// Fix para los iconos de Leaflet
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// @ts-ignore
delete Icon.Default.prototype._getIconUrl;
Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

// Iconos personalizados
const workerIcon = divIcon({
  className: 'custom-div-icon',
  html: `<div style="background-color: #3b82f6; border: 3px solid white; border-radius: 50%; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 8px rgba(0,0,0,0.3);">
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="white">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  </div>`,
  iconSize: [30, 30],
  iconAnchor: [15, 15],
});

const clientIcon = divIcon({
  className: 'custom-div-icon',
  html: `<div style="background-color: #10b981; border: 3px solid white; border-radius: 50%; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 8px rgba(0,0,0,0.3);">
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="white">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    </svg>
  </div>`,
  iconSize: [30, 30],
  iconAnchor: [15, 15],
});

interface LiveTrackingMapProps {
  serviceLocation: LatLngExpression;
  workerLocation?: LatLngExpression;
  isTracking?: boolean;
  role: 'cliente' | 'trabajador';
  workerName?: string;
  clientName?: string;
  estimatedArrival?: Date;
}

export function LiveTrackingMap({
  serviceLocation,
  workerLocation: initialWorkerLocation,
  isTracking = false,
  role,
  workerName = 'Trabajador',
  clientName = 'Cliente',
  estimatedArrival,
}: LiveTrackingMapProps) {
  const { location: currentLocation } = useGeolocation({ 
    watch: isTracking,
    enableHighAccuracy: true 
  });
  
  const [workerLocation, setWorkerLocation] = useState<LatLngExpression | undefined>(
    initialWorkerLocation
  );
  const [path, setPath] = useState<LatLngExpression[]>([]);
  const [distance, setDistance] = useState<number | null>(null);

  // Actualizar ubicación del trabajador en tiempo real
  useEffect(() => {
    if (role === 'trabajador' && currentLocation && isTracking) {
      const newLocation: LatLngExpression = [
        currentLocation.latitude,
        currentLocation.longitude,
      ];
      setWorkerLocation(newLocation);
      setPath(prev => [...prev, newLocation]);
      
      // Calcular distancia al destino
      const dist = calculateDistance(
        currentLocation.latitude,
        currentLocation.longitude,
        Array.isArray(serviceLocation) ? serviceLocation[0] : serviceLocation.lat,
        Array.isArray(serviceLocation) ? serviceLocation[1] : serviceLocation.lng
      );
      setDistance(dist);
    }
  }, [currentLocation, isTracking, role, serviceLocation]);

  // Simular movimiento del trabajador si no hay tracking real (demo)
  useEffect(() => {
    if (!isTracking && !initialWorkerLocation && role === 'cliente') {
      // Simular trabajador acercándose
      const serviceLat = Array.isArray(serviceLocation) ? serviceLocation[0] : serviceLocation.lat;
      const serviceLng = Array.isArray(serviceLocation) ? serviceLocation[1] : serviceLocation.lng;
      
      setWorkerLocation([serviceLat + 0.01, serviceLng + 0.01]);
    }
  }, [isTracking, initialWorkerLocation, role, serviceLocation]);

  const mapCenter = workerLocation || serviceLocation;

  return (
    <div className="space-y-4">
      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <User className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Trabajador</p>
                <p className="font-semibold">{workerName}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {distance !== null && (
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Navigation className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Distancia</p>
                  <p className="font-semibold">{distance.toFixed(2)} km</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {estimatedArrival && (
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Clock className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Llegada estimada</p>
                  <p className="font-semibold">
                    {estimatedArrival.toLocaleTimeString('es-ES', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Map */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Tracking en Vivo
            </CardTitle>
            {isTracking && (
              <Badge variant="default" className="bg-green-500">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  En vivo
                </span>
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-[500px] rounded-lg overflow-hidden">
            <MapContainer
              center={mapCenter}
              zoom={14}
              className="h-full w-full"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {/* Ubicación del servicio (cliente) */}
              <Marker position={serviceLocation} icon={clientIcon}>
                <Popup>
                  <div className="text-center">
                    <p className="font-semibold">{clientName}</p>
                    <p className="text-sm text-muted-foreground">Ubicación del servicio</p>
                  </div>
                </Popup>
              </Marker>

              {/* Radio de precisión del servicio */}
              <Circle
                center={serviceLocation}
                radius={50}
                pathOptions={{ color: '#10b981', fillColor: '#10b981', fillOpacity: 0.1 }}
              />

              {/* Ubicación del trabajador */}
              {workerLocation && (
                <>
                  <Marker position={workerLocation} icon={workerIcon}>
                    <Popup>
                      <div className="text-center">
                        <p className="font-semibold">{workerName}</p>
                        <p className="text-sm text-muted-foreground">
                          {isTracking ? 'En camino' : 'Ubicación actual'}
                        </p>
                      </div>
                    </Popup>
                  </Marker>

                  {/* Radio de precisión del trabajador */}
                  <Circle
                    center={workerLocation}
                    radius={currentLocation?.accuracy || 50}
                    pathOptions={{ color: '#3b82f6', fillColor: '#3b82f6', fillOpacity: 0.1 }}
                  />
                </>
              )}

              {/* Ruta recorrida */}
              {path.length > 1 && (
                <Polyline
                  positions={path}
                  pathOptions={{ 
                    color: '#3b82f6', 
                    weight: 4,
                    opacity: 0.7,
                    dashArray: '10, 10'
                  }}
                />
              )}
            </MapContainer>
          </div>

          {/* Leyenda */}
          <div className="flex items-center justify-center gap-6 mt-4 p-3 bg-muted rounded-lg">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white" />
              <span className="text-sm">Trabajador</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded-full border-2 border-white" />
              <span className="text-sm">Ubicación del servicio</span>
            </div>
            {path.length > 1 && (
              <div className="flex items-center gap-2">
                <div className="w-8 h-1 bg-blue-500 opacity-70" style={{ borderTop: '2px dashed #3b82f6' }} />
                <span className="text-sm">Ruta</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Función para calcular distancia entre dos puntos (Haversine)
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radio de la Tierra en km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(degrees: number): number {
  return degrees * (Math.PI / 180);
}
