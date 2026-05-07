import { useParams, useNavigate } from 'react-router';
import { LiveTrackingMap } from '../../components/maps/LiveTrackingMap';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { ArrowLeft, Phone, MessageCircle, MapPin, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export function TrackingEnVivo() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data
  const servicio = {
    id: id || '1',
    cliente: {
      nombre: 'María García',
      telefono: '+593 99 987 6543',
    },
    ubicacionServicio: [-2.1709, -79.9224] as [number, number],
    categoria: 'Plomería',
    descripcion: 'Reparación de fuga en tubería del baño',
    estado: 'en-curso',
    horaInicio: new Date(Date.now() - 30 * 60 * 1000),
  };

  const handleCall = () => {
    window.location.href = `tel:${servicio.cliente.telefono}`;
  };

  const handleMessage = () => {
    toast.info('Función de mensajería en desarrollo');
  };

  const handleArrived = () => {
    toast.success('¡Has marcado que llegaste al lugar!', {
      description: 'El cliente será notificado',
    });
  };

  const handleFinish = () => {
    navigate(`/trabajador/trabajo/${id}/finalizar`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/trabajador/trabajos')}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Servicio en Curso</h1>
            <p className="text-muted-foreground">
              Tu ubicación se comparte en vivo con el cliente
            </p>
          </div>
        </div>
        <Badge variant="default" className="bg-green-500">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            Activo
          </span>
        </Badge>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Button
          variant="outline"
          className="h-auto py-4 flex-col gap-2"
          onClick={handleCall}
        >
          <Phone className="h-6 w-6" />
          <span>Llamar</span>
        </Button>
        <Button
          variant="outline"
          className="h-auto py-4 flex-col gap-2"
          onClick={handleMessage}
        >
          <MessageCircle className="h-6 w-6" />
          <span>Mensaje</span>
        </Button>
        <Button
          variant="outline"
          className="h-auto py-4 flex-col gap-2 bg-blue-50"
          onClick={handleArrived}
        >
          <MapPin className="h-6 w-6 text-blue-600" />
          <span className="text-blue-600">He Llegado</span>
        </Button>
        <Button
          className="h-auto py-4 flex-col gap-2 bg-green-600 hover:bg-green-700"
          onClick={handleFinish}
        >
          <CheckCircle className="h-6 w-6" />
          <span>Finalizar</span>
        </Button>
      </div>

      {/* Live Tracking Map */}
      <LiveTrackingMap
        serviceLocation={servicio.ubicacionServicio}
        isTracking={true}
        role="trabajador"
        workerName="Tú"
        clientName={servicio.cliente.nombre}
      />

      {/* Service Info */}
      <Card>
        <CardHeader>
          <CardTitle>Detalles del Servicio</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Cliente:</span>
            <span className="font-medium">{servicio.cliente.nombre}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Categoría:</span>
            <span className="font-medium">{servicio.categoria}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Hora de inicio:</span>
            <span className="font-medium">
              {servicio.horaInicio.toLocaleTimeString('es-ES', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Tiempo transcurrido:</span>
            <span className="font-medium">
              {Math.floor((Date.now() - servicio.horaInicio.getTime()) / 60000)} minutos
            </span>
          </div>
          <div className="pt-2 border-t">
            <span className="text-muted-foreground block mb-1">Descripción:</span>
            <p className="text-sm">{servicio.descripcion}</p>
          </div>
        </CardContent>
      </Card>

      {/* Privacy Notice */}
      <Card className="bg-amber-50 border-amber-200">
        <CardContent className="pt-6">
          <div className="flex gap-3">
            <MapPin className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-medium text-amber-900">
                Compartiendo Ubicación
              </p>
              <p className="text-sm text-amber-700">
                Tu ubicación GPS está siendo compartida en tiempo real con el cliente.
                Esta información solo es visible durante el servicio activo y se detiene
                automáticamente al finalizar.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
