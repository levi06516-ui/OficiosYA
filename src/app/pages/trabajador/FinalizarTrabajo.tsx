import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, Upload, CheckCircle, Camera } from 'lucide-react';

export function FinalizarTrabajo() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    notas: '',
    fotosAntes: [] as string[],
    fotosDespues: [] as string[],
  });

  // Datos de ejemplo del trabajo
  const trabajo = {
    id: id,
    titulo: 'Reparación de tubería con fuga',
    cliente: 'María García',
    zona: 'Norte',
    precio: '$60',
    fechaInicio: '2026-04-05',
    descripcion: 'Reparación de fuga en tubería del baño principal',
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.notas.trim()) {
      alert('Por favor agrega notas sobre el trabajo realizado');
      return;
    }

    alert('Trabajo finalizado exitosamente. El cliente será notificado.');
    // Redirigir a calificar al cliente
    navigate(`/trabajador/trabajo/${id}/calificar`);
  };

  const handleFileUpload = (type: 'antes' | 'despues') => {
    // Simulación de carga de archivo
    const fileName = `foto_${Date.now()}.jpg`;
    if (type === 'antes') {
      setFormData({
        ...formData,
        fotosAntes: [...formData.fotosAntes, fileName],
      });
    } else {
      setFormData({
        ...formData,
        fotosDespues: [...formData.fotosDespues, fileName],
      });
    }
  };

  const removePhoto = (type: 'antes' | 'despues', index: number) => {
    if (type === 'antes') {
      setFormData({
        ...formData,
        fotosAntes: formData.fotosAntes.filter((_, i) => i !== index),
      });
    } else {
      setFormData({
        ...formData,
        fotosDespues: formData.fotosDespues.filter((_, i) => i !== index),
      });
    }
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
          Finalizar Trabajo
        </h1>
        <p className="text-gray-600 mt-1">
          Completa la información para marcar este trabajo como finalizado
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Formulario principal */}
        <div className="md:col-span-2 space-y-6">
          {/* Información del Trabajo */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Información del Trabajo
            </h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Trabajo:</span>
                <span className="font-medium text-gray-800">{trabajo.titulo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Cliente:</span>
                <span className="font-medium text-gray-800">{trabajo.cliente}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Zona:</span>
                <span className="font-medium text-gray-800">{trabajo.zona}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Precio acordado:</span>
                <span className="font-medium text-green-600">{trabajo.precio}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Fecha de inicio:</span>
                <span className="font-medium text-gray-800">
                  {new Date(trabajo.fechaInicio).toLocaleDateString('es-ES')}
                </span>
              </div>
            </div>
          </div>

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Notas del Trabajo */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="font-bold text-gray-800 mb-4">
                Notas del Trabajo Realizado *
              </h3>
              <textarea
                value={formData.notas}
                onChange={(e) => setFormData({ ...formData, notas: e.target.value })}
                placeholder="Describe el trabajo realizado, materiales utilizados, problemas encontrados, recomendaciones, etc."
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              />
              <p className="text-xs text-gray-500 mt-2">
                Estas notas serán visibles para el cliente y te ayudarán a documentar tu trabajo.
              </p>
            </div>

            {/* Fotos Antes */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-800">
                  Fotos del Estado Inicial (Opcional)
                </h3>
                <button
                  type="button"
                  onClick={() => handleFileUpload('antes')}
                  className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition text-sm"
                >
                  <Camera className="w-4 h-4" />
                  Agregar Foto
                </button>
              </div>

              {formData.fotosAntes.length > 0 ? (
                <div className="grid grid-cols-3 gap-3">
                  {formData.fotosAntes.map((foto, index) => (
                    <div key={index} className="relative group">
                      <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200">
                        <Camera className="w-8 h-8 text-gray-400" />
                      </div>
                      <button
                        type="button"
                        onClick={() => removePhoto('antes', index)}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                      <p className="text-xs text-gray-500 mt-1 truncate">{foto}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-sm text-gray-600">No hay fotos del estado inicial</p>
                  <p className="text-xs text-gray-500 mt-1">Haz clic en "Agregar Foto" para subir</p>
                </div>
              )}
            </div>

            {/* Fotos Después */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-800">
                  Fotos del Trabajo Finalizado (Recomendado)
                </h3>
                <button
                  type="button"
                  onClick={() => handleFileUpload('despues')}
                  className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition text-sm"
                >
                  <Camera className="w-4 h-4" />
                  Agregar Foto
                </button>
              </div>

              {formData.fotosDespues.length > 0 ? (
                <div className="grid grid-cols-3 gap-3">
                  {formData.fotosDespues.map((foto, index) => (
                    <div key={index} className="relative group">
                      <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200">
                        <Camera className="w-8 h-8 text-gray-400" />
                      </div>
                      <button
                        type="button"
                        onClick={() => removePhoto('despues', index)}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                      <p className="text-xs text-gray-500 mt-1 truncate">{foto}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-sm text-gray-600">No hay fotos del trabajo finalizado</p>
                  <p className="text-xs text-gray-500 mt-1">Haz clic en "Agregar Foto" para subir</p>
                </div>
              )}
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
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
              >
                <CheckCircle className="w-5 h-5" />
                Finalizar Trabajo
              </button>
            </div>
          </form>
        </div>

        {/* Panel Lateral */}
        <div className="space-y-4">
          {/* Información */}
          <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
            <h3 className="font-bold text-blue-900 mb-3">ℹ️ Información</h3>
            <ul className="space-y-2 text-sm text-blue-800">
              <li>Al finalizar el trabajo, el cliente recibirá una notificación</li>
              <li>El cliente podrá revisar y calificar tu trabajo</li>
              <li>El pago se procesará una vez el cliente confirme</li>
            </ul>
          </div>

          {/* Consejos */}
          <div className="bg-green-50 p-6 rounded-xl border border-green-200">
            <h3 className="font-bold text-green-900 mb-3">💡 Consejos</h3>
            <ul className="space-y-2 text-sm text-green-800">
              <li>• Documenta bien el trabajo realizado</li>
              <li>• Las fotos ayudan a evitar disputas</li>
              <li>• Incluye recomendaciones de mantenimiento</li>
              <li>• Menciona la garantía si aplica</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
