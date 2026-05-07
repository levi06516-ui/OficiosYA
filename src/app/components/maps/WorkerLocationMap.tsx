import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import { LatLngExpression, divIcon, Icon } from 'leaflet';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Star, MapPin, Phone, Navigation2 } from 'lucide-react';
import { useNavigate } from 'react-router';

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

interface Worker {
  id: string;
  nombre: string;
  oficio: string;
  calificacion: number;
  disponible: boolean;
  ubicacion: {
    lat: number;
    lng: number;
  };
  radioServicio: number; // en metros
  tarifaPorHora?: number;
  foto?: string;
}

interface WorkerLocationMapProps {
  workers: Worker[];
  center: LatLngExpression;
  zoom?: number;
  onWorkerSelect?: (workerId: string) => void;
  showServiceRadius?: boolean;
}

// Icono personalizado para trabajadores
const createWorkerIcon = (disponible: boolean) => divIcon({
  className: 'custom-div-icon',
  html: `<div style="background-color: ${disponible ? '#10b981' : '#6b7280'}; border: 3px solid white; border-radius: 50%; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(0,0,0,0.3);">
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="white">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  </div>`,
  iconSize: [40, 40],
  iconAnchor: [20, 20],
  popupAnchor: [0, -20],
});

export function WorkerLocationMap({ 
  workers, 
  center, 
  zoom = 13, 
  onWorkerSelect,
  showServiceRadius = true 
}: WorkerLocationMapProps) {
  const navigate = useNavigate();

  const handleViewProfile = (workerId: string) => {
    if (onWorkerSelect) {
      onWorkerSelect(workerId);
    } else {
      navigate(`/cliente/trabajador/${workerId}`);
    }
  };

  return (
    <div className="h-full rounded-lg overflow-hidden">
      <MapContainer
        center={center}
        zoom={zoom}
        className="h-full w-full"
        style={{ minHeight: '500px' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {workers.map((worker) => (
          <div key={worker.id}>
            {/* Radio de servicio */}
            {showServiceRadius && (
              <Circle
                center={[worker.ubicacion.lat, worker.ubicacion.lng]}
                radius={worker.radioServicio}
                pathOptions={{
                  color: worker.disponible ? '#10b981' : '#6b7280',
                  fillColor: worker.disponible ? '#10b981' : '#6b7280',
                  fillOpacity: 0.1,
                  weight: 2,
                }}
              />
            )}

            {/* Marcador del trabajador */}
            <Marker
              position={[worker.ubicacion.lat, worker.ubicacion.lng]}
              icon={createWorkerIcon(worker.disponible)}
            >
              <Popup minWidth={250} maxWidth={300}>
                <div className="p-2">
                  <div className="flex items-start gap-3 mb-3">
                    {worker.foto ? (
                      <img
                        src={worker.foto}
                        alt={worker.nombre}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                        <span className="text-lg font-semibold">
                          {worker.nombre.charAt(0)}
                        </span>
                      </div>
                    )}
                    <div className="flex-1">
                      <h4 className="font-semibold text-base">{worker.nombre}</h4>
                      <p className="text-sm text-muted-foreground">{worker.oficio}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{worker.calificacion.toFixed(1)}</span>
                      </div>
                    </div>
                  </div>

                  {worker.tarifaPorHora && (
                    <div className="mb-3 p-2 bg-muted rounded">
                      <p className="text-sm">
                        <span className="text-muted-foreground">Tarifa: </span>
                        <span className="font-semibold">${worker.tarifaPorHora}/hora</span>
                      </p>
                    </div>
                  )}

                  <div className="mb-3">
                    <Badge 
                      variant={worker.disponible ? 'default' : 'secondary'}
                      className={worker.disponible ? 'bg-green-500' : ''}
                    >
                      {worker.disponible ? 'Disponible ahora' : 'No disponible'}
                    </Badge>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className="flex-1"
                      onClick={() => handleViewProfile(worker.id)}
                    >
                      Ver Perfil
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        window.open(
                          `https://www.google.com/maps/dir/?api=1&destination=${worker.ubicacion.lat},${worker.ubicacion.lng}`,
                          '_blank'
                        );
                      }}
                    >
                      <Navigation2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Popup>
            </Marker>
          </div>
        ))}
      </MapContainer>
    </div>
  );
}