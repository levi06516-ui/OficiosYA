import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { LatLngExpression, Icon } from 'leaflet';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { MapPin, Navigation, Loader2 } from 'lucide-react';
import { useGeolocation } from '../../hooks/useGeolocation';
import { toast } from 'sonner';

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

interface LocationPickerProps {
  initialLocation?: LatLngExpression;
  onLocationSelect: (location: { lat: number; lng: number; address?: string }) => void;
  className?: string;
}

function LocationMarker({ 
  position, 
  setPosition 
}: { 
  position: LatLngExpression; 
  setPosition: (pos: LatLngExpression) => void 
}) {
  const map = useMapEvents({
    click(e) {
      setPosition([e.latlng.lat, e.latlng.lng]);
    },
  });

  return <Marker position={position} />;
}

export function LocationPicker({ 
  initialLocation, 
  onLocationSelect, 
  className = '' 
}: LocationPickerProps) {
  const defaultLocation: LatLngExpression = [-2.1709, -79.9224]; // Guayaquil, Ecuador
  const [position, setPosition] = useState<LatLngExpression>(initialLocation || defaultLocation);
  const [address, setAddress] = useState('');
  const [isLoadingAddress, setIsLoadingAddress] = useState(false);
  const { location, loading: geoLoading } = useGeolocation();

  // Obtener dirección desde coordenadas (Reverse Geocoding)
  const getAddressFromCoords = async (lat: number, lng: number) => {
    setIsLoadingAddress(true);
    try {
      // Usando Nominatim de OpenStreetMap (gratuito)
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
      );
      const data = await response.json();
      
      if (data.display_name) {
        setAddress(data.display_name);
      }
    } catch (error) {
      console.error('Error obteniendo dirección:', error);
    } finally {
      setIsLoadingAddress(false);
    }
  };

  // Actualizar dirección cuando cambia la posición
  useEffect(() => {
    const lat = Array.isArray(position) ? position[0] : position.lat;
    const lng = Array.isArray(position) ? position[1] : position.lng;
    getAddressFromCoords(lat, lng);
  }, [position]);

  const handleUseCurrentLocation = () => {
    if (location) {
      const newPosition: LatLngExpression = [location.latitude, location.longitude];
      setPosition(newPosition);
      toast.success('Ubicación actual obtenida');
    } else {
      toast.error('No se pudo obtener tu ubicación actual');
    }
  };

  const handleConfirmLocation = () => {
    const lat = Array.isArray(position) ? position[0] : position.lat;
    const lng = Array.isArray(position) ? position[1] : position.lng;
    
    onLocationSelect({
      lat,
      lng,
      address: address || undefined,
    });
    
    toast.success('Ubicación confirmada');
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5" />
          Seleccionar Ubicación
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Botón de ubicación actual */}
        <Button
          variant="outline"
          className="w-full"
          onClick={handleUseCurrentLocation}
          disabled={geoLoading || !location}
        >
          {geoLoading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Obteniendo ubicación...
            </>
          ) : (
            <>
              <Navigation className="h-4 w-4 mr-2" />
              Usar mi ubicación actual
            </>
          )}
        </Button>

        {/* Mapa */}
        <div className="h-[400px] rounded-lg overflow-hidden border">
          <MapContainer
            center={position}
            zoom={15}
            className="h-full w-full"
            key={`${Array.isArray(position) ? position[0] : position.lat}-${Array.isArray(position) ? position[1] : position.lng}`}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <LocationMarker position={position} setPosition={setPosition} />
          </MapContainer>
        </div>

        {/* Dirección */}
        <div className="space-y-2">
          <Label>Dirección</Label>
          {isLoadingAddress ? (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              Obteniendo dirección...
            </div>
          ) : (
            <Input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="La dirección se detectará automáticamente o escríbela aquí"
            />
          )}
          <p className="text-xs text-muted-foreground">
            Haz clic en el mapa para cambiar la ubicación
          </p>
        </div>

        {/* Coordenadas */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label className="text-xs">Latitud</Label>
            <Input
              value={Array.isArray(position) ? position[0].toFixed(6) : position.lat.toFixed(6)}
              readOnly
              className="text-sm"
            />
          </div>
          <div>
            <Label className="text-xs">Longitud</Label>
            <Input
              value={Array.isArray(position) ? position[1].toFixed(6) : position.lng.toFixed(6)}
              readOnly
              className="text-sm"
            />
          </div>
        </div>

        {/* Botón confirmar */}
        <Button onClick={handleConfirmLocation} className="w-full">
          <MapPin className="h-4 w-4 mr-2" />
          Confirmar Ubicación
        </Button>
      </CardContent>
    </Card>
  );
}