import { useState } from "react";
import "./ConsultasSalon.css";

const ConsultasSalon = () => {
  const [selectedSalon, setSelectedSalon] = useState(null);

  const salones = [];

  const detallesSalon = {
    K2: {
      total: 15,
      asistieron: 14,
      ausentes: 1,
      porcentaje: 93,
      presentes: [
        { codigo: "EST-001", nombre: "María González" },
        { codigo: "EST-002", nombre: "Juan Pérez" },
        { codigo: "EST-004", nombre: "Carlos Martínez" },
      ],
      estudiantesAusentes: [{ codigo: "EST-003", nombre: "Ana Rodríguez" }],
    },
  };

  const handleVerDetalles = (salon) => {
    setSelectedSalon(salon);
  };

  const handleCerrarModal = () => {
    setSelectedSalon(null);
  };

  return (
    <div className="consultas-salon">
      <h1 className="page-title">Consultas por Salón</h1>

      <div className="salones-grid">
        {salones.length === 0 ? (
          <div style={{ 
            gridColumn: "1 / -1", 
            textAlign: "center", 
            padding: "60px 20px", 
            color: "#6b7280",
            background: "white",
            borderRadius: "12px",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)"
          }}>
            <p style={{ fontSize: "18px", margin: 0 }}>No hay datos de salones disponibles</p>
          </div>
        ) : (
          salones.map((salon, index) => (
            <div key={index} className="salon-card">
              <h3 className="salon-nombre">Salón {salon.nombre}</h3>
              <div className="salon-stats">
                <div className="stat-item">
                  <span className="stat-value">{salon.asistieron}</span>
                  <span className="stat-label">Asistieron</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">{salon.porcentaje}%</span>
                  <span className="stat-label">Asistencia</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">{salon.ausentes}</span>
                  <span className="stat-label">Ausentes</span>
                </div>
              </div>
              <button
                className="ver-detalles-btn"
                onClick={() => handleVerDetalles(salon.nombre)}
              >
                Ver Detalles
              </button>
            </div>
          ))
        )}
      </div>

      {selectedSalon && detallesSalon[selectedSalon] && (
        <div className="modal-overlay" onClick={handleCerrarModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Detalles del Salón {selectedSalon}</h2>
              <button className="close-btn" onClick={handleCerrarModal}>
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="modal-stats">
                <div className="modal-stat">
                  <span className="modal-stat-value">
                    {detallesSalon[selectedSalon].total}
                  </span>
                  <span className="modal-stat-label">Total Estudiantes</span>
                </div>
                <div className="modal-stat">
                  <span className="modal-stat-value">
                    {detallesSalon[selectedSalon].asistieron}
                  </span>
                  <span className="modal-stat-label">Asistieron Hoy</span>
                </div>
                <div className="modal-stat">
                  <span className="modal-stat-value">
                    {detallesSalon[selectedSalon].ausentes}
                  </span>
                  <span className="modal-stat-label">Ausentes</span>
                </div>
                <div className="modal-stat">
                  <span className="modal-stat-value">
                    {detallesSalon[selectedSalon].porcentaje}%
                  </span>
                  <span className="modal-stat-label">% Asistencia</span>
                </div>
              </div>

              <div className="modal-lists">
                <div className="modal-list">
                  <h4>Estudiantes Presentes</h4>
                  <ul>
                    {detallesSalon[selectedSalon].presentes.map((est, idx) => (
                      <li key={idx}>
                        <strong>CÓDIGO:</strong> {est.codigo} |{" "}
                        <strong>NOMBRE:</strong> {est.nombre}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="modal-list">
                  <h4>Estudiantes Ausentes</h4>
                  <ul>
                    {detallesSalon[selectedSalon].estudiantesAusentes.map((est, idx) => (
                      <li key={idx}>
                        <strong>CÓDIGO:</strong> {est.codigo} |{" "}
                        <strong>NOMBRE:</strong> {est.nombre}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConsultasSalon;

