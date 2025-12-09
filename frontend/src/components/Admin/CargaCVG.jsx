import { useState, useRef } from "react";
import ConfirmModal from "./ConfirmModal";
import SuccessNotification from "./SuccessNotification";
import "./CargaCVG.css";

const CargaCVG = () => {
  const [historial] = useState([]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const fileInputRef = useRef(null);

  const handleUploadCVG = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      console.log("Archivo seleccionado:", file.name);
      // Aquí puedes agregar la lógica para subir el archivo
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };

  const handleResetearEstudiantes = () => {
    setShowConfirmModal(true);
  };

  const handleConfirmReset = () => {
    setShowConfirmModal(false);
    // Aquí puedes agregar la lógica para resetear estudiantes
    console.log("Resetear estudiantes");
    setShowSuccess(true);
  };

  return (
    <div className="carga-cvg">
      <h1 className="page-title">Carga de Archivo CVG</h1>

      <div className="cvg-cards">
        <div className="cvg-upload-card">
          <div className="cvg-icon">📁</div>
          <h3 className="cvg-title">Cargar Archivo CVG</h3>
          <p className="cvg-description">
            El archivo CVG activa estudiantes por 30 días automáticamente. Los estudiantes
            incluidos en el archivo serán marcados como activos y tendrán acceso completo al
            sistema durante este período.
          </p>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".csv,.xlsx,.xls"
            style={{ display: "none" }}
          />
          <button className="cvg-upload-btn" onClick={handleUploadCVG}>
            <span>📤</span> Subir Archivo CVG
          </button>
        </div>

        <div className="cvg-warning-card">
          <div className="warning-icon">⚠️</div>
          <h3 className="warning-title">Zona de Administración Crítica</h3>
          <p className="warning-description">
            Esta acción pondrá a todos los estudiantes en estado inactivo. Use esta función solo
            al inicio de un nuevo período académico o cuando necesite resetear el sistema
            completo.
          </p>
          <button className="warning-btn" onClick={handleResetearEstudiantes}>
            Reiniciar Estudiantes (Todos Inactivos)
          </button>
        </div>
      </div>

      <div className="historial-section">
        <h2 className="section-title">Historial de Cargas CVG</h2>
        <div className="table-container">
          <table className="historial-table">
            <thead>
              <tr>
                <th>FECHA DE CARGA</th>
                <th>ESTUDIANTES ACTIVADOS</th>
                <th>USUARIO</th>
                <th>VIGENCIA</th>
                <th>ESTADO</th>
              </tr>
            </thead>
            <tbody>
              {historial.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center", padding: "40px", color: "#6b7280" }}>
                    No hay historial de cargas
                  </td>
                </tr>
              ) : (
                historial.map((item, index) => (
                  <tr key={index}>
                    <td>{item.fecha}</td>
                    <td>{item.estudiantes}</td>
                    <td>{item.usuario}</td>
                    <td>{item.vigencia}</td>
                    <td>
                      <span
                        className={`badge ${
                          item.estado === "Vigente" ? "badge-vigente" : "badge-vencido"
                        }`}
                      >
                        {item.estado}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmModal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={handleConfirmReset}
        message="¿Está seguro? Esta acción pondrá a todos los estudiantes en estado inactivo."
        confirmText="Confirmar Reinicio"
        cancelText="Cancelar"
      />

      <SuccessNotification
        message="✓ Reinicio completado exitosamente"
        isVisible={showSuccess}
        onClose={() => setShowSuccess(false)}
      />
    </div>
  );
};

export default CargaCVG;

