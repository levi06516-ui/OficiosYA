import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, Star } from 'lucide-react';

export function CalificarTrabajador() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [calificacion, setCalificacion] = useState(0);
  const [resena, setResena] = useState('');
  const [hover, setHover] = useState(0);

  // Datos de ejemplo del trabajo
  const trabajo = {
    id: id,
    titulo: 'Reparación de tubería con fuga',
    trabajador: {
      nombre: 'Juan Pérez',
      foto: '👨‍🔧',
    },
    zona: 'Norte',
    precio: '$60',
    fechaInicio: '2026-04-05',
    fechaFin: '2026-04-07',
  };

  const aspectosCalificacion = [
    { id: 'puntualidad', label: 'Llegó puntual' },
    { id: 'profesionalismo', label: 'Muy profesional' },
    { id: 'calidad', label: 'Trabajo de calidad' },
    { id: 'limpieza', label: 'Dejó todo limpio' },
    { id: 'comunicacion', label: 'Buena comunicación' },
    { id: 'precio', label: 'Precio justo' },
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

    alert('Calificación enviada exitosamente. ¡Gracias por tu retroalimentación!');
    navigate('/cliente/solicitudes');
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
      <button
        onClick={() => navigate('/cliente/solicitudes')}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
      >
        <ArrowLeft className="w-5 h-5" />
        Volver a mis solicitudes
      </button>

      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Calificar Trabajador
        </h1>
        <p className="text-gray-600 mt-1">
          Tu opinión ayuda a otros clientes a elegir los mejores trabajadores
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Formulario de Calificación */}
        <div className="md:col-span-2 space-y-6">
          {/* Información del Trabajador */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center gap-4 mb-6">
              <div className="text-5xl">{trabajo.trabajador.foto}</div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  {trabajo.trabajador.nombre}
                </h2>
                <p className="text-gray-600 text-sm">{trabajo.zona}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <h3 className="font-semibold text-gray-800 mb-3">Trabajo Realizado</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Servicio:</span>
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
                ¿Cómo calificarías el trabajo realizado? *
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
                    {calificacion === 5 && '¡Excelente! Este trabajador hizo un trabajo excepcional.'}
                    {calificacion === 4 && 'Muy bien. El trabajador cumplió con tus expectativas.'}
                    {calificacion === 3 && 'Trabajo aceptable, cumplió lo básico.'}
                    {calificacion === 2 && 'Hubo algunas deficiencias en el trabajo.'}
                    {calificacion === 1 && 'El trabajo no fue satisfactorio. Considera compartir detalles en tu reseña.'}
                  </p>
                </div>
              )}
            </div>

            {/* Aspectos a Destacar */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="font-bold text-gray-800 mb-4">
                ¿Qué destacarías del trabajador? (Opcional)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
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
                placeholder="Describe cómo fue el trabajo realizado. ¿El trabajador fue puntual? ¿El trabajo quedó bien hecho? ¿Lo recomendarías?"
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
              <div className="flex items-center justify-between mt-2">
                <p className="text-xs text-gray-500">
                  Mínimo 20 caracteres. Sé honesto y detallado para ayudar a otros.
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
                onClick={() => navigate('/cliente/solicitudes')}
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
              <li>• Ayudas a otros clientes a elegir</li>
              <li>• Reconoces el buen trabajo</li>
              <li>• Mejoras la comunidad</li>
              <li>• Fomentas la calidad</li>
            </ul>
          </div>

          {/* Consejos */}
          <div className="bg-green-50 p-6 rounded-xl border border-green-200">
            <h3 className="font-bold text-green-900 mb-3">📝 Consejos</h3>
            <ul className="space-y-2 text-sm text-green-800">
              <li>• Sé honesto y constructivo</li>
              <li>• Menciona detalles específicos</li>
              <li>• Comenta sobre puntualidad y calidad</li>
              <li>• Evita comentarios ofensivos</li>
            </ul>
          </div>

          {/* Privacidad */}
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
            <h3 className="font-bold text-gray-800 mb-3">🔒 Privacidad</h3>
            <p className="text-sm text-gray-600">
              Tu calificación será visible públicamente y ayudará al trabajador a mejorar su perfil profesional.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
