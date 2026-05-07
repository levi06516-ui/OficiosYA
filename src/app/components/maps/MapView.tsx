import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { LatLngExpression, Icon } from 'leaflet';

// Fix para los iconos de Leaflet en Vite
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

interface MapViewProps {
  center: LatLngExpression;
  zoom?: number;
  markers?: Array<{
    position: LatLngExpression;
    popup?: React.ReactNode;
    icon?: Icon;
  }>;
  className?: string;
  children?: React.ReactNode;
}

export function MapView({ center, zoom = 13, markers, className = '', children }: MapViewProps) {
  return (
    <MapContainer
      center={center}
      zoom={zoom}
      className={`rounded-lg ${className}`}
      style={{ height: '100%', width: '100%', minHeight: '400px' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      {markers?.map((marker, index) => (
        <Marker key={index} position={marker.position} icon={marker.icon}>
          {marker.popup && <Popup>{marker.popup}</Popup>}
        </Marker>
      ))}
      
      {children}
    </MapContainer>
  );
}