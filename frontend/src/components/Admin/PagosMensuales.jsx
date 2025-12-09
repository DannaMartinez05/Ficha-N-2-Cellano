import { useRef } from "react";
import SuccessNotification from "./SuccessNotification";
import { useState } from "react";
import "./PagosMensuales.css";

const PagosMensuales = () => {
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const almuerzosInputRef = useRef(null);
  const loncherasInputRef = useRef(null);

  const handleUploadAlmuerzos = () => {
    almuerzosInputRef.current?.click();
  };

  const handleUploadLoncheras = () => {
    loncherasInputRef.current?.click();
  };
  
  const handleFileChange = (type, e) => {
    const file = e.target.files[0];
    if (file) {
      console.log(`Archivo seleccionado (${type}):`, file.name);
      setSuccessMessage(`✓ Archivo ${type === "almuerzos" ? "de Almuerzos" : "de Loncheras"} cargado exitosamente`);
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setSuccessMessage("");
      }, 3000);
    }
  };

  return (
    <div className="pagos-mensuales">
      <h1 className="page-title">Pagos Mensuales</h1>

      <div className="upload-cards">
        <div className="upload-card">
          <div className="upload-icon">📊</div>
          <h3 className="upload-title">
            Cargar Archivo Excel - Estudiantes que pagaron Almuerzos del Mes
          </h3>
          <p className="upload-description">
            El sistema actualizará automáticamente el estado de pago de los almuerzos.
          </p>
          <input
            type="file"
            ref={almuerzosInputRef}
            onChange={(e) => handleFileChange("almuerzos", e)}
            accept=".xlsx,.xls,.csv"
            style={{ display: "none" }}
          />
          <button className="upload-btn" onClick={handleUploadAlmuerzos}>
            <span>📁</span> Subir Archivo Excel
          </button>
        </div>

        <div className="upload-card">
          <div className="upload-icon">📊</div>
          <h3 className="upload-title">
            Cargar Archivo Excel - Estudiantes que pagaron Loncheras del Mes
          </h3>
          <p className="upload-description">
            El sistema actualizará automáticamente el estado de pago de las loncheras.
          </p>
          <input
            type="file"
            ref={loncherasInputRef}
            onChange={(e) => handleFileChange("loncheras", e)}
            accept=".xlsx,.xls,.csv"
            style={{ display: "none" }}
          />
          <button className="upload-btn" onClick={handleUploadLoncheras}>
            <span>📁</span> Subir Archivo Excel
          </button>
        </div>
      </div>

      <SuccessNotification
        message={successMessage}
        isVisible={showSuccess}
        onClose={() => setShowSuccess(false)}
      />
    </div>
  );
};

export default PagosMensuales;

