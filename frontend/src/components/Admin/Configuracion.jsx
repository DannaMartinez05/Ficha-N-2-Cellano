import { useState } from "react";
import "./Configuracion.css";

const Configuracion = () => {
  const [notificaciones, setNotificaciones] = useState({
    fallas: true,
    pagos: true,
    resumen: false,
  });

  const handleToggle = (key) => {
    setNotificaciones((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="configuracion">
      <h1 className="page-title">Configuración</h1>

      <div className="config-grid">
        <div className="config-card">
          <div className="config-icon">🔔</div>
          <h3 className="config-title">Notificaciones</h3>
          <p className="config-description">
            Configurar alertas y notificaciones del sistema.
          </p>
          <div className="config-options">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={notificaciones.fallas}
                onChange={() => handleToggle("fallas")}
              />
              <span>Notificar cuando un estudiante tenga más de 3 fallas</span>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={notificaciones.pagos}
                onChange={() => handleToggle("pagos")}
              />
              <span>Alertas de pagos pendientes</span>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={notificaciones.resumen}
                onChange={() => handleToggle("resumen")}
              />
              <span>Resumen diario por correo electrónico</span>
            </label>
          </div>
        </div>

        <div className="config-card">
          <div className="config-icon">🔒</div>
          <h3 className="config-title">Seguridad</h3>
          <p className="config-description">
            Configuración de seguridad y privacidad.
          </p>
          <div className="config-buttons">
            <button className="btn-primary">Cambiar Contraseña</button>
            <button className="btn-secondary">Configurar Autenticación</button>
            <button className="btn-secondary">Gestionar Sesiones</button>
          </div>
        </div>

        <div className="config-card">
          <div className="config-icon">💾</div>
          <h3 className="config-title">Respaldo y Restauración</h3>
          <p className="config-description">
            Crear respaldos y restaurar datos del sistema.
          </p>
          <div className="config-buttons">
            <button className="btn-success">Crear Respaldo</button>
            <button className="btn-secondary">Restaurar desde Respaldo</button>
            <button className="btn-secondary">Programar Respaldos</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Configuracion;

