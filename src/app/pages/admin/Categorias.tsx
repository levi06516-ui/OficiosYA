import { useState } from 'react';
import { Plus, Edit, Trash2, Briefcase, TrendingUp } from 'lucide-react';

export function Categorias() {
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [categoriaEditando, setCategoriaEditando] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    icono: '',
  });

  const categorias = [
    {
      id: '1',
      nombre: 'Plomería',
      descripcion: 'Instalación y reparación de sistemas de agua y desagüe',
      icono: '🔧',
      trabajadores: 45,
      trabajosActivos: 23,
      trabajosCompletados: 1234,
      estado: 'activo',
    },
    {
      id: '2',
      nombre: 'Electricidad',
      descripcion: 'Instalación y reparación de sistemas eléctricos',
      icono: '⚡',
      trabajadores: 38,
      trabajosActivos: 18,
      trabajosCompletados: 987,
      estado: 'activo',
    },
    {
      id: '3',
      nombre: 'Carpintería',
      descripcion: 'Fabricación y reparación de muebles y estructuras de madera',
      icono: '🪚',
      trabajadores: 29,
      trabajosActivos: 12,
      trabajosCompletados: 765,
      estado: 'activo',
    },
    {
      id: '4',
      nombre: 'Pintura',
      descripcion: 'Pintura de interiores y exteriores',
      icono: '🎨',
      trabajadores: 52,
      trabajosActivos: 31,
      trabajosCompletados: 1456,
      estado: 'activo',
    },
    {
      id: '5',
      nombre: 'Limpieza',
      descripcion: 'Servicios de limpieza residencial y comercial',
      icono: '🧹',
      trabajadores: 68,
      trabajosActivos: 45,
      trabajosCompletados: 2134,
      estado: 'activo',
    },
    {
      id: '6',
      nombre: 'Jardinería',
      descripcion: 'Mantenimiento y diseño de jardines',
      icono: '🌱',
      trabajadores: 34,
      trabajosActivos: 19,
      trabajosCompletados: 654,
      estado: 'activo',
    },
    {
      id: '7',
      nombre: 'Reparación de Electrodomésticos',
      descripcion: 'Reparación de neveras, lavadoras, estufas y más',
      icono: '🔌',
      trabajadores: 23,
      trabajosActivos: 8,
      trabajosCompletados: 432,
      estado: 'activo',
    },
    {
      id: '8',
      nombre: 'Albañilería',
      descripcion: 'Construcción y reparación de estructuras',
      icono: '🧱',
      trabajadores: 41,
      trabajosActivos: 27,
      trabajosCompletados: 876,
      estado: 'activo',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (categoriaEditando) {
      alert(`Categoría "${formData.nombre}" actualizada`);
    } else {
      alert(`Nueva categoría "${formData.nombre}" creada`);
    }
    setMostrarFormulario(false);
    setCategoriaEditando(null);
    setFormData({ nombre: '', descripcion: '', icono: '' });
  };

  const handleEditar = (categoria: typeof categorias[0]) => {
    setFormData({
      nombre: categoria.nombre,
      descripcion: categoria.descripcion,
      icono: categoria.icono,
    });
    setCategoriaEditando(categoria.id);
    setMostrarFormulario(true);
  };

  const handleEliminar = (id: string, nombre: string) => {
    if (confirm(`¿Estás seguro de eliminar la categoría "${nombre}"?`)) {
      alert(`Categoría "${nombre}" eliminada`);
    }
  };

  const totalTrabajadores = categorias.reduce((sum, c) => sum + c.trabajadores, 0);
  const totalTrabajosActivos = categorias.reduce((sum, c) => sum + c.trabajosActivos, 0);
  const totalTrabajosCompletados = categorias.reduce((sum, c) => sum + c.trabajosCompletados, 0);

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Gestión de Categorías
          </h1>
          <p className="text-gray-600 mt-1">
            Administra las categorías de servicios disponibles
          </p>
        </div>
        <button
          onClick={() => {
            setFormData({ nombre: '', descripcion: '', icono: '' });
            setCategoriaEditando(null);
            setMostrarFormulario(true);
          }}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <Plus className="w-5 h-5" />
          Nueva Categoría
        </button>
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Briefcase className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">{categorias.length}</div>
              <div className="text-xs text-gray-600">Categorías</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-green-100 p-2 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">{totalTrabajadores}</div>
              <div className="text-xs text-gray-600">Trabajadores</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-yellow-100 p-2 rounded-lg">
              <Briefcase className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">{totalTrabajosActivos}</div>
              <div className="text-xs text-gray-600">Trabajos Activos</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-purple-100 p-2 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-800">
                {(totalTrabajosCompletados / 1000).toFixed(1)}K
              </div>
              <div className="text-xs text-gray-600">Completados</div>
            </div>
          </div>
        </div>
      </div>

      {/* Formulario */}
      {mostrarFormulario && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            {categoriaEditando ? 'Editar Categoría' : 'Nueva Categoría'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre de la Categoría
                </label>
                <input
                  type="text"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ej: Plomería"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Icono (Emoji)
                </label>
                <input
                  type="text"
                  value={formData.icono}
                  onChange={(e) => setFormData({ ...formData, icono: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-2xl"
                  placeholder="🔧"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descripción
              </label>
              <textarea
                value={formData.descripcion}
                onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
                placeholder="Describe los servicios incluidos en esta categoría..."
                required
              />
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => {
                  setMostrarFormulario(false);
                  setCategoriaEditando(null);
                  setFormData({ nombre: '', descripcion: '', icono: '' });
                }}
                className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                {categoriaEditando ? 'Actualizar' : 'Crear'} Categoría
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Lista de Categorías */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categorias.map((categoria) => (
          <div
            key={categoria.id}
            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="text-4xl">{categoria.icono}</div>
                <div>
                  <h3 className="font-bold text-gray-800">{categoria.nombre}</h3>
                  <span className="text-xs text-gray-500 capitalize">{categoria.estado}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEditar(categoria)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleEliminar(categoria.id, categoria.nombre)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-4">{categoria.descripcion}</p>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-blue-50 p-2 rounded-lg">
                <div className="font-bold text-blue-600">{categoria.trabajadores}</div>
                <div className="text-xs text-gray-600">Trabajadores</div>
              </div>
              <div className="bg-yellow-50 p-2 rounded-lg">
                <div className="font-bold text-yellow-600">{categoria.trabajosActivos}</div>
                <div className="text-xs text-gray-600">Activos</div>
              </div>
              <div className="bg-green-50 p-2 rounded-lg">
                <div className="font-bold text-green-600">{categoria.trabajosCompletados}</div>
                <div className="text-xs text-gray-600">Completados</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
