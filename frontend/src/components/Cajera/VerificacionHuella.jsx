import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { verificarHuella } from "../../services/cajeraService";
import "./VerificacionHuella.css";

const VerificacionHuella = () => {
  const [codigo, setCodigo] = useState("");
  const [verificando, setVerificando] = useState(false);
  const [estudiante, setEstudiante] = useState(null);
  const [mostrarModal, setMostrarModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Iniciar verificación automática al cargar la página
    setVerificando(true);
    
    // Simular verificación automática después de 3 segundos
    const timer = setTimeout(() => {
      setVerificando(false);
      setEstudiante({
        nombre: "Juan Pérez García",
        grado: "9°",
        curso: "A",
        codigo: "EST-2024-001",
        estado: "Habilitado"
      });
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleVerificar = async () => {
    if (!codigo) return;
    
    setVerificando(true);
    try {
      const data = await verificarHuella(codigo);
      if (data.usuario) {
        setEstudiante(data.usuario);
        setVerificando(false);
      }
    } catch (error) {
      setVerificando(false);
      alert("Error al verificar: " + (error.message || "Usuario no encontrado"));
    }
  };

  const handleGuardar = () => {
    setMostrarModal(true);
  };

  const handleCerrarModal = () => {
    setMostrarModal(false);
    navigate("/cajera");
  };

  const fechaActual = new Date().toLocaleDateString('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  if (verificando) {
    return (
      <div className="verification-screen">
        <div className="fingerprint-icon-container">
          <div className="fingerprint-icon">👆</div>
        </div>
        <h1 className="verification-title">Verificación por Huella Digital</h1>
        <p className="verification-description">
          Sistema de identificación biométrica. Coloque el dedo en el lector de huella para continuar.
        </p>
        <div className="loading-container">
          <div className="loading-bar">
            <div className="loading-bar-fill"></div>
          </div>
          <div className="loading-dots">
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
          <p className="loading-text">Verificando identidad...</p>
        </div>
      </div>
    );
  }

  if (estudiante) {
    return (
      <>
        <div className="student-info-screen">
          <div className="date-header">
            <p className="current-date">
              {fechaActual.charAt(0).toUpperCase() + fechaActual.slice(1)}
            </p>
          </div>
          <div className="content-area">
            <div className="student-card-container">
              <div className="photo-section">
                <div className="photo-frame">
                  <div className="photo-placeholder">👤</div>
                </div>
                <p className="photo-caption">Foto del Estudiante</p>
              </div>
              <div className="info-section">
                <div className="info-field status-field">
                  <p className="field-label">Estado:</p>
                  <div className="status-badge enabled">
                    <span className="status-indicator"></span>
                    <span>Habilitado</span>
                  </div>
                </div>
                <div className="info-field">
                  <p className="field-label">Nombre:</p>
                  <p className="field-value">{estudiante.nombre}</p>
                </div>
                <div className="info-field">
                  <p className="field-label">Grado:</p>
                  <p className="field-value">{estudiante.grado}</p>
                </div>
                <div className="info-field">
                  <p className="field-label">Curso:</p>
                  <p className="field-value">{estudiante.curso}</p>
                </div>
                <div className="info-field">
                  <p className="field-label">Código:</p>
                  <p className="field-value">{estudiante.codigo}</p>
                </div>
                <button className="save-button" onClick={handleGuardar}>
                  Guardar
                </button>
              </div>
            </div>
          </div>
        </div>

        {mostrarModal && (
          <div className="modal-backdrop" onClick={handleCerrarModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-icon-circle">
                <div className="modal-icon">✓</div>
              </div>
              <h2 className="modal-title">Registro Guardado</h2>
              <p className="modal-text">
                La asistencia del estudiante ha sido registrada exitosamente en el sistema.
              </p>
              <p className="modal-text">
                El estudiante está habilitado para acceder al comedor.
              </p>
              <button className="modal-close-button" onClick={handleCerrarModal}>
                Cerrar
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="verification-screen">
      <div className="fingerprint-icon-container">
        <div className="fingerprint-icon">👆</div>
      </div>
      <h1 className="verification-title">Verificación por Huella Digital</h1>
      <p className="verification-description">
        Sistema de identificación biométrica. Coloque el dedo en el lector de huella para continuar.
      </p>
      <div style={{ marginTop: "40px", display: "flex", flexDirection: "column", gap: "20px", alignItems: "center" }}>
        <input
          type="text"
          value={codigo}
          placeholder="Ingrese código del estudiante"
          onChange={(e) => setCodigo(e.target.value)}
          style={{
            padding: "16px 20px",
            border: "2px solid #e0e0e0",
            borderRadius: "12px",
            fontSize: "16px",
            width: "300px",
            textAlign: "center"
          }}
          onKeyPress={(e) => e.key === "Enter" && handleVerificar()}
        />
        <button
          onClick={handleVerificar}
          style={{
            padding: "18px 40px",
            background: "linear-gradient(135deg, #1976d2 0%, #2196f3 100%)",
            color: "white",
            border: "none",
            borderRadius: "12px",
            fontSize: "18px",
            fontWeight: "700",
            cursor: "pointer"
          }}
        >
          Verificar
        </button>
      </div>
    </div>
  );
};

export default VerificacionHuella;
