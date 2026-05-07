import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Search, MapPin, DollarSign, Clock, AlertCircle, Filter } from 'lucide-react';

export function SolicitudesDisponibles() {
  const navigate = useNavigate();
  const [filtros, setFiltros] = useState({
    busqueda: '',
    categoria: '',
    zona: '',
    urgente: false,
  });

  const categorias = ['Todas', 'Plomería', 'Electricidad', 'Carpintería', 'Pintura'];
  const zonas = ['Todas', 'Norte', 'Sur', 'Centro', 'Este', 'Oeste'];

  const solicitudes = [
    {
      id: '1',
      titulo: 'Reparación urgente de calentador',
      categoria: 'Plomería',
      descripcion: 'El calentador de agua dejó de funcionar. Necesito reparación urgente.',
      zona: 'Norte',
      presupuesto: '$80-120',
      urgente: true,
      fecha: '2026-04-07',
      fechaPublicacion: '2026-04-07 08:30',
      cliente: 'María García',
      propuestas: 2,
    },
    {
      id: '2',
      titulo: 'Instalación de luminarias LED',
      categoria: 'Electricidad',
      descripcion: 'Necesito instalar 6 luminarias LED en sala y comedor.',
      zona: 'Norte',
      presupuesto: '$40-60',
      urgente: false,
      fecha: '2026-04-08',
      fechaPublicacion: '2026-04-06 14:20',
      cliente: 'Pedro López',
      propuestas: 5,
    },
    {
      id: '3',
      titulo: 'Reparación de fuga en baño',
      categoria: 'Plomería',
      descripcion: 'Hay una fuga constante en el lavabo del baño principal.',
      zona: 'Centro',
      presupuesto: '$50-70',
      urgente: false,
      fecha: '2026-04-09',
      fechaPublicacion: '2026-04-06 16:45',
      cliente: 'Ana Martínez',
      propuestas: 3,
    },
    {
      id: '4',
      titulo: 'Destapado de cañería',
      categoria: 'Plomería',
      descripcion: 'La cañería de la cocina está tapada y el agua no drena.',
      zona: 'Norte',
      presupuesto: '$30-50',
      urgente: true,
      fecha: '2026-04-07',
      fechaPublicacion: '2026-04-07 10:15',
      cliente: 'Carlos Rodríguez',
      propuestas: 1,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Solicitudes Disponibles
        </h1>
        <p className="text-gray-600 mt-1">
          Encuentra trabajos que coincidan con tus habilidades
        </p>
      </div>

      {/* Barra de Búsqueda y Filtros */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={filtros.busqueda}
            onChange={(e) => setFiltros({ ...filtros, busqueda: e.target.value })}
            placeholder="Buscar solicitudes..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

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

          <div className="md:col-span-2 flex items-end gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filtros.urgente}
                onChange={(e) => setFiltros({ ...filtros, urgente: e.target.checked })}
                className="w-4 h-4 text-red-600"
              />
              <span className="text-sm text-gray-700">Solo urgentes</span>
            </label>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
              <Filter className="w-4 h-4" />
              Más filtros
            </button>
          </div>
        </div>
      </div>

      {/* Información */}
      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm text-blue-900">
              <strong>Consejo:</strong> Responde rápido a las solicitudes urgentes para aumentar tus
              posibilidades de ser seleccionado. Los clientes valoran la rapidez y profesionalismo.
            </p>
          </div>
        </div>
      </div>

      {/* Resultados */}
      <div>
        <p className="text-gray-600 mb-4">
          {solicitudes.length} solicitudes encontradas
        </p>

        <div className="space-y-4">
          {solicitudes.map((solicitud) => (
            <div
              key={solicitud.id}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition cursor-pointer"
              onClick={() => navigate(`/trabajador/solicitud/${solicitud.id}`)}
            >
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                      {solicitud.categoria}
                    </span>
                    {solicitud.urgente && (
                      <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        Urgente
                      </span>
                    )}
                    <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs">
                      {solicitud.propuestas} propuestas
                    </span>
                  </div>

                  <h3 className="font-bold text-gray-800 text-lg mb-2">
                    {solicitud.titulo}
                  </h3>

                  <p className="text-gray-600 mb-3">{solicitud.descripcion}</p>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{solicitud.zona}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4" />
                      <span>{solicitud.presupuesto}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>Fecha: {new Date(solicitud.fecha).toLocaleDateString('es-ES')}</span>
                    </div>
                  </div>

                  <div className="mt-3 text-xs text-gray-500">
                    Publicado hace{' '}
                    {Math.floor(
                      (new Date().getTime() - new Date(solicitud.fechaPublicacion).getTime()) /
                        (1000 * 60 * 60)
                    )}{' '}
                    horas
                  </div>
                </div>

                <div className="flex lg:flex-col gap-2 lg:w-48">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/trabajador/solicitud/${solicitud.id}`);
                    }}
                    className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
                  >
                    Ver Detalles
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/trabajador/solicitud/${solicitud.id}/postular`);
                    }}
                    className="flex-1 px-4 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition font-medium"
                  >
                    Postular
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
