import { useState } from 'react';
import { Search, Filter, User, Shield, Ban, CheckCircle, AlertTriangle, Eye } from 'lucide-react';

export function Usuarios() {
  const [filtros, setFiltros] = useState({
    busqueda: '',
    rol: 'todos',
    estado: 'todos',
    verificado: 'todos',
  });
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState<string | null>(null);

  const usuarios = [
    {
      id: '1',
      nombre: 'María García',
      email: 'maria.garcia@email.com',
      telefono: '+593 99 111 2222',
      rol: 'cliente',
      fechaRegistro: '2025-01-15',
      estado: 'activo',
      verificado: true,
      trabajosCompletados: 12,
      calificacion: 4.8,
      reportes: 0,
    },
    {
      id: '2',
      nombre: 'Juan Pérez',
      email: 'juan.perez@email.com',
      telefono: '+593 99 123 4567',
      rol: 'trabajador',
      fechaRegistro: '2024-01-15',
      estado: 'activo',
      verificado: true,
      trabajosCompletados: 127,
      calificacion: 4.8,
      categoria: 'Plomería',
      reportes: 0,
    },
    {
      id: '3',
      nombre: 'Carlos Rodríguez',
      email: 'carlos.r@email.com',
      telefono: '+593 99 333 4444',
      rol: 'trabajador',
      fechaRegistro: '2025-03-20',
      estado: 'suspendido',
      verificado: true,
      trabajosCompletados: 45,
      calificacion: 3.2,
      categoria: 'Electricidad',
      reportes: 3,
    },
    {
      id: '4',
      nombre: 'Ana Martínez',
      email: 'ana.martinez@email.com',
      telefono: '+593 99 555 6666',
      rol: 'trabajador',
      fechaRegistro: '2024-06-10',
      estado: 'activo',
      verificado: true,
      trabajosCompletados: 143,
      calificacion: 4.9,
      categoria: 'Carpintería',
      reportes: 0,
    },
    {
      id: '5',
      nombre: 'Pedro López',
      email: 'pedro.lopez@email.com',
      telefono: '+593 99 777 8888',
      rol: 'cliente',
      fechaRegistro: '2025-02-28',
      estado: 'activo',
      verificado: false,
      trabajosCompletados: 3,
      calificacion: 5.0,
      reportes: 0,
    },
  ];

  const estadoConfig = {
    activo: { label: 'Activo', color: 'green', icon: CheckCircle },
    suspendido: { label: 'Suspendido', color: 'red', icon: Ban },
    inactivo: { label: 'Inactivo', color: 'gray', icon: AlertTriangle },
  };

  const usuarioDetalle = usuarios.find((u) => u.id === usuarioSeleccionado);

  const handleAccion = (usuarioId: string, accion: string) => {
    alert(`Acción "${accion}" aplicada al usuario ${usuarioId}`);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Gestión de Usuarios
        </h1>
        <p className="text-gray-600 mt-1">
          Administra todos los usuarios de la plataforma
        </p>
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-2xl font-bold text-gray-800">{usuarios.length}</div>
          <div className="text-sm text-gray-600">Total Usuarios</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-2xl font-bold text-gray-800">
            {usuarios.filter((u) => u.rol === 'cliente').length}
          </div>
          <div className="text-sm text-gray-600">Clientes</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-2xl font-bold text-gray-800">
            {usuarios.filter((u) => u.rol === 'trabajador').length}
          </div>
          <div className="text-sm text-gray-600">Trabajadores</div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
          <div className="text-2xl font-bold text-gray-800">
            {usuarios.filter((u) => u.verificado).length}
          </div>
          <div className="text-sm text-gray-600">Verificados</div>
        </div>
      </div>

      {/* Búsqueda y Filtros */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={filtros.busqueda}
            onChange={(e) => setFiltros({ ...filtros, busqueda: e.target.value })}
            placeholder="Buscar por nombre o email..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Rol</label>
            <select
              value={filtros.rol}
              onChange={(e) => setFiltros({ ...filtros, rol: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="todos">Todos</option>
              <option value="cliente">Clientes</option>
              <option value="trabajador">Trabajadores</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Estado</label>
            <select
              value={filtros.estado}
              onChange={(e) => setFiltros({ ...filtros, estado: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="todos">Todos</option>
              <option value="activo">Activos</option>
              <option value="suspendido">Suspendidos</option>
              <option value="inactivo">Inactivos</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Verificación
            </label>
            <select
              value={filtros.verificado}
              onChange={(e) => setFiltros({ ...filtros, verificado: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="todos">Todos</option>
              <option value="verificado">Verificados</option>
              <option value="no_verificado">No verificados</option>
            </select>
          </div>

          <div className="flex items-end">
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
              <Filter className="w-4 h-4" />
              Aplicar Filtros
            </button>
          </div>
        </div>
      </div>

      {/* Lista de Usuarios */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          {usuarios.map((usuario) => {
            const estado = estadoConfig[usuario.estado as keyof typeof estadoConfig];
            const Icon = estado.icon;
            const colorClasses = {
              green: 'bg-green-100 text-green-800',
              red: 'bg-red-100 text-red-800',
              gray: 'bg-gray-100 text-gray-800',
            };

            return (
              <div
                key={usuario.id}
                onClick={() => setUsuarioSeleccionado(usuario.id)}
                className={`bg-white p-6 rounded-xl shadow-sm border-2 transition cursor-pointer ${
                  usuarioSeleccionado === usuario.id
                    ? 'border-blue-500'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-gray-800">{usuario.nombre}</h3>
                      {usuario.verificado && (
                        <Shield className="w-5 h-5 text-blue-600 fill-current" />
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{usuario.email}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${colorClasses[estado.color as keyof typeof colorClasses]}`}>
                    {estado.label}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-3">
                  <span className="capitalize">👤 {usuario.rol}</span>
                  {usuario.rol === 'trabajador' && usuario.categoria && (
                    <span>🛠️ {usuario.categoria}</span>
                  )}
                  <span>⭐ {usuario.calificacion}</span>
                  <span>📋 {usuario.trabajosCompletados} trabajos</span>
                </div>

                {usuario.reportes > 0 && (
                  <div className="flex items-center gap-2 text-red-600 text-sm font-medium">
                    <AlertTriangle className="w-4 h-4" />
                    {usuario.reportes} reporte(s)
                  </div>
                )}

                <div className="mt-3 text-xs text-gray-500">
                  Registrado el {new Date(usuario.fechaRegistro).toLocaleDateString('es-ES')}
                </div>
              </div>
            );
          })}
        </div>

        {/* Panel de Detalles */}
        <div className="lg:sticky lg:top-6 h-fit">
          {usuarioDetalle ? (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-6">
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  Detalles del Usuario
                </h2>
                <span className="text-sm text-gray-500">ID: #{usuarioDetalle.id}</span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nombre
                  </label>
                  <div className="text-gray-900 font-semibold">{usuarioDetalle.nombre}</div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <div className="text-gray-900 text-sm">{usuarioDetalle.email}</div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Teléfono
                    </label>
                    <div className="text-gray-900 text-sm">{usuarioDetalle.telefono}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Rol
                    </label>
                    <div className="text-gray-900 capitalize">{usuarioDetalle.rol}</div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Estado
                    </label>
                    <div className="text-gray-900 capitalize">{usuarioDetalle.estado}</div>
                  </div>
                </div>

                {usuarioDetalle.rol === 'trabajador' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Categoría
                    </label>
                    <div className="text-gray-900">{usuarioDetalle.categoria}</div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Calificación
                    </label>
                    <div className="text-gray-900">⭐ {usuarioDetalle.calificacion}</div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Trabajos
                    </label>
                    <div className="text-gray-900">{usuarioDetalle.trabajosCompletados}</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Verificado
                    </label>
                    <div className="text-gray-900">
                      {usuarioDetalle.verificado ? '✅ Sí' : '❌ No'}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Reportes
                    </label>
                    <div className={usuarioDetalle.reportes > 0 ? 'text-red-600 font-semibold' : 'text-gray-900'}>
                      {usuarioDetalle.reportes}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Fecha de Registro
                  </label>
                  <div className="text-gray-900">
                    {new Date(usuarioDetalle.fechaRegistro).toLocaleDateString('es-ES')}
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-6 border-t">
                <h3 className="font-semibold text-gray-800 mb-3">Acciones</h3>

                {!usuarioDetalle.verificado && (
                  <button
                    onClick={() => handleAccion(usuarioDetalle.id, 'Verificar')}
                    className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                  >
                    ✓ Verificar Usuario
                  </button>
                )}

                {usuarioDetalle.estado === 'activo' && (
                  <button
                    onClick={() => handleAccion(usuarioDetalle.id, 'Suspender')}
                    className="w-full px-4 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
                  >
                    Suspender Usuario
                  </button>
                )}

                {usuarioDetalle.estado === 'suspendido' && (
                  <button
                    onClick={() => handleAccion(usuarioDetalle.id, 'Reactivar')}
                    className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                  >
                    Reactivar Usuario
                  </button>
                )}

                <button
                  onClick={() => handleAccion(usuarioDetalle.id, 'Bloquear')}
                  className="w-full px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                >
                  🚫 Bloquear Permanentemente
                </button>

                <button
                  onClick={() => handleAccion(usuarioDetalle.id, 'Ver Historial')}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  <Eye className="w-4 h-4" />
                  Ver Historial Completo
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white p-12 rounded-xl shadow-sm border border-gray-200 text-center">
              <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-800 mb-2">
                Selecciona un usuario
              </h3>
              <p className="text-gray-600">
                Haz clic en un usuario para ver sus detalles
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
