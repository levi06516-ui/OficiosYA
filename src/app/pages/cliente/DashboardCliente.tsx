import { useNavigate } from 'react-router';
import { Search, PlusCircle, FileText, Star, Clock, CheckCircle } from 'lucide-react';

export function DashboardCliente() {
  const navigate = useNavigate();

  const solicitudesRecientes = [
    {
      id: '1',
      categoria: 'Plomería',
      descripcion: 'Reparación de tubería con fuga',
      zona: 'Norte',
      estado: 'en_curso',
      propuestas: 3,
      trabajador: 'Juan Pérez'
    },
    {
      id: '2',
      categoria: 'Electricidad',
      descripcion: 'Instalación de luminarias',
      zona: 'Centro',
      estado: 'solicitado',
      propuestas: 5
    },
    {
      id: '3',
      categoria: 'Carpintería',
      descripcion: 'Reparación de puerta principal',
      zona: 'Sur',
      estado: 'finalizado',
      calificacion: 5
    },
  ];

  const estadoBadge = (estado: string) => {
    const styles = {
      solicitado: 'bg-yellow-100 text-yellow-800',
      en_curso: 'bg-blue-100 text-blue-800',
      finalizado: 'bg-green-100 text-green-800',
    };
    const labels = {
      solicitado: 'Solicitado',
      en_curso: 'En Curso',
      finalizado: 'Finalizado',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[estado as keyof typeof styles]}`}>
        {labels[estado as keyof typeof labels]}
      </span>
    );
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Bienvenido a OficiosYA
        </h1>
        <p className="text-gray-600 mt-1">
          ¿Qué necesitas hacer hoy?
        </p>
      </div>

      {/* Acciones Rápidas */}
      <div className="grid md:grid-cols-2 gap-4">
        <button
          onClick={() => navigate('/cliente/solicitud/nueva')}
          className="bg-blue-600 text-white p-6 rounded-xl hover:bg-blue-700 transition flex items-center gap-4 shadow-lg"
        >
          <PlusCircle className="w-12 h-12" />
          <div className="text-left">
            <div className="font-bold text-lg">Publicar Solicitud</div>
            <div className="text-sm text-blue-100">
              Describe el servicio que necesitas
            </div>
          </div>
        </button>

        <button
          onClick={() => navigate('/cliente/buscar')}
          className="bg-white border-2 border-gray-200 p-6 rounded-xl hover:border-blue-300 transition flex items-center gap-4 shadow-sm"
        >
          <Search className="w-12 h-12 text-blue-600" />
          <div className="text-left">
            <div className="font-bold text-lg text-gray-800">Buscar Trabajadores</div>
            <div className="text-sm text-gray-600">
              Encuentra profesionales cerca de ti
            </div>
          </div>
        </button>
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-100 p-2 rounded-lg">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">1</div>
              <div className="text-xs text-gray-600">Solicitado</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">1</div>
              <div className="text-xs text-gray-600">En Curso</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-2 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">1</div>
              <div className="text-xs text-gray-600">Finalizados</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="bg-purple-100 p-2 rounded-lg">
              <Star className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">5.0</div>
              <div className="text-xs text-gray-600">Mi Calificación</div>
            </div>
          </div>
        </div>
      </div>

      {/* Solicitudes Recientes */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">Mis Solicitudes</h2>
          <button
            onClick={() => navigate('/cliente/solicitudes')}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            Ver todas
          </button>
        </div>

        <div className="space-y-4">
          {solicitudesRecientes.map((solicitud) => (
            <div
              key={solicitud.id}
              className="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition cursor-pointer"
              onClick={() => navigate(`/cliente/solicitud/${solicitud.id}`)}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                      {solicitud.categoria}
                    </span>
                    {estadoBadge(solicitud.estado)}
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-1">
                    {solicitud.descripcion}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>📍 {solicitud.zona}</span>
                    {solicitud.estado === 'solicitado' && (
                      <span className="text-green-600 font-medium">
                        {solicitud.propuestas} propuestas recibidas
                      </span>
                    )}
                    {solicitud.estado === 'en_curso' && (
                      <span className="text-blue-600 font-medium">
                        Trabajador: {solicitud.trabajador}
                      </span>
                    )}
                    {solicitud.estado === 'finalizado' && solicitud.calificacion && (
                      <span className="flex items-center gap-1 text-yellow-600 font-medium">
                        <Star className="w-4 h-4 fill-current" />
                        {solicitud.calificacion}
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
