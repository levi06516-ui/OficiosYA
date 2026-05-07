import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Registro } from './pages/Registro';

// Cliente
import { DashboardCliente } from './pages/cliente/DashboardCliente';
import { BuscarTrabajadores } from './pages/cliente/BuscarTrabajadores';
import { NuevaSolicitud } from './pages/cliente/NuevaSolicitud';
import { MisSolicitudes } from './pages/cliente/MisSolicitudes';
import { DetalleSolicitud } from './pages/cliente/DetalleSolicitud';
import { PerfilTrabajador } from './pages/cliente/PerfilTrabajador';
import { PerfilCliente } from './pages/cliente/PerfilCliente';
import { CalificarTrabajador } from './pages/cliente/CalificarTrabajador';
import { TrackingEnVivo as TrackingEnVivoCliente } from './pages/cliente/TrackingEnVivo';

// Trabajador
import { DashboardTrabajador } from './pages/trabajador/DashboardTrabajador';
import { SolicitudesDisponibles } from './pages/trabajador/SolicitudesDisponibles';
import { MisTrabajos } from './pages/trabajador/MisTrabajos';
import { PerfilTrabajadorEdit } from './pages/trabajador/PerfilTrabajadorEdit';
import { PostularSolicitud } from './pages/trabajador/PostularSolicitud';
import { FinalizarTrabajo } from './pages/trabajador/FinalizarTrabajo';
import { CalificarCliente } from './pages/trabajador/CalificarCliente';
import { TrackingEnVivo as TrackingEnVivoTrabajador } from './pages/trabajador/TrackingEnVivo';

// Admin
import { DashboardAdmin } from './pages/admin/DashboardAdmin';
import { Reportes } from './pages/admin/Reportes';
import { Usuarios } from './pages/admin/Usuarios';
import { Categorias } from './pages/admin/Categorias';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Login />,
  },
  {
    path: '/registro',
    element: <Registro />,
  },
  {
    path: '/cliente',
    element: <Layout />,
    children: [
      { index: true, element: <DashboardCliente /> },
      { path: 'buscar', element: <BuscarTrabajadores /> },
      { path: 'solicitud/nueva', element: <NuevaSolicitud /> },
      { path: 'solicitudes', element: <MisSolicitudes /> },
      { path: 'solicitud/:id', element: <DetalleSolicitud /> },
      { path: 'solicitud/:id/calificar', element: <CalificarTrabajador /> },
      { path: 'solicitud/:id/tracking', element: <TrackingEnVivoCliente /> },
      { path: 'trabajador/:id', element: <PerfilTrabajador /> },
      { path: 'perfil', element: <PerfilCliente /> },
    ],
  },
  {
    path: '/trabajador',
    element: <Layout />,
    children: [
      { index: true, element: <DashboardTrabajador /> },
      { path: 'solicitudes', element: <SolicitudesDisponibles /> },
      { path: 'trabajos', element: <MisTrabajos /> },
      { path: 'perfil', element: <PerfilTrabajadorEdit /> },
      { path: 'solicitud/:id', element: <DetalleSolicitud /> },
      { path: 'solicitud/:id/postular', element: <PostularSolicitud /> },
      { path: 'trabajo/:id', element: <DetalleSolicitud /> },
      { path: 'trabajo/:id/finalizar', element: <FinalizarTrabajo /> },
      { path: 'trabajo/:id/calificar', element: <CalificarCliente /> },
      { path: 'trabajo/:id/tracking', element: <TrackingEnVivoTrabajador /> },
    ],
  },
  {
    path: '/admin',
    element: <Layout />,
    children: [
      { index: true, element: <DashboardAdmin /> },
      { path: 'reportes', element: <Reportes /> },
      { path: 'usuarios', element: <Usuarios /> },
      { path: 'categorias', element: <Categorias /> },
    ],
  },
]);