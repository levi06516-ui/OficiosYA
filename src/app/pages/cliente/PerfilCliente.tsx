import { useState } from 'react';
import { useNavigate } from 'react-router';
import { User, Mail, Phone, Save, Star } from 'lucide-react';

export function PerfilCliente() {
  const navigate = useNavigate();
  const [editando, setEditando] = useState(false);
  const [formData, setFormData] = useState({
    nombre: 'María García',
    email: 'maria.garcia@email.com',
    telefono: '+593 99 111 2222',
  });

  const estadisticas = {
    solicitudesActivas: 2,
    solicitudesCompletadas: 12,
    calificacionPromedio: 4.8,
    dineroGastado: 1250,
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Perfil actualizado exitosamente');
    setEditando(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Mi Perfil</h1>
        <p className="text-gray-600 mt-1">Gestiona tu información personal</p>
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-2xl font-bold text-gray-800">
            {estadisticas.solicitudesActivas}
          </div>
          <div className="text-xs text-gray-600">Solicitudes Activas</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-2xl font-bold text-gray-800">
            {estadisticas.solicitudesCompletadas}
          </div>
          <div className="text-xs text-gray-600">Completadas</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-2xl font-bold text-gray-800">
            {estadisticas.calificacionPromedio}
          </div>
          <div className="text-xs text-gray-600">Mi Calificación</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-2xl font-bold text-gray-800">
            ${estadisticas.dineroGastado}
          </div>
          <div className="text-xs text-gray-600">Gastado Total</div>
        </div>
      </div>

      {/* Información Personal */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <User className="w-6 h-6" />
            Información Personal
          </h2>
          {!editando && (
            <button
              onClick={() => setEditando(true)}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Editar
            </button>
          )}
        </div>

        {editando ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre Completo
              </label>
              <input
                type="text"
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Correo Electrónico
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Teléfono
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="tel"
                  value={formData.telefono}
                  onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => setEditando(false)}
                className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                <Save className="w-5 h-5" />
                Guardar Cambios
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
              <div className="text-gray-900">{formData.nombre}</div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <div className="text-gray-900">{formData.email}</div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
              <div className="text-gray-900">{formData.telefono}</div>
            </div>
          </div>
        )}
      </div>

      {/* Insignias */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Star className="w-6 h-6 text-yellow-500" />
          Insignias y Logros
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 p-4 rounded-lg text-center">
            <div className="text-4xl mb-2">🌟</div>
            <div className="font-medium text-gray-800">Cliente Nuevo</div>
            <div className="text-xs text-gray-600">Primera solicitud</div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg text-center">
            <div className="text-4xl mb-2">✅</div>
            <div className="font-medium text-gray-800">Verificado</div>
            <div className="text-xs text-gray-600">Identidad verificada</div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg text-center">
            <div className="text-4xl mb-2">⭐</div>
            <div className="font-medium text-gray-800">5 Estrellas</div>
            <div className="text-xs text-gray-600">Excelente calificación</div>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg text-center">
            <div className="text-4xl mb-2">🎯</div>
            <div className="font-medium text-gray-800">10+ Servicios</div>
            <div className="text-xs text-gray-600">Cliente frecuente</div>
          </div>
        </div>
      </div>
    </div>
  );
}
