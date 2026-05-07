import { useNavigate } from 'react-router';
import { Search, Briefcase, DollarSign, Star, Clock, CheckCircle, TrendingUp } from 'lucide-react';

export function DashboardTrabajador() {
  const navigate = useNavigate();

  const trabajosRecientes = [
    {
      id: '1',
      titulo: 'Reparación de tubería con fuga',
      cliente: 'María García',
      zona: 'Norte',
      estado: 'en_curso',
      precio: '$60',
      fecha: '2026-04-07',
    },
    {
      id: '2',
      titulo: 'Instalación de grifería',
      cliente: 'Pedro López',
      zona: 'Centro',
      estado: 'finalizado',
      precio: '$45',
      fecha: '2026-04-05',
      calificacion: 5,
    },
  ];

  const solicitudesNuevas = [
    {
      id: '1',
      titulo: 'Instalación de luminarias LED',
      categoria: 'Electricidad',
      zona: 'Norte',
      presupuesto: '$40-60',
      urgente: false,
      fecha: '2026-04-07',
    },
    {
      id: '2',
      titulo: 'Reparación urgente de calentador',
      categoria: 'Plomería',
      zona: 'Norte',
      presupuesto: '$80-120',
      urgente: true,
      fecha: '2026-04-07',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Bienvenido de nuevo, Juan
        </h1>
        <p className="text-gray-600 mt-1">
          Gestiona tus trabajos y encuentra nuevas oportunidades
        </p>
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Briefcase className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">127</div>
              <div className="text-xs text-gray-600">Trabajos Totales</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-yellow-100 p-2 rounded-lg">
              <Star className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">4.8</div>
              <div className="text-xs text-gray-600">Calificación</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-green-100 p-2 rounded-lg">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">$3.2K</div>
              <div className="text-xs text-gray-600">Este Mes</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-purple-100 p-2 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">+15%</div>
              <div className="text-xs text-gray-600">vs Mes Anterior</div>
            </div>
          </div>
        </div>
      </div>

      {/* Acciones Rápidas */}
      <div className="grid md:grid-cols-2 gap-4">
        <button
          onClick={() => navigate('/trabajador/solicitudes')}
          className="bg-blue-600 text-white p-6 rounded-xl hover:bg-blue-700 transition flex items-center gap-4 shadow-lg"
        >
          <Search className="w-12 h-12" />
          <div className="text-left">
            <div className="font-bold text-lg">Ver Solicitudes</div>
            <div className="text-sm text-blue-100">
              {solicitudesNuevas.length} nuevas solicitudes disponibles
            </div>
          </div>
        </button>

        <button
          onClick={() => navigate('/trabajador/trabajos')}
          className="bg-white border-2 border-gray-200 p-6 rounded-xl hover:border-blue-300 transition flex items-center gap-4 shadow-sm"
        >
          <Briefcase className="w-12 h-12 text-blue-600" />
          <div className="text-left">
            <div className="font-bold text-lg text-gray-800">Mis Trabajos</div>
            <div className="text-sm text-gray-600">
              Gestiona tus trabajos activos
            </div>
          </div>
        </button>
      </div>

      {/* Nuevas Solicitudes */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">
            Nuevas Solicitudes en tu Zona
          </h2>
          <button
            onClick={() => navigate('/trabajador/solicitudes')}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            Ver todas
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {solicitudesNuevas.map((solicitud) => (
            <div
              key={solicitud.id}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition cursor-pointer"
              onClick={() => navigate(`/trabajador/solicitud/${solicitud.id}`)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                    {solicitud.categoria}
                  </span>
                  {solicitud.urgente && (
                    <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-medium">
                      Urgente
                    </span>
                  )}
                </div>
              </div>

              <h3 className="font-bold text-gray-800 mb-2">{solicitud.titulo}</h3>

              <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                <span>📍 {solicitud.zona}</span>
                <span>💵 {solicitud.presupuesto}</span>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/trabajador/solicitud/${solicitud.id}`);
                }}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Ver Detalles y Postular
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Trabajos Recientes */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">Mis Trabajos Recientes</h2>
          <button
            onClick={() => navigate('/trabajador/trabajos')}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            Ver todos
          </button>
        </div>

        <div className="space-y-4">
          {trabajosRecientes.map((trabajo) => (
            <div
              key={trabajo.id}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition cursor-pointer"
              onClick={() => navigate(`/trabajador/trabajo/${trabajo.id}`)}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {trabajo.estado === 'en_curso' && (
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        En Curso
                      </span>
                    )}
                    {trabajo.estado === 'finalizado' && (
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" />
                        Finalizado
                      </span>
                    )}
                  </div>

                  <h3 className="font-semibold text-gray-800 mb-1">{trabajo.titulo}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>👤 {trabajo.cliente}</span>
                    <span>📍 {trabajo.zona}</span>
                    <span className="text-green-600 font-medium">{trabajo.precio}</span>
                    {trabajo.calificacion && (
                      <span className="flex items-center gap-1 text-yellow-600">
                        <Star className="w-4 h-4 fill-current" />
                        {trabajo.calificacion}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
