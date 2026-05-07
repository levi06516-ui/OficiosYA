import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth, UserRole } from '../contexts/AuthContext';
import { Briefcase, Mail, Lock, UserCircle } from 'lucide-react';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('cliente');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, password, selectedRole);

    // Navegar según el rol
    switch (selectedRole) {
      case 'cliente':
        navigate('/cliente');
        break;
      case 'trabajador':
        navigate('/trabajador');
        break;
      case 'admin':
        navigate('/admin');
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-blue-600 p-4 rounded-full mb-4">
            <Briefcase className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">OficiosYA.com </h1>
          <p className="text-gray-600 text-center mt-2">
            Conectando talento local con servicios
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Selección de Rol */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Ingresar como:
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setSelectedRole('cliente')}
                className={`p-4 rounded-lg border-2 transition flex flex-col items-center gap-2 ${
                  selectedRole === 'cliente'
                    ? 'border-blue-600 bg-blue-50 text-blue-600'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                <UserCircle className="w-6 h-6" />
                <span className="text-xs font-medium">Cliente</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedRole('trabajador')}
                className={`p-4 rounded-lg border-2 transition flex flex-col items-center gap-2 ${
                  selectedRole === 'trabajador'
                    ? 'border-blue-600 bg-blue-50 text-blue-600'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                <Briefcase className="w-6 h-6" />
                <span className="text-xs font-medium">Trabajador</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedRole('admin')}
                className={`p-4 rounded-lg border-2 transition flex flex-col items-center gap-2 ${
                  selectedRole === 'admin'
                    ? 'border-blue-600 bg-blue-50 text-blue-600'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                <Lock className="w-6 h-6" />
                <span className="text-xs font-medium">Admin</span>
              </button>
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Correo Electrónico
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="tu@email.com"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Contraseña
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-medium"
          >
            Iniciar Sesión
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => navigate('/registro')}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            ¿No tienes cuenta? Regístrate
          </button>
        </div>
      </div>
    </div>
  );
}
