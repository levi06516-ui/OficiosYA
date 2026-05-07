import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Clock, AlertCircle, CheckCircle, PlayCircle, PlusCircle, Filter, Star } from 'lucide-react';

export function MisSolicitudes() {
  const navigate = useNavigate();
  const [filtroEstado, setFiltroEstado] = useState('todos');

  const solicitudes = [
    {
      id: '1',
      categoria: 'Plomería',
      titulo: 'Reparación de tubería con fuga',
      descripcion: 'Tengo una fuga en la tubería del baño que necesita reparación urgente',
      zona: 'Norte',
      estado: 'en_curso',
      propuestas: 3,
      trabajador: 'Juan Pérez',
      fecha: '2026-04-05',
      presupuesto: '$50 - $80',
    },
    {
      id: '2',
      categoria: 'Electricidad',
      titulo: 'Instalación de luminarias LED',
      descripcion: 'Necesito instalar 6 luminarias LED en sala y comedor',
      zona: 'Centro',
      estado: 'solicitado',
      propuestas: 5,
      fecha: '2026-04-07',
      presupuesto: '$40 - $60',
    },
    {
      id: '3',
      categoria: 'Carpintería',
      titulo: 'Reparación de puerta principal',
      descripcion: 'La puerta principal tiene problemas en las bisagras',
      zona: 'Sur',
      estado: 'finalizado',
      trabajador: 'Ana Martínez',
      fecha: '2026-04-01',
      calificacion: 5,
      trabajadorCalificado: true,
    },
    {
      id: '4',
      categoria: 'Pintura',
      titulo: 'Pintar habitación',
      descripcion: 'Pintura de habitación de 15m2, incluye paredes y techo',
      zona: 'Norte',
      estado: 'cancelado',
      fecha: '2026-03-28',
    },
    {
      id: '5',
      categoria: 'Plomería',
      titulo: 'Instalación de lavamanos',
      descripcion: 'Instalación de lavamanos nuevo en baño',
      zona: 'Centro',
      estado: 'finalizado',
      trabajador: 'Carlos Rodríguez',
      fecha: '2026-04-03',
      presupuesto: '$70',
      trabajadorCalificado: false,
    },
  ];

  const estadoConfig = {
    solicitado: {
      icon: Clock,
      color: 'yellow',
      label: 'Solicitado',
      bgClass: 'bg-yellow-100',
      textClass: 'text-yellow-800',
      iconBgClass: 'bg-yellow-100',
      iconTextClass: 'text-yellow-600',
    },
    en_curso: {
      icon: PlayCircle,
      color: 'blue',
      label: 'En Curso',
      bgClass: 'bg-blue-100',
      textClass: 'text-blue-800',
      iconBgClass: 'bg-blue-100',
      iconTextClass: 'text-blue-600',
    },
    finalizado: {
      icon: CheckCircle,
      color: 'green',
      label: 'Finalizado',
      bgClass: 'bg-green-100',
      textClass: 'text-green-800',
      iconBgClass: 'bg-green-100',
      iconTextClass: 'text-green-600',
    },
    cancelado: {
      icon: AlertCircle,
      color: 'gray',
      label: 'Cancelado',
      bgClass: 'bg-gray-100',
      textClass: 'text-gray-800',
      iconBgClass: 'bg-gray-100',
      iconTextClass: 'text-gray-600',
    },
  };

  const solicitudesFiltradas =
    filtroEstado === 'todos'
      ? solicitudes
      : solicitudes.filter((s) => s.estado === filtroEstado);

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Mis Solicitudes
          </h1>
          <p className="text-gray-600 mt-1">
            Gestiona tus solicitudes de servicio
          </p>
        </div>
        <button
          onClick={() => navigate('/cliente/solicitud/nueva')}
          className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <PlusCircle className="w-5 h-5" />
          Nueva Solicitud
        </button>
      </div>

      {/* Filtros */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="w-5 h-5 text-gray-600" />
          <span className="font-medium text-gray-800">Filtrar por estado:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { value: 'todos', label: 'Todos' },
            { value: 'solicitado', label: 'Solicitado' },
            { value: 'en_curso', label: 'En Curso' },
            { value: 'finalizado', label: 'Finalizado' },
            { value: 'cancelado', label: 'Cancelado' },
          ].map((filtro) => (
            <button
              key={filtro.value}
              onClick={() => setFiltroEstado(filtro.value)}
              className={`px-4 py-2 rounded-lg transition font-medium ${
                filtroEstado === filtro.value
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filtro.label}
            </button>
          ))}
        </div>
      </div>

      {/* Estadísticas rápidas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(estadoConfig).map(([key, config]) => {
          const Icon = config.icon;
          const count = solicitudes.filter((s) => s.estado === key).length;
          return (
            <div key={key} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-center gap-3">
                <div className={`${config.iconBgClass} p-2 rounded-lg`}>
                  <Icon className={`w-6 h-6 ${config.iconTextClass}`} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-800">{count}</div>
                  <div className="text-xs text-gray-600">{config.label}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lista de Solicitudes */}
      <div className="space-y-4">
        {solicitudesFiltradas.length === 0 ? (
          <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-200 text-center">
            <div className="text-gray-400 text-6xl mb-4">📋</div>
            <h3 className="font-semibold text-gray-800 mb-2">
              No hay solicitudes en esta categoría
            </h3>
            <p className="text-gray-600 mb-6">
              Crea una nueva solicitud para comenzar
            </p>
            <button
              onClick={() => navigate('/cliente/solicitud/nueva')}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Crear Solicitud
            </button>
          </div>
        ) : (
          solicitudesFiltradas.map((solicitud) => {
            const config = estadoConfig[solicitud.estado as keyof typeof estadoConfig];
            const Icon = config.icon;

            return (
              <div
                key={solicitud.id}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition cursor-pointer"
                onClick={() => navigate(`/cliente/solicitud/${solicitud.id}`)}
              >
                <div className="flex flex-col md:flex-row gap-4">
                  <div className={`${config.iconBgClass} p-3 rounded-lg h-fit`}>
                    <Icon className={`w-8 h-8 ${config.iconTextClass}`} />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                        {solicitud.categoria}
                      </span>
                      <span className={`${config.bgClass} ${config.textClass} px-3 py-1 rounded-full text-xs font-medium`}>
                        {config.label}
                      </span>
                      {solicitud.estado === 'solicitado' && solicitud.propuestas > 0 && (
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                          {solicitud.propuestas} propuestas
                        </span>
                      )}
                    </div>

                    <h3 className="font-bold text-gray-800 text-lg mb-2">
                      {solicitud.titulo}
                    </h3>

                    <p className="text-gray-600 text-sm mb-3">
                      {solicitud.descripcion}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                      <span>📍 {solicitud.zona}</span>
                      <span>📅 {new Date(solicitud.fecha).toLocaleDateString('es-ES')}</span>
                      {solicitud.presupuesto && (
                        <span>💵 {solicitud.presupuesto}</span>
                      )}
                      {solicitud.trabajador && (
                        <span className="text-blue-600 font-medium">
                          👤 {solicitud.trabajador}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex md:flex-col gap-2">
                    {solicitud.estado === 'finalizado' && 'trabajadorCalificado' in solicitud && !solicitud.trabajadorCalificado && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/cliente/solicitud/${solicitud.id}/calificar`);
                        }}
                        className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition text-sm whitespace-nowrap"
                      >
                        <Star className="w-4 h-4" />
                        Calificar
                      </button>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/cliente/solicitud/${solicitud.id}`);
                      }}
                      className="flex-1 md:flex-none px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm whitespace-nowrap"
                    >
                      Ver Detalles
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
