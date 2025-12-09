import "./Administracion.css";

const Administracion = () => {
  const usuarios = [
    {
      usuario: "Admin Principal",
      rol: "Administrador",
      email: "admin@escuela.edu",
      estado: "Activo",
      ultimoAcceso: "Hoy, 09:30 AM",
    },
    {
      usuario: "Cajera Restaurante",
      rol: "Cajero",
      email: "cajera@escuela.edu",
      estado: "Activo",
      ultimoAcceso: "Hoy, 08:15 AM",
    },
    {
      usuario: "Coordinador Académico",
      rol: "Coordinador",
      email: "coordinador@escuela.edu",
      estado: "Activo",
      ultimoAcceso: "Ayer, 03:45 PM",
    },
  ];

  const getRolBadge = (rol) => {
    if (rol === "Administrador") return "badge-admin";
    return "badge-other";
  };

  return (
    <div className="administracion">
      <h1 className="page-title">Administración</h1>

      <div className="gestion-section">
        <div className="gestion-header">
          <div>
            <h2 className="section-title">Gestión de Usuarios</h2>
            <p className="section-description">
              Administrar usuarios del sistema y sus permisos de acceso.
            </p>
          </div>
          <div className="gestion-buttons">
            <button className="btn-primary">Crear Nuevo Usuario</button>
            <button className="btn-secondary">Gestionar Permisos</button>
          </div>
        </div>

        <div className="usuarios-table-container">
          <h3 className="table-title">Lista de Usuarios</h3>
          <table className="usuarios-table">
            <thead>
              <tr>
                <th>USUARIO</th>
                <th>ROL</th>
                <th>EMAIL</th>
                <th>ESTADO</th>
                <th>ÚLTIMO ACCESO</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((user, index) => (
                <tr key={index}>
                  <td>{user.usuario}</td>
                  <td>
                    <span className={`badge ${getRolBadge(user.rol)}`}>{user.rol}</span>
                  </td>
                  <td>{user.email}</td>
                  <td>
                    <span className="badge badge-activo">{user.estado}</span>
                  </td>
                  <td>{user.ultimoAcceso}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="logs-section">
        <h3 className="section-title">
          <span>📄</span> Registros del Sistema
        </h3>
        <p className="section-description">
          Acceder al historial completo de actividades y cambios en el sistema.
        </p>
        <div className="logs-buttons">
          <button className="btn-secondary">Ver Logs de Acceso</button>
          <button className="btn-secondary">Historial de Cambios</button>
          <button className="btn-secondary">Auditoría del Sistema</button>
        </div>
      </div>
    </div>
  );
};

export default Administracion;

