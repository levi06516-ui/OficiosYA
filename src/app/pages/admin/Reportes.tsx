import { useState } from 'react';
import { AlertTriangle, Eye, CheckCircle, XCircle, Clock, User, Flag } from 'lucide-react';

export function Reportes() {
  const [filtroEstado, setFiltroEstado] = useState('pendiente');
  const [reporteSeleccionado, setReporteSeleccionado] = useState<string | null>(null);

  const reportes = [
    {
      id: '1',
      tipo: 'trabajador',
      reportante: 'María García',
      reportado: 'Carlos Rodríguez',
      motivo: 'Trabajo Incompleto',
      descripcion:
        'El trabajador no completó el trabajo acordado. Dejó el trabajo a medias y no respondió a mis mensajes.',
      fecha: '2026-04-07',
      estado: 'pendiente',
      prioridad: 'alta',
      evidencia: 'Fotos y conversación',
    },
    {
      id: '2',
      tipo: 'cliente',
      reportante: 'Juan Pérez',
      reportado: 'Pedro López',
      motivo: 'No Pago',
      descripcion:
        'El cliente no realizó el pago acordado después de completar el trabajo.',
      fecha: '2026-04-06',
      estado: 'en_revision',
      prioridad: 'media',
      evidencia: 'Acuerdo por mensaje',
    },
    {
      id: '3',
      tipo: 'trabajador',
      reportante: 'Ana Martínez',
      reportado: 'Luis Gómez',
      motivo: 'Comportamiento Inapropiado',
      descripcion: 'El trabajador tuvo un comportamiento poco profesional durante el servicio.',
      fecha: '2026-04-05',
      estado: 'resuelto',
      prioridad: 'alta',
      evidencia: 'Testimonio',
      resolucion: 'Advertencia enviada al trabajador',
    },
    {
      id: '4',
      tipo: 'cliente',
      reportante: 'Carlos Ramírez',
      reportado: 'Sandra Pérez',
      motivo: 'Cancelación sin Aviso',
      descripcion: 'La cliente canceló el trabajo el mismo día sin previo aviso.',
      fecha: '2026-04-04',
      estado: 'resuelto',
      prioridad: 'baja',
      evidencia: 'Historial de mensajes',
      resolucion: 'Cliente contactado y se acordó compensación',
    },
  ];

  const estadoConfig = {
    pendiente: { label: 'Pendiente', color: 'yellow', icon: Clock },
    en_revision: { label: 'En Revisión', color: 'blue', icon: Eye },
    resuelto: { label: 'Resuelto', color: 'green', icon: CheckCircle },
    rechazado: { label: 'Rechazado', color: 'gray', icon: XCircle },
  };

  const prioridadConfig = {
    alta: { label: 'Alta', color: 'red' },
    media: { label: 'Media', color: 'yellow' },
    baja: { label: 'Baja', color: 'blue' },
  };

  const reportesFiltrados = reportes.filter((r) => r.estado === filtroEstado);

  const handleAccion = (reporteId: string, accion: string) => {
    alert(`Acción "${accion}" aplicada al reporte ${reporteId}`);
    setReporteSeleccionado(null);
  };

  const reporteDetalle = reportes.find((r) => r.id === reporteSeleccionado);

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Gestión de Reportes</h1>
        <p className="text-gray-600 mt-1">
          Revisa y gestiona los reportes de la plataforma
        </p>
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(estadoConfig).map(([key, config]) => {
          const Icon = config.icon;
          const count = reportes.filter((r) => r.estado === key).length;
          const colorClasses = {
            yellow: 'bg-yellow-100 text-yellow-600',
            blue: 'bg-blue-100 text-blue-600',
            green: 'bg-green-100 text-green-600',
            gray: 'bg-gray-100 text-gray-600',
          };

          return (
            <div key={key} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${colorClasses[config.color as keyof typeof colorClasses]}`}>
                  <Icon className="w-6 h-6" />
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

      {/* Filtros */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center gap-2 mb-3">
          <Flag className="w-5 h-5 text-gray-600" />
          <span className="font-medium text-gray-800">Filtrar por estado:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {Object.entries(estadoConfig).map(([key, config]) => (
            <button
              key={key}
              onClick={() => setFiltroEstado(key)}
              className={`px-4 py-2 rounded-lg transition font-medium ${
                filtroEstado === key
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {config.label}
            </button>
          ))}
        </div>
      </div>

      {/* Lista de Reportes */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          {reportesFiltrados.map((reporte) => {
            const prioridad = prioridadConfig[reporte.prioridad as keyof typeof prioridadConfig];
            const prioridadColors = {
              red: 'bg-red-100 text-red-800',
              yellow: 'bg-yellow-100 text-yellow-800',
              blue: 'bg-blue-100 text-blue-800',
            };

            return (
              <div
                key={reporte.id}
                onClick={() => setReporteSeleccionado(reporte.id)}
                className={`bg-white p-6 rounded-xl shadow-sm border-2 transition cursor-pointer ${
                  reporteSeleccionado === reporte.id
                    ? 'border-blue-500'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-orange-600" />
                    <span className="font-bold text-gray-800">{reporte.motivo}</span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${prioridadColors[prioridad.color as keyof typeof prioridadColors]}`}>
                    {prioridad.label}
                  </span>
                </div>

                <div className="space-y-2 text-sm text-gray-600 mb-3">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>
                      <strong>Reportante:</strong> {reporte.reportante}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Flag className="w-4 h-4" />
                    <span>
                      <strong>Reportado:</strong> {reporte.reportado}
                    </span>
                  </div>
                </div>

                <p className="text-gray-700 text-sm mb-3 line-clamp-2">
                  {reporte.descripcion}
                </p>

                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{new Date(reporte.fecha).toLocaleDateString('es-ES')}</span>
                  <span className="text-blue-600 font-medium">Ver detalles →</span>
                </div>
              </div>
            );
          })}

          {reportesFiltrados.length === 0 && (
            <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-200 text-center">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-800 mb-2">
                No hay reportes en esta categoría
              </h3>
              <p className="text-gray-600">Todos los reportes han sido procesados</p>
            </div>
          )}
        </div>

        {/* Panel de Detalles */}
        <div className="lg:sticky lg:top-6 h-fit">
          {reporteDetalle ? (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-6">
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  Detalles del Reporte
                </h2>
                <span className="text-sm text-gray-500">ID: #{reporteDetalle.id}</span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Motivo
                  </label>
                  <div className="text-gray-900 font-semibold">{reporteDetalle.motivo}</div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Descripción
                  </label>
                  <div className="text-gray-900">{reporteDetalle.descripcion}</div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Reportante
                    </label>
                    <div className="text-gray-900">{reporteDetalle.reportante}</div>
                    <div className="text-xs text-gray-500">Cliente</div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Reportado
                    </label>
                    <div className="text-gray-900">{reporteDetalle.reportado}</div>
                    <div className="text-xs text-gray-500 capitalize">{reporteDetalle.tipo}</div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Evidencia
                  </label>
                  <div className="text-gray-900">{reporteDetalle.evidencia}</div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Fecha del Reporte
                  </label>
                  <div className="text-gray-900">
                    {new Date(reporteDetalle.fecha).toLocaleDateString('es-ES')}
                  </div>
                </div>

                {reporteDetalle.resolucion && (
                  <div className="bg-green-50 p-4 rounded-lg">
                    <label className="block text-sm font-medium text-green-800 mb-1">
                      Resolución
                    </label>
                    <div className="text-green-900">{reporteDetalle.resolucion}</div>
                  </div>
                )}
              </div>

              {reporteDetalle.estado === 'pendiente' && (
                <div className="space-y-3 pt-6 border-t">
                  <button
                    onClick={() => handleAccion(reporteDetalle.id, 'Advertir')}
                    className="w-full px-4 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition"
                  >
                    Advertir Usuario
                  </button>
                  <button
                    onClick={() => handleAccion(reporteDetalle.id, 'Suspender')}
                    className="w-full px-4 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
                  >
                    Suspender Usuario
                  </button>
                  <button
                    onClick={() => handleAccion(reporteDetalle.id, 'Bloquear')}
                    className="w-full px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                  >
                    Bloquear Usuario
                  </button>
                  <button
                    onClick={() => handleAccion(reporteDetalle.id, 'Marcar como Resuelto')}
                    className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                  >
                    Marcar como Resuelto
                  </button>
                  <button
                    onClick={() => handleAccion(reporteDetalle.id, 'Rechazar')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                  >
                    Rechazar Reporte
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-200 text-center">
              <Eye className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-800 mb-2">
                Selecciona un reporte
              </h3>
              <p className="text-gray-600">
                Haz clic en un reporte para ver sus detalles
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
