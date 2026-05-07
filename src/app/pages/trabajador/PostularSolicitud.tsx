import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, MapPin, Calendar, DollarSign, Clock, AlertCircle } from 'lucide-react';

export function PostularSolicitud() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [propuesta, setPropuesta] = useState({
    precio: '',
    mensaje: '',
    disponibilidad: '',
  });

  // Datos de ejemplo de la solicitud
  const solicitud = {
    id: id,
    categoria: 'Plomería',
    titulo: 'Reparación urgente de calentador',
    descripcion: 'El calentador de agua dejó de funcionar. Necesito reparación urgente.',
    zona: 'Norte',
    presupuesto: '$80-120',
    fecha: '2026-04-07',
    esUrgente: true,
    cliente: 'María García',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!propuesta.precio || !propuesta.mensaje || !propuesta.disponibilidad) {
      alert('Por favor completa todos los campos');
      return;
    }

    alert('Propuesta enviada exitosamente. El cliente será notificado.');
    navigate('/trabajador/solicitudes');
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
      <button
        onClick={() => navigate('/trabajador/solicitudes')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
      >
        <ArrowLeft className="w-5 h-5" />
        Volver a solicitudes
      </button>

      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Postular a Solicitud
        </h1>
        <p className="text-gray-600 mt-1">
          Envía tu propuesta para este trabajo
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Detalles de la Solicitud */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                {solicitud.categoria}
              </span>
              {solicitud.esUrgente && (
                <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  Urgente
                </span>
              )}
            </div>

            <h2 className="text-xl font-bold text-gray-800 mb-4">
              {solicitud.titulo}
            </h2>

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
                <span>Presupuesto del cliente: {solicitud.presupuesto}</span>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Descripción</h3>
              <p className="text-gray-600 leading-relaxed">{solicitud.descripcion}</p>
            </div>
          </div>

          {/* Formulario de Propuesta */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              Tu Propuesta
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="precio" className="block text-sm font-medium text-gray-700 mb-2">
                  Tu Precio *
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    id="precio"
                    value={propuesta.precio}
                    onChange={(e) => setPropuesta({ ...propuesta, precio: e.target.value })}
                    placeholder="Ej: 100"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Ingresa un precio competitivo basado en el presupuesto del cliente
                </p>
              </div>

              <div>
                <label htmlFor="disponibilidad" className="block text-sm font-medium text-gray-700 mb-2">
                  Tu Disponibilidad *
                </label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    id="disponibilidad"
                    value={propuesta.disponibilidad}
                    onChange={(e) => setPropuesta({ ...propuesta, disponibilidad: e.target.value })}
                    placeholder="Ej: Mañana 9:00 AM"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="mensaje" className="block text-sm font-medium text-gray-700 mb-2">
                  Mensaje al Cliente *
                </label>
                <textarea
                  id="mensaje"
                  value={propuesta.mensaje}
                  onChange={(e) => setPropuesta({ ...propuesta, mensaje: e.target.value })}
                  placeholder="Describe tu experiencia, qué incluye tu servicio, garantías, etc."
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Mínimo 50 caracteres. Sé específico sobre tu experiencia y lo que incluye tu servicio.
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => navigate('/trabajador/solicitudes')}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition font-medium"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
                >
                  Enviar Propuesta
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Panel Lateral */}
        <div className="space-y-4">
          {/* Consejos */}
          <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
            <h3 className="font-bold text-blue-900 mb-3">💡 Consejos</h3>
            <ul className="space-y-2 text-sm text-blue-800">
              <li>• Sé específico sobre tu experiencia</li>
              <li>• Menciona qué incluye tu servicio</li>
              <li>• Ofrece garantías si es posible</li>
              <li>• Sé competitivo con tu precio</li>
              <li>• Responde rápido a solicitudes urgentes</li>
            </ul>
          </div>

          {/* Información */}
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
            <h3 className="font-bold text-gray-800 mb-3">ℹ️ Información</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>El cliente recibirá una notificación de tu propuesta</li>
              <li>Podrás ver el estado en "Mis Trabajos"</li>
              <li>El cliente puede contactarte para más detalles</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
