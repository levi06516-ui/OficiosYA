import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Calendar, DollarSign, MapPin, Navigation, Loader2 } from 'lucide-react';
import { useGeolocation } from '../../hooks/useGeolocation';
import { toast } from 'sonner';
import { Button } from '../../components/ui/button';

export function NuevaSolicitud() {
  const navigate = useNavigate();
  const { location, requestLocation } = useGeolocation();
  const [solicitandoUbicacion, setSolicitandoUbicacion] = useState(false);
  const [ubicacionSeleccionada, setUbicacionSeleccionada] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [formData, setFormData] = useState({
    categoria: '',
    titulo: '',
    descripcion: '',
    zona: '',
    fechaPreferida: '',
    presupuesto: '',
    esUrgente: false,
  });

  const categorias = [
    'Plomería',
    'Electricidad',
    'Carpintería',
    'Pintura',
    'Limpieza',
    'Jardinería',
    'Reparación de Electrodomésticos',
    'Albañilería',
    'Cerrajería',
    'Otro',
  ];

  const zonas = ['Norte', 'Sur', 'Centro', 'Este', 'Oeste'];

  const handleObtenerUbicacion = async () => {
    setSolicitandoUbicacion(true);
    try {
      await requestLocation();
      if (location) {
        setUbicacionSeleccionada({
          lat: location.latitude,
          lng: location.longitude,
        });
        toast.success('Ubicación obtenida', {
          description: 'Tu ubicación actual ha sido registrada para esta solicitud',
        });
      }
    } catch (err) {
      toast.error('No se pudo obtener la ubicación', {
        description: 'Por favor, verifica los permisos de ubicación',
      });
    } finally {
      setSolicitandoUbicacion(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulación de publicación exitosa
    navigate('/cliente/solicitudes');
  };

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-6 space-y-6">
      <button
        onClick={() => navigate('/cliente')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
      >
        <ArrowLeft className="w-5 h-5" />
        Volver
      </button>

      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Publicar Solicitud de Servicio
        </h1>
        <p className="text-gray-600 mt-1">
          Describe el trabajo que necesitas y recibe propuestas
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-6">
        {/* Categoría */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Categoría del Servicio *
          </label>
          <select
            value={formData.categoria}
            onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          >
            <option value="">Selecciona una categoría</option>
            {categorias.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Título */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Título del Trabajo *
          </label>
          <input
            type="text"
            value={formData.titulo}
            onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Ej: Reparación de tubería con fuga"
            required
          />
        </div>

        {/* Descripción */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Descripción Detallada *
          </label>
          <textarea
            value={formData.descripcion}
            onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={5}
            placeholder="Describe el trabajo que necesitas, incluye detalles importantes..."
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            Incluye todos los detalles relevantes para recibir propuestas precisas
          </p>
        </div>

        {/* Zona y Fecha */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Zona *
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={formData.zona}
                onChange={(e) => setFormData({ ...formData, zona: e.target.value })}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Selecciona tu zona</option>
                {zonas.map((zona) => (
                  <option key={zona} value={zona}>
                    {zona}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fecha Preferida
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="date"
                value={formData.fechaPreferida}
                onChange={(e) => setFormData({ ...formData, fechaPreferida: e.target.value })}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Ubicación GPS (Opcional) */}
        <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
          <label className="block text-sm font-medium text-gray-800 mb-3">
            📍 Ubicación del Servicio (Opcional)
          </label>
          <p className="text-sm text-gray-700 mb-3">
            Comparte tu ubicación GPS para que los trabajadores sepan exactamente dónde prestar el servicio.
          </p>
          
          {ubicacionSeleccionada ? (
            <div className="bg-white p-4 rounded-lg border border-blue-300 mb-3">
              <div className="flex items-center gap-2 text-green-700 mb-2">
                <MapPin className="w-5 h-5 fill-current" />
                <span className="font-semibold">Ubicación registrada</span>
              </div>
              <p className="text-sm text-gray-600">
                Lat: {ubicacionSeleccionada.lat.toFixed(6)}, Lng: {ubicacionSeleccionada.lng.toFixed(6)}
              </p>
              <button
                type="button"
                onClick={() => setUbicacionSeleccionada(null)}
                className="text-sm text-red-600 hover:text-red-700 mt-2 underline"
              >
                Eliminar ubicación
              </button>
            </div>
          ) : (
            <Button
              type="button"
              onClick={handleObtenerUbicacion}
              disabled={solicitandoUbicacion}
              variant="outline"
              className="w-full border-blue-300 hover:bg-blue-100"
            >
              {solicitandoUbicacion ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Obteniendo ubicación...
                </>
              ) : (
                <>
                  <Navigation className="w-5 h-5 mr-2" />
                  Usar Mi Ubicación Actual
                </>
              )}
            </Button>
          )}
        </div>

        {/* Presupuesto */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Presupuesto Estimado (Opcional)
          </label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={formData.presupuesto}
              onChange={(e) => setFormData({ ...formData, presupuesto: e.target.value })}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Ej: $50 - $100"
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Los trabajadores verán este rango al enviar sus propuestas
          </p>
        </div>

        {/* Urgente */}
        <div className="flex items-start gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <input
            type="checkbox"
            checked={formData.esUrgente}
            onChange={(e) => setFormData({ ...formData, esUrgente: e.target.checked })}
            className="mt-1"
          />
          <div>
            <div className="font-medium text-gray-800">Marcar como urgente</div>
            <div className="text-sm text-gray-600">
              Tu solicitud tendrá prioridad y llegará a más trabajadores
            </div>
          </div>
        </div>

        {/* Botones */}
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => navigate('/cliente')}
            className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition font-medium"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
          >
            Publicar Solicitud
          </button>
        </div>
      </form>
    </div>
  );
}