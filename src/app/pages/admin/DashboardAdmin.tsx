import { useNavigate } from 'react-router';
import {
  Users,
  Briefcase,
  AlertTriangle,
  TrendingUp,
  CheckCircle,
  Clock,
  DollarSign,
  Shield,
} from 'lucide-react';

export function DashboardAdmin() {
  const navigate = useNavigate();

  const estadisticas = {
    usuarios: {
      total: 1247,
      clientes: 856,
      trabajadores: 391,
      nuevosEsteMes: 127,
    },
    trabajos: {
      total: 4532,
      enCurso: 89,
      completados: 4312,
      cancelados: 131,
    },
    reportes: {
      pendientes: 12,
      revisados: 145,
      activos: 8,
    },
    ingresos: {
      esteMes: 45200,
      mesAnterior: 42100,
      crecimiento: 7.4,
    },
  };

  const actividadReciente = [
    {
      id: '1',
      tipo: 'reporte',
      titulo: 'Nuevo reporte contra trabajador',
      descripcion: 'Cliente reportó trabajo incompleto',
      tiempo: 'Hace 15 minutos',
      icono: AlertTriangle,
      color: 'red',
    },
    {
      id: '2',
      tipo: 'usuario',
      titulo: 'Nuevo trabajador registrado',
      descripcion: 'Carlos Martínez - Electricista',
      tiempo: 'Hace 1 hora',
      icono: Users,
      color: 'blue',
    },
    {
      id: '3',
      tipo: 'trabajo',
      titulo: 'Trabajo completado',
      descripcion: 'Reparación de plomería en Zona Norte',
      tiempo: 'Hace 2 horas',
      icono: CheckCircle,
      color: 'green',
    },
    {
      id: '4',
      tipo: 'reporte',
      titulo: 'Reporte resuelto',
      descripcion: 'Problema de comunicación resuelto',
      tiempo: 'Hace 3 horas',
      icono: Shield,
      color: 'purple',
    },
  ];

  const trabajadoresDestacados = [
    { nombre: 'Juan Pérez', categoria: 'Plomería', calificacion: 4.9, trabajos: 127 },
    { nombre: 'María González', categoria: 'Electricidad', calificacion: 5.0, trabajos: 89 },
    { nombre: 'Ana Martínez', categoria: 'Carpintería', calificacion: 4.8, trabajos: 143 },
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Panel de Administración
        </h1>
        <p className="text-gray-600 mt-1">
          Gestiona la plataforma OficiosYA
        </p>
      </div>

      {/* Estadísticas Principales */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-green-600 text-sm font-medium">
              +{estadisticas.usuarios.nuevosEsteMes}
            </span>
          </div>
          <div className="text-3xl font-bold text-gray-800 mb-1">
            {estadisticas.usuarios.total}
          </div>
          <div className="text-sm text-gray-600">Usuarios Totales</div>
          <div className="mt-3 text-xs text-gray-500">
            {estadisticas.usuarios.clientes} clientes • {estadisticas.usuarios.trabajadores}{' '}
            trabajadores
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <Briefcase className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-blue-600 text-sm font-medium">
              {estadisticas.trabajos.enCurso} activos
            </span>
          </div>
          <div className="text-3xl font-bold text-gray-800 mb-1">
            {estadisticas.trabajos.total}
          </div>
          <div className="text-sm text-gray-600">Trabajos Totales</div>
          <div className="mt-3 text-xs text-gray-500">
            {estadisticas.trabajos.completados} completados • {estadisticas.trabajos.cancelados}{' '}
            cancelados
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-red-100 p-3 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <span className="text-red-600 text-sm font-medium">
              {estadisticas.reportes.activos} urgentes
            </span>
          </div>
          <div className="text-3xl font-bold text-gray-800 mb-1">
            {estadisticas.reportes.pendientes}
          </div>
          <div className="text-sm text-gray-600">Reportes Pendientes</div>
          <div className="mt-3">
            <button
              onClick={() => navigate('/admin/reportes')}
              className="text-xs text-blue-600 hover:text-blue-700 font-medium"
            >
              Revisar ahora →
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <span className="text-green-600 text-sm font-medium">
              +{estadisticas.ingresos.crecimiento}%
            </span>
          </div>
          <div className="text-3xl font-bold text-gray-800 mb-1">
            ${(estadisticas.ingresos.esteMes / 1000).toFixed(1)}K
          </div>
          <div className="text-sm text-gray-600">Ingresos Este Mes</div>
          <div className="mt-3 text-xs text-gray-500">
            vs ${(estadisticas.ingresos.mesAnterior / 1000).toFixed(1)}K mes anterior
          </div>
        </div>
      </div>

      {/* Acciones Rápidas */}
      <div className="grid md:grid-cols-3 gap-4">
        <button
          onClick={() => navigate('/admin/reportes')}
          className="bg-red-50 border-2 border-red-200 p-6 rounded-xl hover:border-red-300 transition text-left"
        >
          <AlertTriangle className="w-8 h-8 text-red-600 mb-3" />
          <div className="font-bold text-gray-800 mb-1">Revisar Reportes</div>
          <div className="text-sm text-gray-600">
            {estadisticas.reportes.pendientes} reportes pendientes
          </div>
        </button>

        <button
          onClick={() => navigate('/admin/usuarios')}
          className="bg-blue-50 border-2 border-blue-200 p-6 rounded-xl hover:border-blue-300 transition text-left"
        >
          <Users className="w-8 h-8 text-blue-600 mb-3" />
          <div className="font-bold text-gray-800 mb-1">Gestionar Usuarios</div>
          <div className="text-sm text-gray-600">Ver y administrar usuarios</div>
        </button>

        <button
          onClick={() => navigate('/admin/categorias')}
          className="bg-green-50 border-2 border-green-200 p-6 rounded-xl hover:border-green-300 transition text-left"
        >
          <Briefcase className="w-8 h-8 text-green-600 mb-3" />
          <div className="font-bold text-gray-800 mb-1">Gestionar Categorías</div>
          <div className="text-sm text-gray-600">Configurar servicios</div>
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Actividad Reciente */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Actividad Reciente</h2>
          <div className="space-y-4">
            {actividadReciente.map((actividad) => {
              const Icon = actividad.icono;
              const colorClasses = {
                red: 'bg-red-100 text-red-600',
                blue: 'bg-blue-100 text-blue-600',
                green: 'bg-green-100 text-green-600',
                purple: 'bg-purple-100 text-purple-600',
              };

              return (
                <div key={actividad.id} className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${colorClasses[actividad.color as keyof typeof colorClasses]}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-800">{actividad.titulo}</div>
                    <div className="text-sm text-gray-600">{actividad.descripcion}</div>
                    <div className="text-xs text-gray-500 mt-1">{actividad.tiempo}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Trabajadores Destacados */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Trabajadores Destacados</h2>
          <div className="space-y-4">
            {trabajadoresDestacados.map((trabajador, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">
                    {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                  </div>
                  <div>
                    <div className="font-medium text-gray-800">{trabajador.nombre}</div>
                    <div className="text-sm text-gray-600">{trabajador.categoria}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-yellow-600 font-medium">
                    ⭐ {trabajador.calificacion}
                  </div>
                  <div className="text-xs text-gray-500">{trabajador.trabajos} trabajos</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
