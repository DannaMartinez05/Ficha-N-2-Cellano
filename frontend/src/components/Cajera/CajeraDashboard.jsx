import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import "./CajeraDashboard.css";

const CajeraDashboard = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleFingerprint = () => {
    navigate("/cajera/verificar");
  };

  const handleGuests = () => {
    // Navegar a registro de invitados
    console.log("Registro de invitados");
  };

  const handleDaily = () => {
    // Navegar a pagos diarios
    console.log("Pagos diarios");
  };

  return (
    <div className="main-menu-screen">
      <header className="main-header">
        <div className="header-left">
          <div className="header-logo">🍽️</div>
          <div className="header-text">
            <h1>Sistema de Cajera</h1>
            <p>Restaurante Estudiantil</p>
          </div>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          Cerrar Sesión
        </button>
      </header>
      <main className="main-content">
        <div className="welcome-section">
          <h2>Bienvenido/a</h2>
          <p>Seleccione el tipo de servicio a registrar</p>
        </div>
        <div className="buttons-grid">
          <button
            className="action-card fingerprint-card"
            onClick={handleFingerprint}
          >
            <div className="card-icon">👆</div>
            <h3 className="card-title">Verificación por Huella</h3>
            <p className="card-description">
              Identificación de estudiantes con pago mensual
            </p>
          </button>
          <button className="action-card guest-card" onClick={handleGuests}>
            <div className="card-icon">👥</div>
            <h3 className="card-title">Invitados</h3>
            <p className="card-description">
              Registro de visitantes externos al colegio
            </p>
          </button>
          <button className="action-card daily-card" onClick={handleDaily}>
            <div className="card-icon">💳</div>
            <h3 className="card-title">Pagos Diarios</h3>
            <p className="card-description">
              Estudiantes con recibo de pago del día
            </p>
          </button>
        </div>
      </main>
    </div>
  );
};

export default CajeraDashboard;
