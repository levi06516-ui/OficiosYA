import { useState } from 'react';
import { useNavigate } from 'react-router';
import { User, MapPin, Briefcase, Clock, Phone, Mail, Save, Map } from 'lucide-react';
import { LocationPicker } from '../../components/maps/LocationPicker';
import { Button } from '../../components/ui/button';
import { Slider } from '../../components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';

export function PerfilTrabajadorEdit() {
  const navigate = useNavigate();
  const [mostrarMapa, setMostrarMapa] = useState(false);
  const [formData, setFormData] = useState({
    nombre: 'Juan Pérez',
    email: 'juan.perez@email.com',
    telefono: '+593 99 123 4567',
    categoria: 'Plomería',
    zona: 'Norte',
    ubicacion: { lat: -2.1709, lng: -79.9224, address: 'Guayaquil, Ecuador' },
    radioServicio: 5, // en kilómetros
    descripcion:
      'Plomero profesional con más de 10 años de experiencia. Especializado en reparaciones de emergencia, instalaciones residenciales y comerciales.',
    servicios: [
      'Reparación de fugas',
      'Instalación de tuberías',
      'Destapado de cañerías',
      'Instalación de grifería',
      'Reparación de calentadores',
      'Instalación de bombas de agua',
    ],
    disponibilidad: 'Lunes a Sábado, 8:00 AM - 6:00 PM',
    precioHoraMin: '15',
    precioHoraMax: '25',
  });

  const categorias = [
    'Plomería',
    'Electricidad',
    'Carpintería',
    'Pintura',
    'Limpieza',
    'Jardinería',
    'Reparación de Electrodomésticos',
    'Albañilería',
    'Cerrajería',
  ];

  const zonas = ['Norte', 'Sur', 'Centro', 'Este', 'Oeste'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Perfil actualizado exitosamente');
    navigate('/trabajador');
  };

  const handleAddServicio = () => {
    const nuevoServicio = prompt('Ingresa el nuevo servicio:');
    if (nuevoServicio) {
      setFormData({
        ...formData,
        servicios: [...formData.servicios, nuevoServicio],
      });
    }
  };

  const handleRemoveServicio = (index: number) => {
    setFormData({
      ...formData,
      servicios: formData.servicios.filter((_, i) => i !== index),
    });
  };

  const handleLocationSelect = (location: { lat: number; lng: number; address?: string }) => {
    setFormData({
      ...formData,
      ubicacion: {
        lat: location.lat,
        lng: location.lng,
        address: location.address || '',
      },
    });
    setMostrarMapa(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Editar Mi Perfil
          </h1>
          <p className="text-gray-600 mt-1">
            Actualiza tu información para atraer más clientes
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Información Personal */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-4">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <User className="w-6 h-6" />
            Información Personal
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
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
        </div>

        {/* Información Profesional */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-4">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Briefcase className="w-6 h-6" />
            Información Profesional
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Categoría Principal
              </label>
              <select
                value={formData.categoria}
                onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                {categorias.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Zona de Atención
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={formData.zona}
                  onChange={(e) => setFormData({ ...formData, zona: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  {zonas.map((zona) => (
                    <option key={zona} value={zona}>
                      {zona}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Descripción Profesional
            </label>
            <textarea
              value={formData.descripcion}
              onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={4}
              placeholder="Describe tu experiencia y servicios..."
              required
            />
          </div>

          {/* Servicios */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="block text-sm font-medium text-gray-700">
                Servicios que Ofreces
              </label>
              <button
                type="button"
                onClick={handleAddServicio}
                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                + Agregar
              </button>
            </div>
            <div className="grid md:grid-cols-2 gap-2">
              {formData.servicios.map((servicio, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-gray-50 p-3 rounded-lg"
                >
                  <span className="text-gray-700">{servicio}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveServicio(index)}
                    className="text-red-600 hover:text-red-700 text-sm"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Ubicación y Radio de Servicio */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-4">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Map className="w-6 h-6" />
            Ubicación y Radio de Servicio
          </h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ubicación
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.ubicacion.address}
                  readOnly
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
                  placeholder="Selecciona tu ubicación en el mapa"
                />
              </div>
              <Button
                type="button"
                onClick={() => setMostrarMapa(!mostrarMapa)}
                variant="outline"
              >
                <Map className="w-4 h-4 mr-2" />
                {mostrarMapa ? 'Cerrar Mapa' : 'Seleccionar'}
              </Button>
            </div>
          </div>

          {mostrarMapa && (
            <div className="mt-4">
              <LocationPicker
                initialLocation={[formData.ubicacion.lat, formData.ubicacion.lng]}
                onLocationSelect={handleLocationSelect}
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Radio de Servicio: {formData.radioServicio} km
            </label>
            <div className="space-y-2">
              <Slider
                value={[formData.radioServicio]}
                onValueChange={(value) => setFormData({ ...formData, radioServicio: value[0] })}
                min={1}
                max={20}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>1 km</span>
                <span>10 km</span>
                <span>20 km</span>
              </div>
              <p className="text-xs text-gray-600">
                Los clientes dentro de este radio podrán ver tu perfil
              </p>
            </div>
          </div>
        </div>

        {/* Disponibilidad y Precios */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-4">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Clock className="w-6 h-6" />
            Disponibilidad y Precios
          </h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Horario de Disponibilidad
            </label>
            <input
              type="text"
              value={formData.disponibilidad}
              onChange={(e) => setFormData({ ...formData, disponibilidad: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Ej: Lunes a Sábado, 8:00 AM - 6:00 PM"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Precio por Hora (USD)
            </label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <input
                  type="number"
                  value={formData.precioHoraMin}
                  onChange={(e) => setFormData({ ...formData, precioHoraMin: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Mínimo"
                  required
                />
              </div>
              <div>
                <input
                  type="number"
                  value={formData.precioHoraMax}
                  onChange={(e) => setFormData({ ...formData, precioHoraMax: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Máximo"
                  required
                />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Rango de precio: ${formData.precioHoraMin} - ${formData.precioHoraMax}/hora
            </p>
          </div>
        </div>

        {/* Botones */}
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => navigate('/trabajador')}
            className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition font-medium"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
          >
            <Save className="w-5 h-5" />
            Guardar Cambios
          </button>
        </div>
      </form>
    </div>
  );
}