import { useParams, useNavigate } from 'react-router';
import { LiveTrackingMap } from '../../components/maps/LiveTrackingMap';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { ArrowLeft, Phone, MessageCircle, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export function TrackingEnVivo() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data - en producción vendría de la base de datos
  const servicio = {
    id: id || '1',
    trabajador: {
      nombre: 'Juan Pérez',
      telefono: '+593 99 123 4567',
      foto: undefined,
    },
    ubicacionServicio: [-2.1709, -79.9224] as [number, number],
    ubicacionTrabajador: [-2.1809, -79.9324] as [number, number],
    estado: 'en-curso',
    horaInicio: new Date(Date.now() - 30 * 60 * 1000), // Hace 30 minutos
    estimadaLlegada: new Date(Date.now() + 15 * 60 * 1000), // En 15 minutos
  };

  const handleCall = () => {
    window.location.href = `tel:${servicio.trabajador.telefono}`;
  };

  const handleMessage = () => {
    toast.info('Función de mensajería en desarrollo');
  };

  const handleEmergency = () => {
    toast.error('Reportando emergencia...', {
      description: 'El administrador será notificado',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/cliente/solicitudes')}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Servicio en Curso</h1>
            <p className="text-muted-foreground">
              Seguimiento en tiempo real
            </p>
          </div>
        </div>
        <Badge variant="default" className="bg-green-500">
          En Curso
        </Badge>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Button
          variant="outline"
          className="h-auto py-4 flex-col gap-2"
          onClick={handleCall}
        >
          <Phone className="h-6 w-6" />
          <span>Llamar al Trabajador</span>
        </Button>
        <Button
          variant="outline"
          className="h-auto py-4 flex-col gap-2"
          onClick={handleMessage}
        >
          <MessageCircle className="h-6 w-6" />
          <span>Enviar Mensaje</span>
        </Button>
        <Button
          variant="destructive"
          className="h-auto py-4 flex-col gap-2"
          onClick={handleEmergency}
        >
          <AlertCircle className="h-6 w-6" />
          <span>Reportar Problema</span>
        </Button>
      </div>

      {/* Live Tracking Map */}
      <LiveTrackingMap
        serviceLocation={servicio.ubicacionServicio}
        workerLocation={servicio.ubicacionTrabajador}
        isTracking={true}
        role="cliente"
        workerName={servicio.trabajador.nombre}
        clientName="Mi Ubicación"
        estimatedArrival={servicio.estimadaLlegada}
      />

      {/* Service Info */}
      <Card>
        <CardHeader>
          <CardTitle>Información del Servicio</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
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
            <span className="text-muted-foreground">Duración:</span>
            <span className="font-medium">
              {Math.floor((Date.now() - servicio.horaInicio.getTime()) / 60000)} minutos
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Trabajador:</span>
            <span className="font-medium">{servicio.trabajador.nombre}</span>
          </div>
        </CardContent>
      </Card>

      {/* Instructions */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="flex gap-3">
            <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-medium text-blue-900">
                Seguimiento Activo
              </p>
              <p className="text-sm text-blue-700">
                Puedes ver la ubicación del trabajador en tiempo real. Si tienes algún problema,
                usa los botones de acción rápida para comunicarte o reportar una incidencia.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
