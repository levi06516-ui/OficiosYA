import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Clock, PlayCircle, CheckCircle, XCircle, Star, DollarSign } from 'lucide-react';

export function MisTrabajos() {
  const navigate = useNavigate();
  const [filtroEstado, setFiltroEstado] = useState('todos');

  const trabajos = [
    {
      id: '1',
      titulo: 'Reparación de tubería con fuga',
      cliente: 'María García',
      zona: 'Norte',
      estado: 'en_curso',
      precio: '$60',
      fechaInicio: '2026-04-05',
      fechaEstimada: '2026-04-07',
    },
    {
      id: '2',
      titulo: 'Instalación de grifería',
      cliente: 'Pedro López',
      zona: 'Centro',
      estado: 'finalizado',
      precio: '$45',
      fechaInicio: '2026-04-03',
      fechaFin: '2026-04-04',
      calificacion: 5,
      resena: 'Excelente trabajo, muy profesional.',
      clienteCalificado: false,
    },
    {
      id: '3',
      titulo: 'Destapado de cañerías',
      cliente: 'Ana Martínez',
      zona: 'Sur',
      estado: 'pendiente',
      precio: '$40',
      fechaEstimada: '2026-04-10',
    },
    {
      id: '4',
      titulo: 'Reparación de ducha',
      cliente: 'Carlos Rodríguez',
      zona: 'Norte',
      estado: 'finalizado',
      precio: '$55',
      fechaInicio: '2026-03-28',
      fechaFin: '2026-03-29',
      calificacion: 4,
      resena: 'Buen trabajo, aunque tardó un poco más de lo esperado.',
      clienteCalificado: true,
    },
  ];

  const estadoConfig = {
    pendiente: {
      icon: Clock,
      label: 'Pendiente',
      bgClass: 'bg-yellow-100',
      textClass: 'text-yellow-800',
      iconBgClass: 'bg-yellow-100',
      iconTextClass: 'text-yellow-600',
    },
    en_curso: {
      icon: PlayCircle,
      label: 'En Curso',
      bgClass: 'bg-blue-100',
      textClass: 'text-blue-800',
      iconBgClass: 'bg-blue-100',
      iconTextClass: 'text-blue-600',
    },
    finalizado: {
      icon: CheckCircle,
      label: 'Finalizado',
      bgClass: 'bg-green-100',
      textClass: 'text-green-800',
      iconBgClass: 'bg-green-100',
      iconTextClass: 'text-green-600',
    },
    cancelado: {
      icon: XCircle,
      label: 'Cancelado',
      bgClass: 'bg-gray-100',
      textClass: 'text-gray-800',
      iconBgClass: 'bg-gray-100',
      iconTextClass: 'text-gray-600',
    },
  };

  const trabajosFiltrados =
    filtroEstado === 'todos'
      ? trabajos
      : trabajos.filter((t) => t.estado === filtroEstado);

  const totalGanado = trabajos
    .filter((t) => t.estado === 'finalizado')
    .reduce((sum, t) => sum + parseFloat(t.precio.replace('$', '')), 0);

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Mis Trabajos
        </h1>
        <p className="text-gray-600 mt-1">
          Administra todos tus trabajos activos y completados
        </p>
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(estadoConfig).map(([key, config]) => {
          const Icon = config.icon;
          const count = trabajos.filter((t) => t.estado === key).length;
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

      {/* Resumen de Ganancias */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-xl shadow-lg text-white">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm opacity-90 mb-1">Total Ganado (Trabajos Completados)</div>
            <div className="text-4xl font-bold">${totalGanado.toFixed(2)}</div>
          </div>
          <DollarSign className="w-16 h-16 opacity-50" />
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center gap-2 mb-3">
          <span className="font-medium text-gray-800">Filtrar por estado:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { value: 'todos', label: 'Todos' },
            { value: 'pendiente', label: 'Pendiente' },
            { value: 'en_curso', label: 'En Curso' },
            { value: 'finalizado', label: 'Finalizado' },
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

      {/* Lista de Trabajos */}
      <div className="space-y-4">
        {trabajosFiltrados.length === 0 ? (
          <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-200 text-center">
            <div className="text-gray-400 text-6xl mb-4">💼</div>
            <h3 className="font-semibold text-gray-800 mb-2">
              No hay trabajos en esta categoría
            </h3>
            <p className="text-gray-600 mb-6">
              Busca nuevas solicitudes para encontrar trabajo
            </p>
            <button
              onClick={() => navigate('/trabajador/solicitudes')}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Ver Solicitudes
            </button>
          </div>
        ) : (
          trabajosFiltrados.map((trabajo) => {
            const config = estadoConfig[trabajo.estado as keyof typeof estadoConfig];
            const Icon = config.icon;

            return (
              <div
                key={trabajo.id}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition cursor-pointer"
                onClick={() => navigate(`/trabajador/trabajo/${trabajo.id}`)}
              >
                <div className="flex flex-col md:flex-row gap-4">
                  <div className={`${config.iconBgClass} p-3 rounded-lg h-fit`}>
                    <Icon className={`w-8 h-8 ${config.iconTextClass}`} />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className={`${config.bgClass} ${config.textClass} px-3 py-1 rounded-full text-xs font-medium`}>
                        {config.label}
                      </span>
                      {trabajo.calificacion && (
                        <span className="flex items-center gap-1 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-medium">
                          <Star className="w-3 h-3 fill-current" />
                          {trabajo.calificacion}
                        </span>
                      )}
                    </div>

                    <h3 className="font-bold text-gray-800 text-lg mb-2">
                      {trabajo.titulo}
                    </h3>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-2">
                      <span>👤 {trabajo.cliente}</span>
                      <span>📍 {trabajo.zona}</span>
                      <span className="text-green-600 font-medium">{trabajo.precio}</span>
                    </div>

                    <div className="text-sm text-gray-600">
                      {trabajo.estado === 'pendiente' && (
                        <span>📅 Fecha estimada: {new Date(trabajo.fechaEstimada).toLocaleDateString('es-ES')}</span>
                      )}
                      {trabajo.estado === 'en_curso' && (
                        <span>
                          📅 Inicio: {new Date(trabajo.fechaInicio).toLocaleDateString('es-ES')} |
                          Estimado: {new Date(trabajo.fechaEstimada).toLocaleDateString('es-ES')}
                        </span>
                      )}
                      {trabajo.estado === 'finalizado' && (
                        <span>
                          📅 {new Date(trabajo.fechaInicio).toLocaleDateString('es-ES')} - {new Date(trabajo.fechaFin).toLocaleDateString('es-ES')}
                        </span>
                      )}
                    </div>

                    {trabajo.resena && (
                      <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-700 italic">"{trabajo.resena}"</p>
                      </div>
                    )}
                  </div>

                  <div className="flex md:flex-col gap-2">
                    {trabajo.estado === 'en_curso' && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/trabajador/trabajo/${trabajo.id}/finalizar`);
                        }}
                        className="flex-1 md:flex-none px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm whitespace-nowrap"
                      >
                        Finalizar
                      </button>
                    )}
                    {trabajo.estado === 'finalizado' && 'clienteCalificado' in trabajo && !trabajo.clienteCalificado && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/trabajador/trabajo/${trabajo.id}/calificar`);
                        }}
                        className="flex-1 md:flex-none px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition text-sm whitespace-nowrap"
                      >
                        Calificar Cliente
                      </button>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/trabajador/trabajo/${trabajo.id}`);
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
