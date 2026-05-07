import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, MapPin, Star, Verified, Calendar, MessageSquare, Flag } from 'lucide-react';

export function PerfilTrabajador() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Datos de ejemplo
  const trabajador = {
    id: id,
    nombre: 'Juan Pérez',
    foto: '👨‍🔧',
    categoria: 'Plomería',
    calificacion: 4.8,
    trabajosCompletados: 127,
    zona: 'Norte',
    verificado: true,
    miembroDesde: '2024-01-15',
    descripcion:
      'Plomero profesional con más de 10 años de experiencia. Especializado en reparaciones de emergencia, instalaciones residenciales y comerciales. Trabajo con garantía y materiales de primera calidad.',
    servicios: [
      'Reparación de fugas',
      'Instalación de tuberías',
      'Destapado de cañerías',
      'Instalación de grifería',
      'Reparación de calentadores',
      'Instalación de bombas de agua',
    ],
    disponibilidad: 'Lunes a Sábado, 8:00 AM - 6:00 PM',
    precioHora: '$15-25',
    telefono: '+593 99 123 4567',
    email: 'juan.perez@email.com',
  };

  const resenas = [
    {
      id: '1',
      cliente: 'María García',
      calificacion: 5,
      comentario:
        'Excelente trabajo. Llegó puntual, fue muy profesional y dejó todo limpio. Muy recomendado.',
      fecha: '2026-03-15',
      servicio: 'Reparación de fuga',
    },
    {
      id: '2',
      cliente: 'Pedro López',
      calificacion: 5,
      comentario:
        'Muy buen servicio. Solucionó el problema rápidamente y el precio fue justo.',
      fecha: '2026-03-10',
      servicio: 'Instalación de grifería',
    },
    {
      id: '3',
      cliente: 'Ana Rodríguez',
      calificacion: 4,
      comentario:
        'Buen trabajo en general. Tardó un poco más de lo esperado pero el resultado fue bueno.',
      fecha: '2026-02-28',
      servicio: 'Destapado de cañerías',
    },
  ];

  const promedioCalificacion = (
    resenas.reduce((sum, r) => sum + r.calificacion, 0) / resenas.length
  ).toFixed(1);

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
      >
        <ArrowLeft className="w-5 h-5" />
        Volver
      </button>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Información Principal */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header del Perfil */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="text-7xl">{trabajador.foto}</div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h1 className="text-2xl font-bold text-gray-800">
                        {trabajador.nombre}
                      </h1>
                      {trabajador.verificado && (
                        <Verified className="w-6 h-6 text-blue-600 fill-current" />
                      )}
                    </div>
                    <p className="text-gray-600">{trabajador.categoria}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                    <span className="font-bold text-gray-800">{trabajador.calificacion}</span>
                    <span className="text-gray-600">
                      ({trabajador.trabajosCompletados} trabajos)
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <MapPin className="w-5 h-5" />
                    <span>{trabajador.zona}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <Calendar className="w-5 h-5" />
                    <span>
                      Desde {new Date(trabajador.miembroDesde).toLocaleDateString('es-ES')}
                    </span>
                  </div>
                </div>

                <p className="text-gray-700 leading-relaxed">{trabajador.descripcion}</p>
              </div>
            </div>
          </div>

          {/* Servicios Ofrecidos */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Servicios Ofrecidos</h2>
            <div className="grid md:grid-cols-2 gap-3">
              {trabajador.servicios.map((servicio, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-gray-700 bg-gray-50 p-3 rounded-lg"
                >
                  <span className="text-blue-600">✓</span>
                  <span>{servicio}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reseñas */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">
                Reseñas ({resenas.length})
              </h2>
              <div className="flex items-center gap-2">
                <Star className="w-6 h-6 text-yellow-500 fill-current" />
                <span className="font-bold text-2xl text-gray-800">
                  {promedioCalificacion}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {resenas.map((resena) => (
                <div key={resena.id} className="border-b border-gray-200 pb-4 last:border-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="font-semibold text-gray-800">{resena.cliente}</div>
                      <div className="text-sm text-gray-600">{resena.servicio}</div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-yellow-500 mb-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < resena.calificacion ? 'fill-current' : ''
                            }`}
                          />
                        ))}
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date(resena.fecha).toLocaleDateString('es-ES')}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700">{resena.comentario}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Panel Lateral */}
        <div className="space-y-4">
          {/* Acciones */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-3">
            <h3 className="font-bold text-gray-800 mb-4">Contratar</h3>

            <button
              onClick={() => navigate('/cliente/solicitud/nueva')}
              className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Solicitar Servicio
            </button>

            <button className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
              <MessageSquare className="w-5 h-5" />
              Enviar Mensaje
            </button>

            <button className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition">
              <Flag className="w-5 h-5" />
              Reportar
            </button>
          </div>

          {/* Información de Contacto */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="font-bold text-gray-800 mb-4">Información</h3>
            <div className="space-y-3 text-sm">
              <div>
                <div className="text-gray-600 mb-1">Disponibilidad</div>
                <div className="font-medium text-gray-800">{trabajador.disponibilidad}</div>
              </div>
              <div>
                <div className="text-gray-600 mb-1">Precio por hora</div>
                <div className="font-medium text-gray-800">{trabajador.precioHora}</div>
              </div>
              <div>
                <div className="text-gray-600 mb-1">Zona de atención</div>
                <div className="font-medium text-gray-800">{trabajador.zona}</div>
              </div>
            </div>
          </div>

          {/* Badge de Verificación */}
          {trabajador.verificado && (
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
              <div className="flex items-center gap-3 mb-2">
                <Verified className="w-6 h-6 text-blue-600 fill-current" />
                <h3 className="font-bold text-blue-900">Perfil Verificado</h3>
              </div>
              <p className="text-sm text-blue-800">
                Este trabajador ha completado el proceso de verificación de identidad.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
