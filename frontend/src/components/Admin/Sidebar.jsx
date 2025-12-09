import { Link, useLocation } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: "/admin", icon: "📊", label: "Dashboard" },
    { path: "/admin/asistencias", icon: "✓", label: "Asistencias del Día" },
    { path: "/admin/consultas", icon: "🏢", label: "Consultas por Salón" },
    { path: "/admin/estadisticas", icon: "📈", label: "Registros y Estadísticas" },
    { path: "/admin/pagos", icon: "💳", label: "Pagos Mensuales" },
    { path: "/admin/carga-cvg", icon: "📁", label: "Carga Archivo CVG" },
    { path: "/admin/exportar", icon: "💾", label: "Exportar Datos" },
    { path: "/admin/administracion", icon: "⚙️", label: "Administración" },
    { path: "/admin/configuracion", icon: "🔧", label: "Configuración" },
  ];

  const isActive = (path) => {
    if (path === "/admin") {
      return location.pathname === "/admin";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-title">Sistema Escolar</h1>
        <p className="sidebar-subtitle">Control Administrativo</p>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-item ${isActive(item.path) ? "active" : ""}`}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;

