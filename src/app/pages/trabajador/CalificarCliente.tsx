import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, Star } from 'lucide-react';

export function CalificarCliente() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [calificacion, setCalificacion] = useState(0);
  const [resena, setResena] = useState('');
  const [hover, setHover] = useState(0);

  // Datos de ejemplo del trabajo
  const trabajo = {
    id: id,
    titulo: 'Reparación de tubería con fuga',
    cliente: {
      nombre: 'María García',
      foto: '👤',
    },
    zona: 'Norte',
    precio: '$60',
    fechaInicio: '2026-04-05',
    fechaFin: '2026-04-07',
  };

  const aspectosCalificacion = [
    { id: 'comunicacion', label: 'Comunicación clara y oportuna' },
    { id: 'pago', label: 'Pago puntual' },
    { id: 'ambiente', label: 'Buen ambiente de trabajo' },
    { id: 'descripcion', label: 'Descripción precisa del problema' },
    { id: 'respeto', label: 'Trato respetuoso' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (calificacion === 0) {
      alert('Por favor selecciona una calificación');
      return;
    }

    if (!resena.trim() || resena.trim().length < 20) {
      alert('Por favor escribe una reseña de al menos 20 caracteres');
      return;
    }

    alert('Calificación enviada exitosamente. Gracias por tu retroalimentación.');
    navigate('/trabajador/trabajos');
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
      <button
        onClick={() => navigate('/trabajador/trabajos')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
      >
        <ArrowLeft className="w-5 h-5" />
        Volver a mis trabajos
      </button>

      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Calificar Cliente
        </h1>
        <p className="text-gray-600 mt-1">
          Tu opinión ayuda a otros trabajadores a tomar mejores decisiones
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Formulario de Calificación */}
        <div className="md:col-span-2 space-y-6">
          {/* Información del Cliente */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center gap-4 mb-6">
              <div className="text-5xl">{trabajo.cliente.foto}</div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  {trabajo.cliente.nombre}
                </h2>
                <p className="text-gray-600 text-sm">{trabajo.zona}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <h3 className="font-semibold text-gray-800 mb-3">Trabajo Realizado</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Trabajo:</span>
                  <span className="font-medium text-gray-800">{trabajo.titulo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Precio:</span>
                  <span className="font-medium text-green-600">{trabajo.precio}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Período:</span>
                  <span className="font-medium text-gray-800">
                    {new Date(trabajo.fechaInicio).toLocaleDateString('es-ES')} -{' '}
                    {new Date(trabajo.fechaFin).toLocaleDateString('es-ES')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Calificación */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="font-bold text-gray-800 mb-4">
                ¿Cómo fue tu experiencia con este cliente? *
              </h3>

              <div className="flex items-center gap-2 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setCalificacion(star)}
                    onMouseEnter={() => setHover(star)}
                    onMouseLeave={() => setHover(0)}
                    className="focus:outline-none transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-12 h-12 ${
                        star <= (hover || calificacion)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-4 text-2xl font-bold text-gray-800">
                  {calificacion > 0 && (
                    <>
                      {calificacion}.0
                      <span className="text-sm text-gray-600 ml-2">
                        {calificacion === 5 && 'Excelente'}
                        {calificacion === 4 && 'Muy bueno'}
                        {calificacion === 3 && 'Bueno'}
                        {calificacion === 2 && 'Regular'}
                        {calificacion === 1 && 'Malo'}
                      </span>
                    </>
                  )}
                </span>
              </div>

              {calificacion > 0 && (
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-700">
                    {calificacion === 5 && '¡Excelente! Este cliente brindó una experiencia excepcional.'}
                    {calificacion === 4 && 'Muy bien. Este cliente fue profesional y respetuoso.'}
                    {calificacion === 3 && 'Experiencia aceptable con este cliente.'}
                    {calificacion === 2 && 'Hubo algunas dificultades con este cliente.'}
                    {calificacion === 1 && 'Experiencia difícil. Considera compartir detalles en tu reseña.'}
                  </p>
                </div>
              )}
            </div>

            {/* Aspectos a Destacar */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="font-bold text-gray-800 mb-4">
                Aspectos Destacados (Opcional)
              </h3>
              <div className="space-y-2">
                {aspectosCalificacion.map((aspecto) => (
                  <label
                    key={aspecto.id}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition"
                  >
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <span className="text-sm text-gray-700">{aspecto.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Reseña Escrita */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="font-bold text-gray-800 mb-4">
                Cuéntanos sobre tu experiencia *
              </h3>
              <textarea
                value={resena}
                onChange={(e) => setResena(e.target.value)}
                placeholder="Describe tu experiencia trabajando con este cliente. ¿Fue claro en sus requerimientos? ¿El pago fue puntual? ¿El ambiente de trabajo fue adecuado?"
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
              <div className="flex items-center justify-between mt-2">
                <p className="text-xs text-gray-500">
                  Mínimo 20 caracteres. Sé honesto y constructivo.
                </p>
                <p className="text-xs text-gray-500">
                  {resena.length} caracteres
                </p>
              </div>
            </div>

            {/* Botones de Acción */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => navigate('/trabajador/trabajos')}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition font-medium"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
              >
                Enviar Calificación
              </button>
            </div>
          </form>
        </div>

        {/* Panel Lateral */}
        <div className="space-y-4">
          {/* Importancia */}
          <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
            <h3 className="font-bold text-blue-900 mb-3">💡 ¿Por qué calificar?</h3>
            <ul className="space-y-2 text-sm text-blue-800">
              <li>• Ayudas a otros trabajadores</li>
              <li>• Promueves buenos clientes</li>
              <li>• Mejoras la comunidad</li>
              <li>• Construyes confianza</li>
            </ul>
          </div>

          {/* Consejos */}
          <div className="bg-green-50 p-6 rounded-xl border border-green-200">
            <h3 className="font-bold text-green-900 mb-3">📝 Consejos</h3>
            <ul className="space-y-2 text-sm text-green-800">
              <li>• Sé honesto pero respetuoso</li>
              <li>• Menciona aspectos específicos</li>
              <li>• Evita comentarios personales</li>
              <li>• Enfócate en la experiencia laboral</li>
            </ul>
          </div>

          {/* Privacidad */}
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
            <h3 className="font-bold text-gray-800 mb-3">🔒 Privacidad</h3>
            <p className="text-sm text-gray-600">
              Tu calificación será visible para otros trabajadores y ayudará al cliente a mejorar su perfil.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
