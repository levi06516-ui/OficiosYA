import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, MapPin, Calendar, DollarSign, MessageSquare, Star, CheckCircle, XCircle } from 'lucide-react';

export function DetalleSolicitud() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [mostrarCalificar, setMostrarCalificar] = useState(false);
  const [calificacion, setCalificacion] = useState(0);
  const [resena, setResena] = useState('');

  // Datos de ejemplo
  const solicitud = {
    id: id,
    categoria: 'Plomería',
    titulo: 'Reparación de tubería con fuga',
    descripcion:
      'Tengo una fuga en la tubería del baño que necesita reparación urgente. La fuga está en la conexión del lavabo y gotea constantemente. Me gustaría que se realice lo antes posible.',
    zona: 'Norte',
    estado: 'solicitado',
    fecha: '2026-04-07',
    presupuesto: '$50 - $80',
    esUrgente: true,
    fechaPublicacion: '2026-04-06',
  };

  const propuestas = [
    {
      id: '1',
      trabajador: {
        id: '1',
        nombre: 'Juan Pérez',
        foto: '👨‍🔧',
        calificacion: 4.8,
        trabajosCompletados: 127,
        verificado: true,
      },
      mensaje:
        'Hola, tengo 10 años de experiencia en plomería. Puedo atender tu solicitud mañana mismo. Incluyo materiales y garantía de 6 meses.',
      precio: '$60',
      disponibilidad: 'Mañana 9:00 AM',
      fecha: '2026-04-06 10:30',
    },
    {
      id: '2',
      trabajador: {
        id: '2',
        nombre: 'Carlos Rodríguez',
        foto: '👨‍🔧',
        calificacion: 4.6,
        trabajosCompletados: 89,
        verificado: true,
      },
      mensaje:
        'Puedo ayudarte con la reparación. Tengo disponibilidad para hoy en la tarde. El precio incluye revisión completa de las tuberías.',
      precio: '$55',
      disponibilidad: 'Hoy 3:00 PM',
      fecha: '2026-04-06 11:15',
    },
    {
      id: '3',
      trabajador: {
        id: '3',
        nombre: 'Luis Gómez',
        foto: '👨‍🔧',
        calificacion: 5.0,
        trabajosCompletados: 203,
        verificado: true,
      },
      mensaje:
        'Especialista en reparaciones de emergencia. Puedo ir ahora mismo si lo necesitas. Trabajo garantizado y materiales de primera calidad.',
      precio: '$70',
      disponibilidad: 'Inmediato',
      fecha: '2026-04-06 12:00',
    },
  ];

  const handleAceptarPropuesta = (propuestaId: string) => {
    alert(`Propuesta ${propuestaId} aceptada. El trabajador será notificado.`);
    navigate('/cliente/solicitudes');
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6">
      <button
        onClick={() => navigate('/cliente/solicitudes')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
      >
        <ArrowLeft className="w-5 h-5" />
        Volver a solicitudes
      </button>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Detalles de la Solicitud */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                {solicitud.categoria}
              </span>
              <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-medium">
                Solicitado
              </span>
              {solicitud.esUrgente && (
                <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-medium">
                  Urgente
                </span>
              )}
            </div>

            <h1 className="text-2xl font-bold text-gray-800 mb-4">
              {solicitud.titulo}
            </h1>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-gray-600">
                <MapPin className="w-5 h-5" />
                <span>{solicitud.zona}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Calendar className="w-5 h-5" />
                <span>Fecha preferida: {new Date(solicitud.fecha).toLocaleDateString('es-ES')}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <DollarSign className="w-5 h-5" />
                <span>Presupuesto: {solicitud.presupuesto}</span>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Descripción</h3>
              <p className="text-gray-600 leading-relaxed">{solicitud.descripcion}</p>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                Publicado el {new Date(solicitud.fechaPublicacion).toLocaleDateString('es-ES')}
              </p>
            </div>
          </div>

          {/* Propuestas Recibidas */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Propuestas Recibidas ({propuestas.length})
            </h2>

            <div className="space-y-4">
              {propuestas.map((propuesta) => (
                <div
                  key={propuesta.id}
                  className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{propuesta.trabajador.foto}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h3 className="font-bold text-gray-800">
                            {propuesta.trabajador.nombre}
                          </h3>
                          <div className="flex items-center gap-2 text-sm">
                            <div className="flex items-center gap-1 text-yellow-600">
                              <Star className="w-4 h-4 fill-current" />
                              <span>{propuesta.trabajador.calificacion}</span>
                            </div>
                            <span className="text-gray-400">•</span>
                            <span className="text-gray-600">
                              {propuesta.trabajador.trabajosCompletados} trabajos
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-blue-600 text-xl">
                            {propuesta.precio}
                          </div>
                          <div className="text-xs text-gray-600">
                            {propuesta.disponibilidad}
                          </div>
                        </div>
                      </div>

                      <p className="text-gray-600 text-sm mb-3">{propuesta.mensaje}</p>

                      <div className="flex gap-2">
                        <button
                          onClick={() => handleAceptarPropuesta(propuesta.id)}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                        >
                          <CheckCircle className="w-4 h-4" />
                          Aceptar Propuesta
                        </button>
                        <button
                          onClick={() => navigate(`/cliente/trabajador/${propuesta.trabajador.id}`)}
                          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                        >
                          Ver Perfil
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Panel Lateral */}
        <div className="space-y-4">
          {/* Acciones */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-3">
            <h3 className="font-bold text-gray-800 mb-4">Acciones</h3>

            <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              <MessageSquare className="w-5 h-5" />
              Enviar Mensaje
            </button>

            <button className="w-full px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
              Editar Solicitud
            </button>

            <button className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition">
              <XCircle className="w-5 h-5" />
              Cancelar Solicitud
            </button>
          </div>

          {/* Consejos */}
          <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
            <h3 className="font-bold text-blue-900 mb-3">💡 Consejos</h3>
            <ul className="space-y-2 text-sm text-blue-800">
              <li>• Revisa el perfil y calificaciones del trabajador</li>
              <li>• Compara varias propuestas antes de decidir</li>
              <li>• Comunícate para aclarar dudas</li>
              <li>• Verifica que el trabajador esté verificado</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
