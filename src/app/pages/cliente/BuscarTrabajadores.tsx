import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Search, MapPin, Star, Verified, Filter, Map, List, Navigation, Loader2 } from 'lucide-react';
import { WorkerLocationMap } from '../../components/maps/WorkerLocationMap';
import { useGeolocation } from '../../hooks/useGeolocation';
import { Button } from '../../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { toast } from 'sonner';

export function BuscarTrabajadores() {
  const navigate = useNavigate();
  const { location, error, requestLocation } = useGeolocation();
  const [vistaActual, setVistaActual] = useState<'lista' | 'mapa'>('lista');
  const [centroMapa, setCentroMapa] = useState<[number, number] | null>(null);
  const [solicitandoUbicacion, setSolicitandoUbicacion] = useState(false);
  const [filtros, setFiltros] = useState({
    busqueda: '',
    categoria: '',
    zona: '',
    disponibilidad: 'todos',
    soloVerificados: false,
  });

  const categorias = [
    'Todas',
    'Plomería',
    'Electricidad',
    'Carpintería',
    'Pintura',
    'Limpieza',
    'Jardinería',
    'Reparación de Electrodomésticos',
    'Albañilería',
    'Cerrajería',
  ];

  const zonas = ['Todas', 'Norte', 'Sur', 'Centro', 'Este', 'Oeste'];

  const trabajadores = [
    {
      id: '1',
      nombre: 'Juan Pérez',
      foto: '👨‍🔧',
      categoria: 'Plomería',
      calificacion: 4.8,
      trabajosCompletados: 127,
      zona: 'Norte',
      verificado: true,
      disponible: true,
      precio: '$15-25/hora',
      descripcion: 'Plomero con 10 años de experiencia en instalaciones y reparaciones.',
      ubicacion: { lat: -2.1709, lng: -79.9224 },
      radioServicio: 5000,
      tarifaPorHora: 20,
    },
    {
      id: '2',
      nombre: 'María González',
      foto: '👩‍🔧',
      categoria: 'Electricidad',
      calificacion: 5.0,
      trabajosCompletados: 89,
      zona: 'Centro',
      verificado: true,
      disponible: true,
      precio: '$20-30/hora',
      descripcion: 'Electricista certificada. Instalaciones residenciales y comerciales.',
      ubicacion: { lat: -2.1909, lng: -79.8824 },
      radioServicio: 8000,
      tarifaPorHora: 25,
    },
    {
      id: '3',
      nombre: 'Carlos Ramírez',
      foto: '👨‍🎨',
      categoria: 'Pintura',
      calificacion: 4.6,
      trabajosCompletados: 56,
      zona: 'Sur',
      verificado: true,
      disponible: false,
      precio: '$12-20/hora',
      descripcion: 'Pintor profesional. Interiores y exteriores.',
      ubicacion: { lat: -2.2109, lng: -79.9124 },
      radioServicio: 6000,
      tarifaPorHora: 16,
    },
    {
      id: '4',
      nombre: 'Ana Martínez',
      foto: '👩‍🏭',
      categoria: 'Carpintería',
      calificacion: 4.9,
      trabajosCompletados: 143,
      zona: 'Norte',
      verificado: true,
      disponible: true,
      precio: '$18-28/hora',
      descripcion: 'Carpintera especializada en muebles a medida y reparaciones.',
      ubicacion: { lat: -2.1509, lng: -79.9424 },
      radioServicio: 7000,
      tarifaPorHora: 23,
    },
  ];

  const handleObtenerUbicacion = async () => {
    setSolicitandoUbicacion(true);
    try {
      await requestLocation();
      if (location) {
        setCentroMapa([location.latitude, location.longitude]);
        setVistaActual('mapa'); // Cambiar a vista de mapa automáticamente
        toast.success('Ubicación obtenida', {
          description: 'Mostrando trabajadores cerca de ti',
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

  const defaultCenter = centroMapa || 
    (location ? [location.latitude, location.longitude] : [-2.1709, -79.9224]) as [number, number];

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Buscar Trabajadores
        </h1>
        <p className="text-gray-600 mt-1">
          Encuentra profesionales cerca de ti
        </p>
      </div>

      {/* Botón de Ubicación Actual */}
      <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-start gap-3">
            <MapPin className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-gray-800 mb-1">
                Encuentra trabajadores cerca de ti
              </h3>
              <p className="text-sm text-gray-600">
                {location 
                  ? 'Ubicación detectada. Mostrando trabajadores cercanos.'
                  : 'Permite el acceso a tu ubicación para encontrar los mejores profesionales en tu zona.'}
              </p>
            </div>
          </div>
          <Button
            onClick={handleObtenerUbicacion}
            disabled={solicitandoUbicacion}
            className="bg-blue-600 hover:bg-blue-700 text-white"
            size="lg"
          >
            {solicitandoUbicacion ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Obteniendo...
              </>
            ) : (
              <>
                <Navigation className="w-5 h-5 mr-2" />
                Usar Mi Ubicación Actual
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Barra de Búsqueda */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={filtros.busqueda}
            onChange={(e) => setFiltros({ ...filtros, busqueda: e.target.value })}
            placeholder="Buscar por nombre o servicio..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Filtros */}
        <div className="grid md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Categoría
            </label>
            <select
              value={filtros.categoria}
              onChange={(e) => setFiltros({ ...filtros, categoria: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categorias.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Zona
            </label>
            <select
              value={filtros.zona}
              onChange={(e) => setFiltros({ ...filtros, zona: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {zonas.map((zona) => (
                <option key={zona} value={zona}>
                  {zona}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Disponibilidad
            </label>
            <select
              value={filtros.disponibilidad}
              onChange={(e) => setFiltros({ ...filtros, disponibilidad: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="todos">Todos</option>
              <option value="disponible">Disponibles</option>
              <option value="no_disponible">No disponibles</option>
            </select>
          </div>

          <div className="flex items-end">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filtros.soloVerificados}
                onChange={(e) => setFiltros({ ...filtros, soloVerificados: e.target.checked })}
                className="w-4 h-4 text-blue-600"
              />
              <span className="text-sm text-gray-700">Solo verificados</span>
            </label>
          </div>
        </div>
      </div>

      {/* Resultados */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <p className="text-gray-600">
            {trabajadores.length} trabajadores encontrados
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant={vistaActual === 'lista' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setVistaActual('lista')}
            >
              <List className="w-4 h-4 mr-2" />
              Lista
            </Button>
            <Button
              variant={vistaActual === 'mapa' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setVistaActual('mapa')}
            >
              <Map className="w-4 h-4 mr-2" />
              Mapa
            </Button>
          </div>
        </div>

        {vistaActual === 'lista' ? (
          <div className="grid md:grid-cols-2 gap-4">
            {trabajadores.map((trabajador) => (
              <div
                key={trabajador.id}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition cursor-pointer"
                onClick={() => navigate(`/cliente/trabajador/${trabajador.id}`)}
              >
                <div className="flex items-start gap-4">
                  <div className="text-5xl">{trabajador.foto}</div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-gray-800">{trabajador.nombre}</h3>
                          {trabajador.verificado && (
                            <Verified className="w-5 h-5 text-blue-600 fill-current" />
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{trabajador.categoria}</p>
                      </div>
                      {trabajador.disponible ? (
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                          Disponible
                        </span>
                      ) : (
                        <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs font-medium">
                          Ocupado
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-4 mb-3 text-sm">
                      <div className="flex items-center gap-1 text-yellow-600">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="font-medium">{trabajador.calificacion}</span>
                        <span className="text-gray-500">
                          ({trabajador.trabajosCompletados})
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span>{trabajador.zona}</span>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 mb-3">{trabajador.descripcion}</p>

                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-blue-600">{trabajador.precio}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/cliente/trabajador/${trabajador.id}`);
                        }}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
                      >
                        Ver Perfil
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="h-[600px]">
            <WorkerLocationMap
              workers={trabajadores.map(t => ({
                id: t.id,
                nombre: t.nombre,
                oficio: t.categoria,
                calificacion: t.calificacion,
                disponible: t.disponible,
                ubicacion: t.ubicacion,
                radioServicio: t.radioServicio,
                tarifaPorHora: t.tarifaPorHora,
              }))}
              center={defaultCenter as [number, number]}
              zoom={13}
              showServiceRadius={true}
            />
          </div>
        )}
      </div>
    </div>
  );
}