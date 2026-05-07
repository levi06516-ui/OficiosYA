import { Outlet, Link, useNavigate, useLocation } from 'react-router';
import { useAuth } from '../contexts/AuthContext';
import {
  Home,
  Briefcase,
  User,
  LogOut,
  Shield,
  Search,
  FileText,
  Settings,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';

export function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getNavLinks = () => {
    if (!user) return [];

    switch (user.rol) {
      case 'cliente':
        return [
          { to: '/cliente', icon: Home, label: 'Inicio' },
          { to: '/cliente/buscar', icon: Search, label: 'Buscar' },
          { to: '/cliente/solicitudes', icon: FileText, label: 'Mis Solicitudes' },
          { to: '/cliente/perfil', icon: User, label: 'Perfil' },
        ];
      case 'trabajador':
        return [
          { to: '/trabajador', icon: Home, label: 'Inicio' },
          { to: '/trabajador/solicitudes', icon: Search, label: 'Solicitudes' },
          { to: '/trabajador/trabajos', icon: Briefcase, label: 'Mis Trabajos' },
          { to: '/trabajador/perfil', icon: User, label: 'Perfil' },
        ];
      case 'admin':
        return [
          { to: '/admin', icon: Home, label: 'Dashboard' },
          { to: '/admin/reportes', icon: Shield, label: 'Reportes' },
          { to: '/admin/usuarios', icon: User, label: 'Usuarios' },
          { to: '/admin/categorias', icon: Settings, label: 'Categorías' },
        ];
      default:
        return [];
    }
  };

  const navLinks = getNavLinks();

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Briefcase className="w-8 h-8" />
            <div>
              <h1 className="text-xl font-bold">OficiosYA</h1>
              {user && (
                <p className="text-xs text-blue-100 capitalize">{user.rol}</p>
              )}
            </div>
          </div>

          {user && (
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 hover:bg-blue-700 rounded-lg"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          )}

          {user && (
            <div className="hidden md:flex items-center gap-4">
              <span className="text-sm">{user.nombre}</span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-blue-700 hover:bg-blue-800 rounded-lg transition"
              >
                <LogOut className="w-4 h-4" />
                Salir
              </button>
            </div>
          )}
        </div>

        {/* Mobile Navigation */}
        {user && menuOpen && (
          <div className="md:hidden border-t border-blue-700 bg-blue-700">
            <nav className="px-4 py-2 space-y-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                      isActive
                        ? 'bg-blue-800 text-white'
                        : 'text-blue-100 hover:bg-blue-600'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 text-blue-100 hover:bg-blue-600 rounded-lg transition"
              >
                <LogOut className="w-5 h-5" />
                <span>Salir</span>
              </button>
            </nav>
          </div>
        )}
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Desktop Sidebar */}
        {user && (
          <aside className="hidden md:block w-64 bg-white border-r border-gray-200 overflow-y-auto">
            <nav className="p-4 space-y-2">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                      isActive
                        ? 'bg-blue-50 text-blue-600 font-medium'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </nav>
          </aside>
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
