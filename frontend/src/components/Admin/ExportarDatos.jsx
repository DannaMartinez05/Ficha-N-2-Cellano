import { useState } from "react";
import SuccessNotification from "./SuccessNotification";
import "./ExportarDatos.css";

const ExportarDatos = () => {
  const [exportOptions, setExportOptions] = useState([
    {
      title: "Asistencias del Día",
      description: "Exportar reporte en formato PDF",
      icon: "📄",
      status: "exportar",
      action: "Exportar PDF",
    },
    {
      title: "Asistencias del Mes",
      description: "Exportar reporte mensual en PDF",
      icon: "📄",
      status: "exportar",
      action: "Exportar PDF",
    },
    {
      title: "Datos Completos",
      description: "Asistencias, almuerzos y loncheras",
      icon: "📊",
      status: "exportar",
      action: "Exportar Excel",
    },
    {
      title: "Estudiantes Activos",
      description: "Listado completo de activos",
      icon: "👥",
      status: "exportar",
      action: "Exportar Excel",
    },
    {
      title: "Estudiantes Inactivos",
      description: "Listado completo de inactivos",
      icon: "👤",
      status: "exportar",
      action: "Exportar Excel",
    },
    {
      title: "Estadísticas Mensuales",
      description: "Reporte completo del mes",
      icon: "📈",
      status: "exportar",
      action: "Exportar PDF",
    },
  ]);

  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleExport = (option, index) => {
    console.log(`Exportar: ${option.title}`);
    
    // Simular exportación
    const extension = option.action.includes("Excel") ? "xlsx" : "pdf";
    const fileName = `${option.title.replace(/\s+/g, "_")}.${extension}`;
    
    // Crear un blob y descargarlo
    const blob = new Blob(["Datos de ejemplo"], { type: "application/octet-stream" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    // Actualizar estado
    const newOptions = [...exportOptions];
    newOptions[index].status = "exportado";
    newOptions[index].action = "Exportado";
    setExportOptions(newOptions);

    setSuccessMessage(`✓ ${option.title} exportado exitosamente`);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setSuccessMessage("");
    }, 3000);
  };

  const getButtonClass = (status) => {
    if (status === "exportado") return "export-btn exported";
    if (status === "generando") return "export-btn generating";
    return "export-btn";
  };

  return (
    <div className="exportar-datos">
      <h1 className="page-title">Exportar Datos</h1>

      <div className="export-grid">
        {exportOptions.map((option, index) => (
          <div key={index} className="export-card">
            <div className="export-icon">{option.icon}</div>
            <h3 className="export-title">{option.title}</h3>
            <p className="export-description">{option.description}</p>
            <button
              className={getButtonClass(option.status)}
              onClick={() => handleExport(option, index)}
              disabled={option.status === "exportado"}
            >
              {option.status === "exportado" && "✓"}
              {option.status === "generando" && "⏳"}
              {option.status === "exportar" && "⬇️"}
              <span>{option.action}</span>
            </button>
          </div>
        ))}
      </div>

      <SuccessNotification
        message={successMessage}
        isVisible={showSuccess}
        onClose={() => setShowSuccess(false)}
      />
    </div>
  );
};

export default ExportarDatos;

